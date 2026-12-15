import test from 'node:test';
import assert from 'node:assert/strict';
import {hasProofInboxRecipient,isBounceEvent,matchInboundProofOrder,normalizeProviderMessageId} from './brevo-inbound-policy.js';
const orders=[{id:'a',payment_reference:'LM4K7F3A91C2'},{id:'b',payment_reference:'LM1234567890'}];
test('Brevo proof matches ignore spaces and punctuation but require a unique reference',()=>{const result=matchInboundProofOrder('Re: LM4K 7F3A-91C2',orders,1,0.2);assert.equal(result.matched?.id,'a');assert.equal(result.status,'MATCHED');assert.equal(matchInboundProofOrder('LM4K 7F3A 91C2 and LM1234567890',orders,1,0).status,'UNMATCHED')});
test('inbound email is not treated as a proof without an attachment or with high spam score',()=>{assert.equal(matchInboundProofOrder('LM4K7F3A91C2',orders,0,0).status,'NEW');assert.equal(matchInboundProofOrder('LM4K7F3A91C2',orders,1,5.1).status,'NEW');assert.equal(matchInboundProofOrder('no reference',orders,1,0).status,'UNMATCHED')});
test('proof inbox recipient matching is case-insensitive and exact',()=>{assert.equal(hasProofInboxRecipient(['Payment@Example.co.za'],'payment@example.co.za'),true);assert.equal(hasProofInboxRecipient(['other@example.co.za'],'payment@example.co.za'),false)});
test('Brevo message identifiers normalize brackets and bounce event names',()=>{assert.equal(normalizeProviderMessageId('<ABC-123@brevo.test>'),'abc-123@brevo.test');assert.equal(isBounceEvent('hardBounce'),true);assert.equal(isBounceEvent('delivered'),false)});
