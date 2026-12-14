import test from 'node:test';
import assert from 'node:assert/strict';
import {apiRequest,ApiRequestError,authenticatedFetch,uploadPaymentProof} from '../src/api.js';

async function withFetch(response:Response|((input:string,init?:RequestInit)=>Response),run:(events:string[])=>Promise<void>){
  const originalFetch=globalThis.fetch;
  const originalWindow=Object.getOwnPropertyDescriptor(globalThis,'window');
  const events:string[]=[];
  Object.defineProperty(globalThis,'window',{configurable:true,value:{dispatchEvent:(event:Event)=>{events.push(event.type);return true}}});
  globalThis.fetch=async(input,init)=>typeof response==='function'?response(String(input),init):response;
  try{await run(events)}finally{
    globalThis.fetch=originalFetch;
    if(originalWindow)Object.defineProperty(globalThis,'window',originalWindow);else delete (globalThis as {window?:unknown}).window;
  }
}

test('API 401 responses emit a session-expired event and retain the request error',async()=>{
  await withFetch(new Response(JSON.stringify({error:'authentication_required'}),{status:401,headers:{'Content-Type':'application/json'}}),async events=>{
    await assert.rejects(apiRequest('/api/private'),(error:unknown)=>error instanceof ApiRequestError&&error.status===401);
    assert.deepEqual(events,['lm-session-expired']);
  });
});

test('a CSRF bootstrap 401 emits the session-expired event',async()=>{
  await withFetch(new Response(JSON.stringify({error:'authentication_required'}),{status:401,headers:{'Content-Type':'application/json'}}),async events=>{
    await assert.rejects(apiRequest('/api/private',{method:'POST',body:{}}),(error:unknown)=>error instanceof ApiRequestError&&error.status===401);
    assert.deepEqual(events,['lm-session-expired']);
  });
});

test('login rate limits expose Retry-After without expiring the session',async()=>{
  let calls=0;
  await withFetch((_input)=>++calls===1?new Response(JSON.stringify({token:'csrf-test'}),{status:200,headers:{'Content-Type':'application/json'}}):new Response(JSON.stringify({error:'auth_login_rate_limited'}),{status:429,headers:{'Content-Type':'application/json','Retry-After':'17'}}),async events=>{
    await assert.rejects(apiRequest('/api/auth/login',{method:'POST',body:{email:'person@example.test',password:'secret'}}),(error:unknown)=>error instanceof ApiRequestError&&error.status===429&&error.code==='auth_login_rate_limited'&&error.retryAfterSeconds===17);
    assert.deepEqual(events,[]);
  });
});

test('password-reset rate limits preserve Retry-After and do not expire the session',async()=>{
  await withFetch((input)=>input.includes('/api/csrf')?new Response(JSON.stringify({token:'csrf-test'}),{status:200,headers:{'Content-Type':'application/json'}}):new Response(JSON.stringify({error:'auth_password_reset_rate_limited'}),{status:429,headers:{'Content-Type':'application/json','Retry-After':'2400'}}),async events=>{
    await assert.rejects(apiRequest('/api/auth/forgot-password',{method:'POST',body:{email:'person@example.test'}}),(error:unknown)=>error instanceof ApiRequestError&&error.status===429&&error.code==='auth_password_reset_rate_limited'&&error.retryAfterSeconds===2400);
    assert.deepEqual(events,[]);
  });
});

test('MFA challenge rate limits preserve Retry-After without expiring the session',async()=>{
  await withFetch((input)=>input.includes('/api/csrf')?new Response(JSON.stringify({token:'csrf-test'}),{status:200,headers:{'Content-Type':'application/json'}}):new Response(JSON.stringify({error:'mfa_challenge_rate_limited'}),{status:429,headers:{'Content-Type':'application/json','Retry-After':'900'}}),async events=>{
    await assert.rejects(apiRequest('/api/auth/mfa/verify-login',{method:'POST',body:{code:'123456'}}),(error:unknown)=>error instanceof ApiRequestError&&error.status===429&&error.code==='mfa_challenge_rate_limited'&&error.retryAfterSeconds===900);
    assert.deepEqual(events,[]);
  });
});

test('registration rate limits preserve Retry-After without expiring the session',async()=>{
  await withFetch((input)=>input.includes('/api/csrf')?new Response(JSON.stringify({token:'csrf-test'}),{status:200,headers:{'Content-Type':'application/json'}}):new Response(JSON.stringify({error:'auth_register_rate_limited'}),{status:429,headers:{'Content-Type':'application/json','Retry-After':'3600'}}),async events=>{
    await assert.rejects(apiRequest('/api/auth/register',{method:'POST',body:{email:'person@example.test'}}),(error:unknown)=>error instanceof ApiRequestError&&error.status===429&&error.code==='auth_register_rate_limited'&&error.retryAfterSeconds===3600);
    assert.deepEqual(events,[]);
  });
});

test('payment-proof upload 401 emits the shared session-expired event',async()=>{
  await withFetch((input)=>input.includes('/api/csrf')?new Response(JSON.stringify({token:'csrf-test'}),{status:200,headers:{'Content-Type':'application/json'}}):new Response(JSON.stringify({error:'authentication_required'}),{status:401,headers:{'Content-Type':'application/json'}}),async events=>{
    const proof=Object.assign(new Blob(['proof'],{type:'application/pdf'}),{name:'proof.pdf'}) as File;
    await assert.rejects(uploadPaymentProof('order-1',proof),(error:unknown)=>error instanceof ApiRequestError&&error.status===401);
    assert.deepEqual(events,['lm-session-expired']);
  });
});

test('authenticated binary fetch emits session expiry and defaults to cookie credentials',async()=>{
  let credentials:RequestCredentials|undefined;
  await withFetch((_input,init)=>{credentials=init?.credentials;return new Response('expired',{status:401})},async events=>{
    const response=await authenticatedFetch('/api/private-download');
    assert.equal(response.status,401);
    assert.deepEqual(events,['lm-session-expired']);
  });
  assert.equal(credentials,'include');
});
