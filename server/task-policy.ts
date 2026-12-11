export const REQUIRED_TASK_BLOCKS=['scenario','email','document','question','decision','drafting','submission'] as const;
export type TaskBlockType=typeof REQUIRED_TASK_BLOCKS[number];
export type PublicationStatus='SCHEDULED'|'PUBLISHED';
export function publicationStatus(opensAt:Date,now:Date=new Date()):PublicationStatus{return opensAt.getTime()>now.getTime()?'SCHEDULED':'PUBLISHED'}
export function missingTaskBlocks(types:Iterable<string>):string[]{const present=new Set(types);return REQUIRED_TASK_BLOCKS.filter(type=>!present.has(type))}
export function isLateSubmission(dueAt:Date|null,submittedAt:Date):boolean{return dueAt!==null&&submittedAt.getTime()>dueAt.getTime()}
