import 'dotenv/config';
import {randomBytes} from 'node:crypto';
import argon2 from 'argon2';
import {pool} from './db.js';

if(process.env.NODE_ENV==='production'||process.env.SEED_DEMO_DATA!=='true')throw new Error('Demo seeding is restricted to an explicit non-production run: set SEED_DEMO_DATA=true.');
const generatedPassword=()=>randomBytes(18).toString('base64url');
const users=[
 {name:'Musa Ntuli',email:'musa@example.test',role:'MEMBER'},
 {name:'Thandi Mokoena',email:'thandi.marker@example.test',role:'MARKER'},
 {name:'LM Legal Admin',email:'admin@example.test',role:'OWNER'},
] as const;
async function main(){
 const client=await pool.connect();
 try{
  await client.query('BEGIN');
  const ids:Record<string,string>={};const creds:{email:string,password:string}[]=[];
  for(const person of users){const password=generatedPassword();const hash=await argon2.hash(password,{type:argon2.argon2id,memoryCost:19456,timeCost:2,parallelism:1});const result=await client.query("INSERT INTO users(display_name,email,password_hash,role,status,email_verified_at) VALUES($1,$2,$3,$4,'ACTIVE',now()) ON CONFLICT(email) DO UPDATE SET display_name=EXCLUDED.display_name,password_hash=EXCLUDED.password_hash,role=EXCLUDED.role,status='ACTIVE',email_verified_at=now() RETURNING id",[person.name,person.email,hash,person.role]);ids[person.role]=result.rows[0].id;creds.push({email:person.email,password});}
  const task=await client.query("INSERT INTO tasks(title,practice_area,status,opens_at,due_at,created_by) VALUES($1,$2,'PUBLISHED',now()-interval '1 day',now()+interval '7 days',$3) RETURNING id",['Unfair dismissal: referral to the CCMA','Labour · CCMA',ids.OWNER]);
  const blocks=[{type:'scenario',title:'Matter brief',content:'A retail employee was dismissed for alleged misconduct after a stock discrepancy. The employee disputes the allegation and says they had no fair opportunity to respond. The dismissal took effect 30 days ago.'},{type:'email',title:'Email from the senior associate',content:'Please advise on the correct forum, time limit, referral steps, and whether condonation may be required.'},{type:'document',title:'Dismissal letter',content:'Dismissal effective 30 days ago. Reason given: alleged misconduct.'},{type:'document',title:'Hearing outcome',content:'Internal record of the disciplinary process and decision.'},{type:'question',title:'Identify the dispute and forum',content:'What facts need clarification before making the referral?'},{type:'decision',title:'Choose a next step',options:['Refer the dispute and check the deadline','Wait without advising the client','Start court proceedings without assessing the forum']},{type:'drafting',title:'Draft a short advice memo',content:'Write 300 to 500 words. Address forum, time limit, process and practical next steps.'},{type:'submission',title:'Submit your memo',content:'Review your work and submit for marking.'}];
  await client.query('INSERT INTO task_versions(task_id,version,blocks,created_by) VALUES($1,1,$2,$3)',[task.rows[0].id,JSON.stringify(blocks),ids.OWNER]);
  const member=await client.query('SELECT id FROM users WHERE email=$1',['musa@example.test']);
  await client.query("INSERT INTO entitlements(member_id,platform_starts_at,platform_ends_at,practical_starts_at,practical_ends_at,created_by) SELECT $1,now(),now()+interval '1 year',now(),now()+interval '1 year',$2 WHERE NOT EXISTS (SELECT 1 FROM entitlements WHERE member_id=$1 AND practical_ends_at>now())",[member.rows[0].id,ids.OWNER]);
  await client.query('COMMIT');
  console.log('Development accounts created. Save these generated passwords securely; they are shown once:');
  for(const c of creds)console.log(`${c.email}  ${c.password}`);
 }catch(error){await client.query('ROLLBACK');throw error}finally{client.release();await pool.end()}
}
main().catch(error=>{console.error(error);process.exitCode=1});
