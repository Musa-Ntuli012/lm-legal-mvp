import test from 'node:test';
import assert from 'node:assert/strict';
import {pageFromPath,routePaths} from '../src/routes.js';

test('all configured application pages resolve from their direct URL',()=>{
  for(const [page,path] of Object.entries(routePaths as Record<string,string>))assert.equal(pageFromPath(path),page,path);
});

test('route table has no collisions and tolerates a trailing slash',()=>{
  const paths=Object.values(routePaths);
  assert.equal(new Set(paths).size,paths.length);
  assert.equal(pageFromPath('/app/'),'Overview');
  assert.equal(pageFromPath('/admin/tasks/'),'Tasks');
});

test('payment proof email deep links resolve to the selected membership order and issue upload',()=>{
  assert.equal(pageFromPath('/app/payment/123e4567-e89b-12d3-a456-426614174000/pending'),'Membership');
  assert.equal(pageFromPath('/app/payment/123e4567-e89b-12d3-a456-426614174000/issue'),'Membership');
});

test('submission receipt deep link returns to the selected matter workspace',()=>{
  assert.equal(pageFromPath('/app/matters/123e4567-e89b-12d3-a456-426614174000/done'),'My matters');
});

test('feedback email deep link resolves to the feedback page',()=>{
  assert.equal(pageFromPath('/app/matters/123e4567-e89b-12d3-a456-426614174000/feedback'),'Feedback');
});

test('task reminder deep link opens the requested matter route',()=>{
  assert.equal(pageFromPath('/app/matters/123e4567-e89b-12d3-a456-426614174000'),'My matters');
});

test('staff invite token route resolves directly without a query string',()=>{
  assert.equal(pageFromPath('/invite/opaque-token-123'),'Staff invite');
});

test('admin security route resolves to the security board',()=>{
  assert.equal(pageFromPath('/admin/security'),'Security');
});

test('specified staff code route and legacy MFA verification path resolve to the same flow',()=>{
  assert.equal(pageFromPath('/signin/code'),'MFA verification');
  assert.equal(pageFromPath('/mfa/verify'),'MFA verification');
});

test('registration confirmation route resolves to the check-email flow',()=>{
  assert.equal(pageFromPath('/register/sent'),'Check email');
});

test('parameterized email verification and password-reset token paths resolve to their flows',()=>{
  assert.equal(pageFromPath('/verify/one-time-token'),'Verify email');
  assert.equal(pageFromPath('/reset/one-time-token'),'Reset password');
});

test('sign-in aliases and paused query route resolve explicitly',()=>{
  assert.equal(pageFromPath('/signin'),'Login');
  assert.equal(pageFromPath('/signin?locked'),'Sign in paused');
  assert.equal(pageFromPath('/login?locked'),'Sign in paused');
  assert.equal(pageFromPath('/signin?expired'),'Session expired');
  assert.equal(pageFromPath('/login?expired'),'Session expired');
});

test('task rubric, model-answer, schedule and preview routes resolve for a task UUID',()=>{
  assert.equal(pageFromPath('/admin/tasks/123e4567-e89b-12d3-a456-426614174000/rubric'),'Task rubric');
  assert.equal(pageFromPath('/admin/tasks/123e4567-e89b-12d3-a456-426614174000/model'),'Task model answer');
  assert.equal(pageFromPath('/admin/tasks/123e4567-e89b-12d3-a456-426614174000/schedule'),'Task schedule');
  assert.equal(pageFromPath('/admin/tasks/123e4567-e89b-12d3-a456-426614174000/preview'),'Task preview');
});

test('payment detail route resolves with its UUID while the queue remains separately routed',()=>{assert.equal(pageFromPath('/admin/payments'),'Payments');assert.equal(pageFromPath('/admin/payments/123e4567-e89b-12d3-a456-426614174000'),'Payment detail')});

test('unknown routes are not silently rendered as the member overview',()=>{
  assert.equal(pageFromPath('/does-not-exist'),'Not found');
  assert.equal(pageFromPath('/app/not-real'),'Not found');
});

test('checkout route accepts a selected plan query without changing route identity',()=>{assert.equal(pageFromPath('/checkout?plan=12'),'Checkout');assert.equal(pageFromPath('/checkout?plan=6'),'Checkout')});
