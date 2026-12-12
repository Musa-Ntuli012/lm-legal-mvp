import 'dotenv/config';
import {readdir,readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {Client} from 'pg';
import {isMigrationFile} from './migration-utils.js';

const connectionString=process.env.DATABASE_URL;
if(!connectionString)throw new Error('DATABASE_URL must be set before applying migrations.');
const migrationsDir=fileURLToPath(new URL('../supabase/migrations/',import.meta.url));
const client=new Client({connectionString,ssl:process.env.DATABASE_SSL==='disable'?false:process.env.DATABASE_SSL==='require'?{rejectUnauthorized:false}:process.env.NODE_ENV==='production'?{rejectUnauthorized:true}:undefined});
async function main(){await client.connect();try{await client.query("SELECT pg_advisory_lock(hashtext('lm-legal-schema-migrations'))");await client.query('CREATE TABLE IF NOT EXISTS schema_migrations(version text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())');await client.query('ALTER TABLE schema_migrations ENABLE ROW LEVEL SECURITY');const files=(await readdir(migrationsDir)).filter(isMigrationFile).sort();if(files.length===0)throw new Error('No versioned SQL migrations were found.');for(const file of files){const existing=await client.query('SELECT 1 FROM schema_migrations WHERE version=$1',[file]);if(existing.rowCount){console.log(`Already applied: ${file}`);continue}const sql=await readFile(new URL(`../supabase/migrations/${file}`,import.meta.url),'utf8');try{await client.query('BEGIN');await client.query(sql);await client.query('INSERT INTO schema_migrations(version) VALUES($1)',[file]);await client.query('COMMIT');console.log(`Applied: ${file}`)}catch(error){await client.query('ROLLBACK');throw new Error(`Migration ${file} failed; its transaction was rolled back.`,{cause:error})}}}finally{try{await client.query("SELECT pg_advisory_unlock(hashtext('lm-legal-schema-migrations'))")}catch{}await client.end()}}
main().catch(error=>{console.error(error instanceof Error?error.message:'Database migration failed.');process.exitCode=1});
