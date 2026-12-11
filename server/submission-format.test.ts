import test from 'node:test';
import assert from 'node:assert/strict';
import {formatSubmissionAnswer} from '../src/submission-format.js';
test('formats structured practical submissions by field',()=>{assert.deepEqual(formatSubmissionAnswer(JSON.stringify({Issue:'Dismissal',Analysis:'The deadline is 30 days.'})),[{label:'Issue',value:'Dismissal'},{label:'Analysis',value:'The deadline is 30 days.'}])});
test('keeps legacy plain-text answers readable',()=>{assert.deepEqual(formatSubmissionAnswer('Plain answer'),[{label:'Response',value:'Plain answer'}])});
