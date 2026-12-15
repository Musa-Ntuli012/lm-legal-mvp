import 'dotenv/config';
import {randomBytes} from 'node:crypto';
import argon2 from 'argon2';
import {pool} from './db.js';

if(process.env.NODE_ENV==='production'||process.env.SEED_DEMO_DATA!=='true')throw new Error('Demo seeding is restricted to an explicit non-production run: set SEED_DEMO_DATA=true.');
const generatedPassword=()=>randomBytes(18).toString('base64url');
function demoEmail(key:string,fallback:string){const value=(process.env[key]||fallback).trim().toLowerCase();if(value.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))throw new Error(`${key} must be a valid email address.`);return value}
const users=[
 {name:'Musa Ntuli',email:demoEmail('DEMO_MEMBER_EMAIL','musa@example.test'),role:'MEMBER'},
 {name:'Thandi Mokoena',email:demoEmail('DEMO_MARKER_EMAIL','thandi.marker@example.test'),role:'MARKER'},
 {name:'LM Legal Demo Admin',email:demoEmail('DEMO_ADMIN_EMAIL','admin@example.test'),role:'ADMIN'},
] as const;
if(new Set(users.map(user=>user.email)).size!==users.length)throw new Error('Demo member, marker and admin emails must be different.');
const taskTitle='Week 7 — Unfair dismissal: referral to the CCMA';
const taskBlocks=[
 {type:'scenario',title:'Matter brief',content:'A retail employee was dismissed for alleged misconduct after a stock discrepancy. The employee disputes the allegation and says they had no fair opportunity to respond. The dismissal took effect 30 days ago.'},
 {type:'email',title:'Email from the senior associate',content:'Please advise on the correct forum, time limit, referral steps, and whether condonation may be required.'},
 {type:'document',title:'Documents',content:'Dismissal letter: dismissal effective 30 days ago for alleged misconduct. Hearing outcome: internal record of the disciplinary process and decision.'},
 {type:'question',title:'Identify the dispute and forum',content:'What facts need clarification before making the referral?'},
 {type:'decision',title:'Choose a next step',options:['Refer the dispute and check the deadline','Wait without advising the client','Start court proceedings without assessing the forum']},
 {type:'drafting',title:'Draft a short advice memo',content:'Write 300 to 500 words. Address forum, time limit, process and practical next steps.'},
 {type:'submission',title:'Submit your memo',content:'Review your work and submit for marking.'},
];
async function main(){
 const client=await pool.connect();
 try{
  await client.query('BEGIN');
  const ids:Record<string,string>={};const credentials:{role:string;email:string;password:string}[]=[];
  for(const person of users){const password=generatedPassword();const hash=await argon2.hash(password,{type:argon2.argon2id,memoryCost:19456,timeCost:2,parallelism:1});const result=await client.query("INSERT INTO users(display_name,email,password_hash,role,status,email_verified_at) VALUES($1,$2,$3,$4,'ACTIVE',now()) ON CONFLICT(email) DO UPDATE SET display_name=EXCLUDED.display_name,password_hash=EXCLUDED.password_hash,role=EXCLUDED.role,status='ACTIVE',email_verified_at=now(),updated_at=now() RETURNING id",[person.name,person.email,hash,person.role]);ids[person.role]=result.rows[0].id;credentials.push({role:person.role,email:person.email,password});}
  await client.query("INSERT INTO membership_plans(plan_months,display_name,amount_cents,currency,active) VALUES(6,'6 months',44900,'ZAR',true),(12,'12 months',69900,'ZAR',true) ON CONFLICT(plan_months) DO NOTHING");
  const prior=await client.query('SELECT id FROM tasks WHERE title=$1 AND created_by=$2 ORDER BY created_at LIMIT 1 FOR UPDATE',[taskTitle,ids.ADMIN]);let taskId:string;
  if(prior.rowCount){taskId=prior.rows[0].id;await client.query("UPDATE tasks SET practice_area='Labour · CCMA',status='PUBLISHED',opens_at=now()-interval '1 day',due_at=now()+interval '7 days',updated_at=now() WHERE id=$1",[taskId]);await client.query('INSERT INTO task_versions(task_id,version,blocks,created_by) VALUES($1,1,$2,$3) ON CONFLICT(task_id,version) DO UPDATE SET blocks=EXCLUDED.blocks,created_by=EXCLUDED.created_by',[taskId,JSON.stringify(taskBlocks),ids.ADMIN]);}
  else{const task=await client.query("INSERT INTO tasks(title,practice_area,status,opens_at,due_at,created_by) VALUES($1,'Labour · CCMA','PUBLISHED',now()-interval '1 day',now()+interval '7 days',$2) RETURNING id",[taskTitle,ids.ADMIN]);taskId=task.rows[0].id;await client.query('INSERT INTO task_versions(task_id,version,blocks,created_by) VALUES($1,1,$2,$3)',[taskId,JSON.stringify(taskBlocks),ids.ADMIN]);}
  await client.query('INSERT INTO task_markers(task_id,marker_user_id,assigned_by) VALUES($1,$2,$3) ON CONFLICT(task_id,marker_user_id) DO NOTHING',[taskId,ids.MARKER,ids.ADMIN]);
  const priorEntitlement=await client.query('SELECT id FROM entitlements WHERE member_id=$1 AND order_id IS NULL ORDER BY created_at DESC LIMIT 1 FOR UPDATE',[ids.MEMBER]);if(priorEntitlement.rowCount){await client.query("UPDATE entitlements SET platform_starts_at=now(),platform_ends_at=now()+interval '1 year',practical_starts_at=now(),practical_ends_at=now()+interval '1 year',provisional_until=NULL,created_by=$2 WHERE id=$1",[priorEntitlement.rows[0].id,ids.ADMIN]);}else{await client.query("INSERT INTO entitlements(member_id,platform_starts_at,platform_ends_at,practical_starts_at,practical_ends_at,created_by) VALUES($1,now(),now()+interval '1 year',now(),now()+interval '1 year',$2)",[ids.MEMBER,ids.ADMIN]);}
  await client.query('COMMIT');
  console.log('Demo accounts are ready. Save these generated passwords securely; they are shown once. Re-running the seed rotates them:');
  for(const credential of credentials)console.log(`${credential.role.padEnd(6)} ${credential.email}  ${credential.password}`);
  console.log(`Seeded task: ${taskTitle} (${taskId}). The marker account is assigned; submit it as the member to populate the marker queue.`);
 }catch(error){await client.query('ROLLBACK');throw error}finally{client.release();await pool.end()}
}
main().catch(error=>{console.error(error);process.exitCode=1});
