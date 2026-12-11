import test from 'node:test';
import assert from 'node:assert/strict';
import {isLateSubmission,missingTaskBlocks,publicationStatus,REQUIRED_TASK_BLOCKS} from './task-policy.js';

test('tasks opening in the future are scheduled',()=>{assert.equal(publicationStatus(new Date('2030-01-02T00:00:00Z'),new Date('2030-01-01T00:00:00Z')),'SCHEDULED')});
test('tasks opening now or earlier are published',()=>{const now=new Date('2030-01-01T00:00:00Z');assert.equal(publicationStatus(now,now),'PUBLISHED');assert.equal(publicationStatus(new Date(now.getTime()-1),now),'PUBLISHED')});
test('publishing requires the seven task content blocks',()=>{assert.deepEqual(missingTaskBlocks(['scenario','submission']),['email','document','question','decision','drafting']);assert.deepEqual(missingTaskBlocks(REQUIRED_TASK_BLOCKS),[])});
test('late submissions are allowed but correctly identified',()=>{const due=new Date('2030-01-01T17:00:00Z');assert.equal(isLateSubmission(due,new Date('2030-01-01T17:00:01Z')),true);assert.equal(isLateSubmission(due,due),false);assert.equal(isLateSubmission(null,new Date()),false)});
