import test from 'node:test';
import assert from 'node:assert/strict';
import {countSubmissionWords,submissionReceiptReference} from './submission-receipt.js';
test('submission word count excludes structured field names and JSON syntax',()=>{assert.equal(countSubmissionWords(JSON.stringify({'Issue and objective':'A good reason for dismissal.','Application':'Advise on referral periods.'})),9);assert.equal(countSubmissionWords('One, two—three!'),3);assert.equal(countSubmissionWords(''),0)});
test('receipt reference is stable, compact and uses the anonymous marker token',()=>{const id='a1b2c3d4-e5f6-4789-8123-0123456789ab';assert.equal(submissionReceiptReference(id),'SA1B2C3D4');assert.equal(submissionReceiptReference(id),submissionReceiptReference(id))});
