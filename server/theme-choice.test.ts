import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeThemeChoice} from '../src/theme.js';

test('accepts only supported explicit theme choices',()=>{
  assert.equal(normalizeThemeChoice('system'),'system');
  assert.equal(normalizeThemeChoice('light'),'light');
  assert.equal(normalizeThemeChoice('dark'),'dark');
});

test('invalid, stale, and missing theme choices fall back to system',()=>{
  for(const value of ['sepia','',null,undefined,42,{}])assert.equal(normalizeThemeChoice(value),'system');
});
