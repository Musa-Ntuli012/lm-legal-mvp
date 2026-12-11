import test from 'node:test';
import assert from 'node:assert/strict';
import {renderEmail} from './email-templates.js';

test('verification template escapes names and encodes one-time tokens',()=>{const mail=renderEmail('VERIFY_EMAIL',{name:'<img src=x>',token:'abc+123'},'https://lm.example');assert.match(mail.html,/&lt;img src=x&gt;/);assert.doesNotMatch(mail.html,/<img src=x>/);assert.match(mail.html,/token=abc%2B123/);assert.match(mail.text,/expires in 24 hours/)});
test('payment email shows the exact EFT reference without HTML injection',()=>{const mail=renderEmail('ORDER_CREATED',{name:'Member',reference:'LMABC123',amount:'R 900.00',planName:'Six months'},'https://lm.example');assert.match(mail.subject,/EFT order/);assert.match(mail.html,/LMABC123/);assert.match(mail.text,/R 900.00/)});
test('untrusted text cannot inject mail headers',()=>{const injected=`Matter${String.fromCharCode(13,10)}Bcc: victim@example.com`;const mail=renderEmail('TASK_REMINDER',{taskTitle:injected},'https://lm.example');assert.equal(mail.subject.includes(String.fromCharCode(10)),false);assert.equal(mail.subject.includes(String.fromCharCode(13)),false)});
test('unknown email template names fail closed',()=>{assert.throws(()=>renderEmail('UNKNOWN',{},'https://lm.example'),/email_template_unknown/)});
