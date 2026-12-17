import test from 'node:test';
import assert from 'node:assert/strict';
import {deliveryErrorCode,deliveryFailure,smtpFailureSummary,workerBackoffMs,workerPollIntervalMs} from './email-worker-policy.js';

test('email delivery failures use bounded exponential retries then stop',()=>{
  assert.deepEqual(deliveryFailure(0,new Error('provider detail')),{
    status:'PENDING',attempts:1,retryDelayMinutes:2,errorCode:'Error',
  });
  assert.equal(deliveryFailure(1,new Error()).retryDelayMinutes,4);
  assert.equal(deliveryFailure(3,new Error()).retryDelayMinutes,16);
  assert.equal(deliveryFailure(4,new Error()).status,'FAILED');
  assert.equal(deliveryFailure(100,new Error()).retryDelayMinutes,60);
});

test('staff invite delivery stops after three total attempts',()=>{
  assert.equal(deliveryFailure(0,new Error('smtp'),3).status,'PENDING');
  assert.equal(deliveryFailure(1,new Error('smtp'),3).status,'PENDING');
  assert.equal(deliveryFailure(2,new Error('smtp'),3).status,'FAILED');
});

test('email delivery failure state never stores provider messages or malformed error names',()=>{
  const providerError=new Error('smtp password=do-not-store');
  providerError.name='Unexpected Error: auth token';
  assert.deepEqual(deliveryFailure(0,providerError),{
    status:'PENDING',attempts:1,retryDelayMinutes:2,errorCode:'delivery_error',
  });
  assert.equal(deliveryFailure(0,'raw provider response').errorCode,'delivery_error');
});

test('worker poll interval stays in a safe range',()=>{
  assert.equal(workerPollIntervalMs(2000),2000);
  assert.equal(workerPollIntervalMs(0),250);
  assert.equal(workerPollIntervalMs(600000),30000);
  assert.equal(workerPollIntervalMs(Number.NaN),2000);
});

test('worker loop backoff grows and is capped so the process keeps polling',()=>{
  assert.equal(workerBackoffMs(0),2000);
  assert.equal(workerBackoffMs(1),2000);
  assert.equal(workerBackoffMs(2),4000);
  assert.equal(workerBackoffMs(3),8000);
  assert.equal(workerBackoffMs(50),60000);
  assert.equal(workerBackoffMs(-3),2000);
});

test('SMTP failures record their machine code instead of the generic error name',()=>{
  const authError=Object.assign(new Error('Invalid login: 535 Authentication failed'),{code:'EAUTH',responseCode:535,command:'AUTH'});
  assert.equal(deliveryErrorCode(authError),'EAUTH');
  assert.equal(deliveryFailure(0,authError).errorCode,'EAUTH');
  const envelopeError=Object.assign(new Error('Sender not verified'),{code:'EENVELOPE',responseCode:550});
  assert.equal(deliveryErrorCode(envelopeError),'EENVELOPE');
  assert.equal(deliveryErrorCode(new Error('plain')),'plain');
  assert.equal(deliveryErrorCode(new Error('Mailbox unavailable')),'Error');
  assert.equal(deliveryErrorCode({code:'not a code'}),'delivery_error');
});

test('failure summaries stay short and never include credentials',()=>{
  const error=Object.assign(new Error('mail failed'),{
    code:'EAUTH',
    responseCode:535,
    command:'AUTH',
    response:'535 5.7.8 Authentication failed user=musantuli004@gmail.com pass=hunter2',
  });
  const summary=smtpFailureSummary(error);
  assert.match(summary,/EAUTH/);
  assert.match(summary,/smtp 535/);
  assert.match(summary,/command AUTH/);
  assert.ok(summary.length<=260);
  assert.equal(smtpFailureSummary(null),'');
  assert.equal(smtpFailureSummary({}),'');
});

test('template and payload rejections keep their named reason code',()=>{
  assert.equal(deliveryErrorCode(new Error('staff_invite_base_url_must_be_https')),'staff_invite_base_url_must_be_https');
  assert.equal(deliveryFailure(0,new Error('order_created_payload_incomplete')).errorCode,'order_created_payload_incomplete');
  assert.equal(deliveryErrorCode(new Error('provider detail with spaces')),'Error');
});
