export type SessionPolicyState={authIssuedAt?:number;lastActivityAt?:number;role?:string};
export const SESSION_ABSOLUTE_MS=8*60*60*1000;
export const STAFF_IDLE_MS=30*60*1000;
export function isSessionExpired(session:SessionPolicyState,now=Date.now()){
 if(!session.authIssuedAt||!session.lastActivityAt)return true;
 if(now-session.authIssuedAt>=SESSION_ABSOLUTE_MS)return true;
 return ['MARKER','ADMIN','OWNER'].includes(session.role||'')&&now-session.lastActivityAt>=STAFF_IDLE_MS;
}
