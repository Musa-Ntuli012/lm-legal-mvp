import {randomBytes} from 'node:crypto';

export type Queryable={query:(text:string,params?:unknown[])=>Promise<{rows:Record<string,unknown>[]}>};

export type RemovalOutcome={mode:'PERMANENT'|'ERASED';retained:{submissions:number;orders:number;otherRecords:number}};

const count = (value:unknown)=>Number(value||0);

/**
 * Removes a student account.
 *
 * A student with no learning or payment records is deleted outright. A student
 * who has submissions, orders or other linked records is erased instead: the
 * profile is anonymised, sessions are ended, and the records that must be kept
 * stay in place without their identity. The audit event records which path ran
 * and what was retained.
 */
export async function removeStudentAccount(db:Queryable,{id,actorId,reason}:{id:string;actorId:string;reason:string}):Promise<RemovalOutcome>{
  const counted=await db.query(
    `SELECT (SELECT count(*) FROM submissions WHERE member_id=$1) AS submissions,
            (SELECT count(*) FROM orders WHERE member_id=$1) AS orders,
            (SELECT count(*) FROM entitlements WHERE member_id=$1) AS entitlements,
            (SELECT count(*) FROM entitlement_overrides WHERE member_id=$1) AS overrides,
            (SELECT count(*) FROM privacy_requests WHERE user_id=$1) AS privacy,
            (SELECT count(*) FROM data_export_requests WHERE user_id=$1) AS exports,
            (SELECT count(*) FROM rubric_attachments WHERE uploaded_by=$1) AS rubrics,
            (SELECT count(*) FROM staff_invitations WHERE invited_by=$1) AS invitations,
            (SELECT count(*) FROM tasks WHERE created_by=$1) AS tasks`,
    [id]
  );
  const row=counted.rows[0]||{};
  const retained={
    submissions:count(row.submissions),
    orders:count(row.orders),
    otherRecords:count(row.entitlements)+count(row.overrides)+count(row.privacy)+count(row.exports)+count(row.rubrics)+count(row.invitations)+count(row.tasks),
  };

  const existing=await db.query('SELECT email FROM users WHERE id=$1',[id]);
  const previousEmail=String(existing.rows[0]?.email||'');
  if(previousEmail)await db.query("DELETE FROM email_outbox WHERE recipient=$1 AND status IN ('PENDING','FAILED')",[previousEmail]);
  await db.query("DELETE FROM user_sessions WHERE sess->>'userId'=$1",[id]);

  let mode:RemovalOutcome['mode']='PERMANENT';
  if(retained.submissions+retained.orders+retained.otherRecords===0){
    await db.query('DELETE FROM users WHERE id=$1',[id]);
  }else{
    mode='ERASED';
    await db.query(
      `UPDATE users SET display_name='Deleted student',
                        email=$2,
                        password_hash=$3,
                        status='DELETED',
                        degree_program=NULL,
                        study_year=NULL,
                        institution=NULL,
                        cohort_id=NULL,
                        email_verified_at=NULL,
                        mfa_secret_ciphertext=NULL,
                        mfa_secret_iv=NULL,
                        mfa_secret_tag=NULL,
                        mfa_enabled_at=NULL,
                        mfa_pending_ciphertext=NULL,
                        mfa_pending_iv=NULL,
                        mfa_pending_tag=NULL,
                        deleted_at=now(),
                        updated_at=now()
        WHERE id=$1`,
      [id,`deleted+${id}@deleted.invalid`,`unusable:${randomBytes(32).toString('hex')}`]
    );
    await db.query('DELETE FROM mfa_recovery_codes WHERE user_id=$1',[id]);
    await db.query('DELETE FROM user_email_preferences WHERE user_id=$1',[id]);
  }

  await db.query(
    'INSERT INTO audit_events(actor_user_id,action,entity_type,entity_id,metadata) VALUES($1,$2,$3,$4,$5)',
    [actorId,'student.deleted','user',id,JSON.stringify({mode,reason,retained})]
  );

  return {mode,retained};
}
