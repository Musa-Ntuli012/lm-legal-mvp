import {ApiRequestError} from './api.js';

export function authErrorMessage(e:unknown){
  if(e instanceof ApiRequestError){
    if(e.status>=500)return 'We could not complete that request. Please try again shortly.';
    if(e.code==='invalid_credentials')return 'Email or password is not right.';
    if(e.code==='account_not_active')return 'Please verify your email before signing in.';
    if(e.code==='csrf_invalid')return 'Your secure session expired. Refresh and try again.';
    if(e.code==='mfa_code_invalid')return 'That authenticator or recovery code is invalid or expired. Try again.';
    if(e.code==='mfa_challenge_missing_or_expired'||e.code==='mfa_challenge_invalid')return 'This verification step has expired. Sign in again to request a new code.';
    if(e.code==='verification_link_invalid_or_expired')return 'This verification link is invalid, already used, or expired. Try signing in if you have already verified your address.';
    if(e.code==='reset_link_invalid_or_expired')return 'This password reset link is invalid or has expired. Request a new reset link.';
    if(e.code&&/^[a-z0-9]+(?:_[a-z0-9]+)+$/.test(e.code))return 'We could not complete that request. Please try again.';
    return e.message;
  }
  return 'Something went wrong. Please try again.';
}
