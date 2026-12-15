import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluateStatementLine} from './statement-matching.js';
const orderDate=new Date('2026-11-27T12:00:00Z');
test('statement match normalizes reference spaces and verifies amount and SAST-window date',()=>{assert.deepEqual(evaluateStatementLine('27/11/2026 EFT LM4K7F3A91C2 R699.00','LM4K 7F3A 91C2',69900,orderDate),{referenceFound:true,amountMatches:true,withinFiveDays:true})});
test('statement match flags wrong amount and date independently',()=>{assert.deepEqual(evaluateStatementLine('2026-12-10 LM4K 7F3A 91C2 R649.00','LM4K 7F3A 91C2',69900,orderDate),{referenceFound:true,amountMatches:false,withinFiveDays:false})});
test('statement match rejects malformed dates and does not infer absent evidence',()=>{assert.deepEqual(evaluateStatementLine('31/02/2026 LM4K 7F3A 91C2 R699.00','LM4K 7F3A 91C2',69900,orderDate),{referenceFound:true,amountMatches:true,withinFiveDays:false})});
