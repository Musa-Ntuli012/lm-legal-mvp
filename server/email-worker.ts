import 'dotenv/config';
import nodemailer from 'nodemailer';
import {pool} from './db.js';
import {decryptEmailPayload} from './email-crypto.js';
import {renderEmail} from './email-templates.js';
import {deliveryFailure} from './email-worker-policy.js';

const host=process.env.SMTP_HOST;const from=process.env.EMAIL_FROM;const publicUrl=process.env.PUBLIC_APP_URL||'';
if(!host||!from||!publicUrl)throw new Error('SMTP_HOST, EMAIL_FROM, and PUBLIC_APP_URL must be configured for the email worker.');
const port=Number(process.env.SMTP_PORT||587);
const transporter=nodemailer.createTransport({host,port,secure:process.env.SMTP_SECURE==='true',connectionTimeout:10_000,greetingTimeout:10_000,socketTimeout:30_000,auth:process.env.SMTP_USER?{user:process.env.SMTP_USER,pass:process.env.SMTP_PASSWORD}:undefined});
async function deliverOne(){const client=await pool.connect();let row:any;try{await client.query('BEGIN');await client.query("UPDATE email_outbox SET status='PENDING',sending_at=NULL,next_attempt_at=now(),last_error='delivery_interrupted' WHERE status='SENDING' AND sending_at<now()-interval '10 minutes'");const found=await client.query("SELECT id,recipient,template,encrypted_payload,payload_iv,payload_tag,attempts FROM email_outbox WHERE status='PENDING' AND next_attempt_at<=now() ORDER BY created_at FOR UPDATE SKIP LOCKED LIMIT 1");row=found.rows[0];if(!row){await client.query('COMMIT');return false}await client.query("UPDATE email_outbox SET status='SENDING',sending_at=now(),attempts=attempts+1 WHERE id=$1",[row.id]);await client.query('COMMIT')}catch(e){await client.query('ROLLBACK');throw e}finally{client.release()}try{const payload=decryptEmailPayload(row.encrypted_payload,row.payload_iv,row.payload_tag);const message=renderEmail(row.template,payload,publicUrl);await transporter.sendMail({from,to:row.recipient,...message});await pool.query("UPDATE email_outbox SET status='SENT',sending_at=NULL,sent_at=now(),last_error=NULL WHERE id=$1",[row.id])}catch(error){const failure=deliveryFailure(Number(row.attempts),error);await pool.query("UPDATE email_outbox SET status=$2,sending_at=NULL,next_attempt_at=now()+($3::text||' minutes')::interval,last_error=$4 WHERE id=$1",[row.id,failure.status,failure.retryDelayMinutes,failure.errorCode])}return true}
async function run(){console.log('LM Legal email worker started.');while(true){const found=await deliverOne();if(!found)await new Promise(resolve=>setTimeout(resolve,2000))}}
run().catch(error=>{console.error('Email worker stopped',error instanceof Error?error.message:'unknown error');process.exitCode=1}).finally(()=>pool.end());
