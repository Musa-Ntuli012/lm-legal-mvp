import {pool} from './db.js';

export async function collectAccountExport(userId:string){
 const [user,orders,entitlements,submissions,privacyRequests,dataExportRequests]=await Promise.all([
  pool.query('SELECT id,display_name,email,degree_program,study_year,institution,terms_version,privacy_version,consented_at,status,email_verified_at,created_at,updated_at FROM users WHERE id=$1',[userId]),
  pool.query('SELECT plan_months,amount_cents,currency,terms_version,payment_reference,status,proof_mime,proof_size,proof_received_at,reviewed_at,review_note,created_at FROM orders WHERE member_id=$1 ORDER BY created_at',[userId]),
  pool.query('SELECT platform_starts_at,platform_ends_at,practical_starts_at,practical_ends_at,provisional_until,created_at FROM entitlements WHERE member_id=$1 ORDER BY created_at',[userId]),
  pool.query(`SELECT s.id,s.status,s.answer,s.is_late,s.submitted_at,s.created_at,t.title AS task_title,t.practice_area,CASE WHEN s.feedback_released_at IS NOT NULL THEN s.feedback ELSE NULL END AS feedback,s.feedback_released_at FROM submissions s JOIN tasks t ON t.id=s.task_id WHERE s.member_id=$1 ORDER BY s.created_at`,[userId]),
  pool.query('SELECT request_type,status,reason,resolution_note,requested_at,resolved_at FROM privacy_requests WHERE user_id=$1 ORDER BY requested_at',[userId]),
  pool.query('SELECT id,status,requested_at,ready_at,expires_at,downloaded_at FROM data_export_requests WHERE user_id=$1 ORDER BY requested_at',[userId]),
 ]);
 const ids=submissions.rows.map(s=>s.id);
 const rubric=ids.length?await pool.query('SELECT submission_id,criterion,score,comment FROM rubric_scores WHERE submission_id=ANY($1::uuid[]) AND submission_id IN (SELECT id FROM submissions WHERE member_id=$2 AND feedback_released_at IS NOT NULL) ORDER BY submission_id,criterion',[ids,userId]):{rows:[]};
 return {exportedAt:new Date().toISOString(),account:user.rows[0],orders:orders.rows,entitlements:entitlements.rows,privacyRequests:privacyRequests.rows,dataExportRequests:dataExportRequests.rows,submissions:submissions.rows.map(s=>({...s,rubric:rubric.rows.filter(r=>r.submission_id===s.id)}))};
}
