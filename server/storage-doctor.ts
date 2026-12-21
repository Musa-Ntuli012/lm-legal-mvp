import 'dotenv/config';
import {createHash} from 'node:crypto';
import {ProofStorageError,readPaymentProof,removePaymentProof,storePaymentProof} from './proof-storage.js';

/**
 * Verifies the private file path end to end against the configured storage:
 * the bucket exists and is private, the scanner answers, an upload is accepted,
 * the stored bytes match, the object is not reachable without credentials, and
 * the object can be removed again. It writes one tiny test file and deletes it.
 */
const testPdf=Buffer.from('%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 200 200]>>endobj\ntrailer<</Root 1 0 R>>\n%%EOF\n','latin1');
const sha=(value:Buffer)=>createHash('sha256').update(value).digest('hex');

async function bucketReport(issues:string[],notes:string[]){
  const base=process.env.SUPABASE_URL?.replace(/\/$/,'');
  const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  const bucket=process.env.PAYMENT_PROOF_BUCKET||'payment-proofs';
  if(!base||!key){
    issues.push('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required for Supabase storage.');
    return;
  }
  let response:Response;
  try{
    response=await fetch(`${base}/storage/v1/bucket/${encodeURIComponent(bucket)}`,{headers:{apikey:key,Authorization:`Bearer ${key}`},signal:AbortSignal.timeout(15000)});
  }catch{
    issues.push('Could not reach the storage endpoint. Check SUPABASE_URL and outbound network access.');
    return;
  }
  if(response.status===404){
    issues.push(`Bucket ${bucket} does not exist in this project. Create it as a private bucket.`);
    return;
  }
  if(!response.ok){
    issues.push(`Storage answered ${response.status} when reading the bucket. Check the service role key.`);
    return;
  }
  const body=await response.json() as {name?:string;public?:boolean;file_size_limit?:number|null};
  if(body.public===true)issues.push(`Bucket ${bucket} is public. It must be private, because files are served only through the API.`);
  else notes.push(`Bucket ${bucket} exists and is private.`);
  if(typeof body.file_size_limit==='number'&&body.file_size_limit>0&&body.file_size_limit<8*1024*1024){
    issues.push(`Bucket ${bucket} has a ${body.file_size_limit} byte file size limit, which is below the 8 MB the application allows for documents.`);
  }
}

async function main(){
  const issues:string[]=[];
  const notes:string[]=[];
  const provider=process.env.PAYMENT_STORAGE_PROVIDER||(process.env.NODE_ENV==='production'?'supabase':'filesystem');
  const base=process.env.SUPABASE_URL;
  const bucket=process.env.PAYMENT_PROOF_BUCKET||'payment-proofs';

  console.log(`Storage provider: ${provider}`);
  console.log(`Bucket: ${bucket}`);
  if(base)console.log(`Storage host: ${new URL(base).hostname}`);
  console.log(`Scanner mode: ${process.env.MALWARE_SCAN_URL?'HTTPS gateway':'direct ClamAV socket'}`);
  console.log(`Scanner configured: ${process.env.MALWARE_SCAN_URL||process.env.CLAMD_HOST?'yes':'no'}`);

  if(provider!=='supabase'){
    notes.push('Storage is not set to supabase, so the production checks below were skipped.');
  }else{
    await bucketReport(issues,notes);
  }

  if(process.env.NODE_ENV==='production'&&provider!=='supabase'){
    issues.push('PAYMENT_STORAGE_PROVIDER must be supabase in production.');
  }
  if(!process.env.MALWARE_SCAN_URL&&!process.env.CLAMD_HOST){
    issues.push('No malware scanner is configured, so every upload will be refused. Set MALWARE_SCAN_URL and MALWARE_SCAN_TOKEN.');
  }

  if(provider==='supabase'&&process.env.SUPABASE_URL&&process.env.SUPABASE_SERVICE_ROLE_KEY){
    let storedKey='';
    try{
      const stored=await storePaymentProof(testPdf);
      storedKey=stored.key;
      notes.push(`Upload accepted through the scanner, size ${stored.size} bytes.`);
      const readBack=await readPaymentProof(stored.key);
      if(sha(readBack)!==stored.sha256)issues.push('The stored file did not read back with the same content.');
      else notes.push('Stored file read back with a matching checksum.');

      const publicUrl=`${String(process.env.SUPABASE_URL).replace(/\/$/,'')}/storage/v1/object/public/${encodeURIComponent(bucket)}/${encodeURIComponent(stored.key)}`;
      const publicAttempt=await fetch(publicUrl,{signal:AbortSignal.timeout(15000)}).catch(()=>null);
      if(publicAttempt&&publicAttempt.ok)issues.push('The test file was reachable through the public object URL. The bucket must be private.');
      else notes.push('The test file was not reachable without credentials.');
    }catch(error){
      const detail=error instanceof ProofStorageError?`${error.code}: ${error.message}`:error instanceof Error?error.message:'unknown error';
      issues.push(`Storage round trip failed, ${detail}`);
    }finally{
      if(storedKey){
        await removePaymentProof(storedKey).then(()=>notes.push('Test file removed.'),()=>issues.push('The test file could not be removed. Delete it by hand.'));
      }
    }
  }

  for(const note of notes)console.log(`ok: ${note}`);
  if(issues.length){
    console.error('Storage check found problems:');
    for(const issue of issues)console.error(`- ${issue}`);
    process.exitCode=1;
    return;
  }
  console.log('Storage check passed. No credentials were printed.');
}

void main();
