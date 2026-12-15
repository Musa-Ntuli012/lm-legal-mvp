import test from 'node:test';
import assert from 'node:assert/strict';
import {deliveryFailure} from './email-worker-policy.js';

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
