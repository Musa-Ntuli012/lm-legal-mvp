import 'dotenv/config';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

/**
 * Names whose values must all differ. Reusing one secret for two purposes means
 * a leak of the weaker channel compromises the stronger one.
 */
const DISTINCT_SECRETS = [
  'SESSION_SECRET',
  'CRON_SECRET',
  'MALWARE_SCAN_TOKEN',
  'EMAIL_TOKEN_ENCRYPTION_KEY',
  'MFA_SECRET_ENCRYPTION_KEY'
];

/** Reads PROJECTREF out of a Supabase project host, or null when it is not one. */
function supabaseProjectRef(hostname:string,prefix:string):string|null{
  if(!hostname.startsWith(prefix))return null;
  const rest=hostname.slice(prefix.length);
  const match=/^([a-z0-9]{16,})\.supabase\.co$/i.exec(rest);
  return match?match[1]:null;
}

export function productionConfigIssues(env:Record<string,string|undefined>):string[]{
  const issues:string[]=[];
  const required=[
    'DATABASE_URL','SESSION_SECRET','PUBLIC_APP_URL','EMAIL_TOKEN_ENCRYPTION_KEY','MFA_SECRET_ENCRYPTION_KEY',
    'SMTP_HOST','SMTP_PORT','SMTP_SECURE','SMTP_USER','SMTP_PASSWORD','EMAIL_FROM','SUPPORT_EMAIL',
    'SUPABASE_URL','SUPABASE_SERVICE_ROLE_KEY','PAYMENT_PROOF_BUCKET','MALWARE_SCAN_URL','MALWARE_SCAN_TOKEN',
    'CRON_SECRET','BANK_ACCOUNT_NAME','BANK_NAME','BANK_ACCOUNT_NUMBER','BANK_BRANCH_CODE',
    'LEGAL_DOCUMENTS_APPROVED','TERMS_VERSION','PRIVACY_VERSION'
  ];
  for(const key of required)if(!env[key]?.trim())issues.push(`${key} is required`);

  if(env.NODE_ENV!=='production')issues.push('NODE_ENV must be production');

  if((env.SESSION_SECRET||'').length<32)issues.push('SESSION_SECRET must contain at least 32 characters');
  if(!/^[0-9a-f]{64}$/i.test(env.EMAIL_TOKEN_ENCRYPTION_KEY||''))issues.push('EMAIL_TOKEN_ENCRYPTION_KEY must be 32 bytes encoded as 64 hexadecimal characters');
  if(!/^[0-9a-f]{64}$/i.test(env.MFA_SECRET_ENCRYPTION_KEY||''))issues.push('MFA_SECRET_ENCRYPTION_KEY must be 32 bytes encoded as 64 hexadecimal characters');
  if((env.CRON_SECRET||'').length<32)issues.push('CRON_SECRET must contain at least 32 characters');
  if((env.MALWARE_SCAN_TOKEN||'').length<32)issues.push('MALWARE_SCAN_TOKEN must contain at least 32 characters');

  for(let i=0;i<DISTINCT_SECRETS.length;i+=1){
    for(let j=i+1;j<DISTINCT_SECRETS.length;j+=1){
      const a=DISTINCT_SECRETS[i];
      const b=DISTINCT_SECRETS[j];
      const left=env[a];
      const right=env[b];
      if(left&&right&&left===right)issues.push(`${a} must not reuse the value of ${b}`);
    }
  }

  if(env.PAYMENT_STORAGE_PROVIDER!=='supabase')issues.push('PAYMENT_STORAGE_PROVIDER must be supabase');
  if(env.LEGAL_DOCUMENTS_APPROVED!=='true')issues.push('LEGAL_DOCUMENTS_APPROVED must be true after legal review');
  if((env.TERMS_VERSION||'').toLowerCase().includes('draft'))issues.push('TERMS_VERSION must identify the counsel-approved terms');
  if((env.PRIVACY_VERSION||'').toLowerCase().includes('draft'))issues.push('PRIVACY_VERSION must identify the approved privacy notice');
  if(env.DATABASE_SSL==='disable')issues.push('DATABASE_SSL=disable is not permitted in production');
  if(env.DATABASE_SSL==='require')issues.push('DATABASE_SSL=require without certificate verification is not permitted in production; use verified TLS');

  const checkUrl=(key:string,protocols:string[])=>{
    const value=env[key];
    if(!value)return;
    try{
      const parsed=new URL(value);
      if(!protocols.includes(parsed.protocol))issues.push(`${key} must use ${protocols.join(' or ')}`);
    }catch{issues.push(`${key} must be a valid URL`)}
  };
  checkUrl('DATABASE_URL',['postgres:','postgresql:']);
  checkUrl('PUBLIC_APP_URL',['https:']);
  checkUrl('SUPABASE_URL',['https:']);
  checkUrl('MALWARE_SCAN_URL',['https:']);

  // Without sslmode the pg driver opens a plaintext connection, so the database
  // password would cross the network in the clear.
  if(env.DATABASE_URL&&!/(\?|&)sslmode=verify-full(&|$)/i.test(env.DATABASE_URL)){
    issues.push('DATABASE_URL must include sslmode=verify-full so the database connection is verified over TLS');
  }

  try{
    const database=new URL(env.DATABASE_URL||'');
    const storage=new URL(env.SUPABASE_URL||'');
    const databaseRef=supabaseProjectRef(database.hostname,'db.');
    const storageRef=supabaseProjectRef(storage.hostname,'');
    if(databaseRef&&storageRef&&databaseRef!==storageRef){
      issues.push('SUPABASE_URL and DATABASE_URL must point at the same Supabase project, because proofs are stored beside the database they belong to');
    }
    // The Worker is the only thing that exposes /internal/scan. A URL on the same
    // host with another path would 404 and every upload would fail closed.
    if(env.MALWARE_SCAN_URL&&env.PUBLIC_APP_URL){
      const scanner=new URL(env.MALWARE_SCAN_URL);
      const application=new URL(env.PUBLIC_APP_URL);
      if(scanner.host===application.host&&scanner.pathname!=='/internal/scan'){
        issues.push('MALWARE_SCAN_URL points at PUBLIC_APP_URL but must use the /internal/scan path that the Worker exposes');
      }
    }
  }catch{/* malformed URLs are already reported above */}

  const port=Number(env.SMTP_PORT);
  if(!Number.isInteger(port)||port<1||port>65535)issues.push('SMTP_PORT must be an integer from 1 to 65535');
  if(!['true','false'].includes(env.SMTP_SECURE||''))issues.push('SMTP_SECURE must be explicitly true or false');
  if(!/\S+@\S+\.\S+/.test(env.EMAIL_FROM||''))issues.push('EMAIL_FROM must contain a valid sender address');
  if(!/\S+@\S+\.\S+/.test(env.SUPPORT_EMAIL||''))issues.push('SUPPORT_EMAIL must contain a valid monitored support address');

  return [...new Set(issues)];
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const issues=productionConfigIssues(process.env);
  if(issues.length){
    console.error('Production configuration preflight failed:');
    for(const issue of issues)console.error(`- ${issue}`);
    process.exitCode=1;
  }else console.log('Production configuration preflight passed (secret values not displayed).');
}
