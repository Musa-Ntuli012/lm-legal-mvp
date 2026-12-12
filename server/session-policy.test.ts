import test from 'node:test';
import assert from 'node:assert/strict';
import {isSessionExpired,SESSION_ABSOLUTE_MS,STAFF_IDLE_MS} from './session-policy.js';

test('requires timestamps and enforces an eight-hour absolute session lifetime',()=>{
 const now=2_000_000;
 assert.equal(isSessionExpired({},now),true);
 assert.equal(isSessionExpired({authIssuedAt:now,lastActivityAt:now,role:'MEMBER'},now),false);
 assert.equal(isSessionExpired({authIssuedAt:now-SESSION_ABSOLUTE_MS,lastActivityAt:now,role:'MEMBER'},now),true);
});

test('staff sessions expire after thirty idle minutes while member activity can continue',()=>{
 const now=2_000_000;
 const base={authIssuedAt:now-60_000,lastActivityAt:now-STAFF_IDLE_MS,role:'ADMIN'};
 assert.equal(isSessionExpired(base,now),true);
 assert.equal(isSessionExpired({...base,lastActivityAt:now-STAFF_IDLE_MS+1},now),false);
 assert.equal(isSessionExpired({...base,role:'MEMBER'},now),false);
});
