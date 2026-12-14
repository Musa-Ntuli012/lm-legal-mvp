import test from 'node:test';
import assert from 'node:assert/strict';
import {pageFromPath,routePaths} from '../src/routes.js';

test('all configured application pages resolve from their direct URL',()=>{
  for(const [page,path] of Object.entries(routePaths))assert.equal(pageFromPath(path),page,`${path} should load ${page}`);
});

test('route table has no collisions and tolerates a trailing slash',()=>{
  const paths=Object.values(routePaths);
  assert.equal(new Set(paths).size,paths.length,'each page has a unique direct path');
  assert.equal(pageFromPath('/index.html'),'Landing');
  assert.equal(pageFromPath('/app/submissions/'),'Submissions');
  assert.equal(pageFromPath('/admin/privacy/'),'Privacy requests');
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

test('unknown routes are not silently rendered as the member overview',()=>{
  assert.equal(pageFromPath('/does-not-exist'),'Not found');
  assert.equal(pageFromPath('/app/not-real'),'Not found');
});
