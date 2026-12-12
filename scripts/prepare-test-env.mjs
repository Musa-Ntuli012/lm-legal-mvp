import {randomBytes} from 'node:crypto';
import {chmod,readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';

const file=resolve('.env.test');
let source;
try{source=await readFile(file,'utf8')}catch{throw new Error('Copy .env.test.example to .env.test before preparing test secrets.')}
const databaseLine=source.split(/\r?\n/).find(line=>/^\s*DATABASE_URL\s*=/.test(line));
const databaseValue=databaseLine?.slice(databaseLine.indexOf('=')+1).trim().replace(/^(['"])(.*)\1$/,'$2');
let databaseUrl;
try{databaseUrl=new URL(databaseValue||'')}catch{throw new Error('Set DATABASE_URL in .env.test to a local disposable test database.')}
const localHosts=new Set(['localhost','127.0.0.1','::1']);
const databaseName=decodeURIComponent(databaseUrl.pathname.replace(/^\//,''));
if(!localHosts.has(databaseUrl.hostname)||!/(^|[_-])test($|[_-])/i.test(databaseName))throw new Error('Refusing to write test secrets: DATABASE_URL must use a local host and a database name with a distinct test segment.');
const values={SESSION_SECRET:randomBytes(32).toString('hex'),EMAIL_TOKEN_ENCRYPTION_KEY:randomBytes(32).toString('hex')};
let lines=source.split(/\r?\n/);
for(const [key,value] of Object.entries(values)){const pattern=new RegExp(`^\\s*${key}\\s*=`);const index=lines.findIndex(line=>pattern.test(line));if(index>=0)lines[index]=`${key}=${value}`;else lines.push(`${key}=${value}`)}
await writeFile(file,lines.join('\n').replace(/\n*$/,'\n'),{encoding:'utf8'});
if(process.platform!=='win32')await chmod(file,0o600);
console.log('Generated fresh SESSION_SECRET and EMAIL_TOKEN_ENCRYPTION_KEY in ignored .env.test. Secret values were not printed.');
