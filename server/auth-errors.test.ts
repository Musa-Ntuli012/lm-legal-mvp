import test from 'node:test';
import assert from 'node:assert/strict';
import {ApiRequestError} from '../src/api.js';
import {authErrorMessage} from '../src/auth-errors.js';

test('authentication flow maps invalid and expired token codes to human-readable guidance',()=>{
  assert.equal(authErrorMessage(new ApiRequestError('verification_link_invalid_or_expired',400,'verification_link_invalid_or_expired')),'This verification link is invalid, already used, or expired. Try signing in if you have already verified your address.');
  assert.equal(authErrorMessage(new ApiRequestError('reset_link_invalid_or_expired',400,'reset_link_invalid_or_expired')),'This password reset link is invalid or has expired. Request a new reset link.');
  assert.equal(authErrorMessage(new ApiRequestError('mfa_challenge_missing_or_expired',401,'mfa_challenge_missing_or_expired')),'This verification step has expired. Sign in again to request a new code.');
});

test('authentication flow does not surface unknown server codes as instructions',()=>{
  assert.equal(authErrorMessage(new ApiRequestError('backend_operation_42',400,'backend_operation_42')),'We could not complete that request. Please try again.');
});
