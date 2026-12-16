import test from 'node:test';
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {decryptTotpSecret,encryptTotpSecret,generateRecoveryCodes,generateTotpSecret,hashRecoveryCode,isRecoveryCode,totpUri,verifyTotp} from './mfa.js';
const oldKey=process.env.MFA_SECRET_ENCRYPTION_KEY;process.env.MFA_SECRET_ENCRYPTION_KEY=randomBytes(32).toString('hex');
test('generates standard base32 TOTP secrets and provisioning URIs',()=>{const secret=generateTotpSecret();assert.match(secret,/^[A-Z2-7]{32}$/);assert.match(totpUri(secret,'owner@example.test'),/^otpauth:\/\/totp\//)});
test('verifies RFC 6238 TOTP values inside the clock window',()=>{
 const secret='GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ'; //gitleaks:allow public RFC 6238 test vector, not a credential
 assert.equal(verifyTotp(secret,'287082',59_000),true);
 assert.equal(verifyTotp(secret,'081804',1_111_111_109_000),true);
 assert.equal(verifyTotp(secret,'050471',1_111_111_111_000),true);
 assert.equal(verifyTotp(secret,'000000',59_000),false);
 assert.equal(verifyTotp(secret,'287082x',59_000),false);
});
test('encrypts TOTP secrets and hashes one-time recovery codes',()=>{const encrypted=encryptTotpSecret('TESTSECRET');assert.equal(decryptTotpSecret(encrypted.ciphertext,encrypted.iv,encrypted.tag),'TESTSECRET');assert.throws(()=>decryptTotpSecret(encrypted.ciphertext,encrypted.iv,'00'.repeat(16)));const codes=generateRecoveryCodes();assert.equal(codes.length,10);assert.ok(codes.every(code=>/^[A-F0-9]{4}(?:-[A-F0-9]{4}){3}$/.test(code)));assert.ok(isRecoveryCode(codes[0]));assert.ok(isRecoveryCode(codes[0].replaceAll('-','').toLowerCase()));assert.ok(!isRecoveryCode(codes[0].replaceAll('-','---')));assert.ok(!isRecoveryCode('not-a-recovery-code'));assert.equal(hashRecoveryCode('user-id',codes[0]),hashRecoveryCode('user-id',codes[0]));assert.equal(hashRecoveryCode('user-id',codes[0]),hashRecoveryCode('user-id',codes[0].replaceAll('-','').toLowerCase()));assert.notEqual(hashRecoveryCode('user-id',codes[0]),hashRecoveryCode('another-user',codes[0]))});
process.on('exit',()=>{if(oldKey===undefined)delete process.env.MFA_SECRET_ENCRYPTION_KEY;else process.env.MFA_SECRET_ENCRYPTION_KEY=oldKey});
