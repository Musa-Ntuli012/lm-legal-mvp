export type ProofOrderCandidate={id:string;payment_reference:string};
const normalized=(value:string)=>value.toUpperCase().replace(/[^A-Z0-9]/g,'');
export function matchInboundProofOrder(subject:string,candidates:ProofOrderCandidate[],attachmentCount:number,spamScore?:number){const normalizedSubject=normalized(subject);const matches=candidates.filter(order=>{const reference=normalized(order.payment_reference);return reference.length>=8&&normalizedSubject.includes(reference)});const candidate=matches.length===1?matches[0]:null;const acceptable=Boolean(candidate&&attachmentCount>0&&(spamScore===undefined||spamScore<=5));return{candidate,matched:acceptable?candidate:null,status:acceptable?'MATCHED':candidate?'NEW':'UNMATCHED'} as const}
export function hasProofInboxRecipient(recipients:string[],proofEmail:string){const target=proofEmail.trim().toLowerCase();return Boolean(target&&recipients.some(address=>address.trim().toLowerCase()===target))}
export function normalizeProviderMessageId(value:string){return value.trim().replace(/^<|>$/g,'').toLowerCase()}
export function isBounceEvent(value:string){return ['hardbounce','softbounce','blocked','invalid'].includes(value.toLowerCase())}
