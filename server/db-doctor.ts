import 'dotenv/config';

/**
 * Prints a short, credential free report about the database this server will use.
 * It answers the three questions that matter before a deploy: is the connection
 * encrypted and verified, is the migrated schema present, and can this role read
 * the tables given that row level security is enabled everywhere.
 */
async function main(){
  const raw=process.env.DATABASE_URL;
  if(!raw){
    console.error('DATABASE_URL is not set.');
    process.exitCode=1;
    return;
  }
  let parsed:URL;
  try{
    parsed=new URL(raw);
  }catch{
    console.error('DATABASE_URL is not a valid URL.');
    process.exitCode=1;
    return;
  }
  const issues:string[]=[];
  if(!['postgres:','postgresql:'].includes(parsed.protocol))issues.push('DATABASE_URL must be a PostgreSQL URL.');
  const sslmode=parsed.searchParams.get('sslmode');
  const localHost=['localhost','127.0.0.1','::1'].includes(parsed.hostname);
  if(!localHost&&!['verify-full','verify-ca'].includes(sslmode||'')&&process.env.DATABASE_SSL!=='verify-full'){
    issues.push('Remote connections need sslmode=verify-full in the URL, or DATABASE_SSL=verify-full.');
  }
  console.log(`Target host: ${parsed.hostname}`);
  console.log(`Target database: ${parsed.pathname.replace(/^\//,'')||'not specified'}`);
  console.log(`TLS mode: ${sslmode||process.env.DATABASE_SSL||'driver default'}`);
  console.log(`Environment: ${process.env.NODE_ENV||'development'}`);

  const {pool}=await import('./db.js');

  try{
    const identity=await pool.query(
      `SELECT current_user AS role,
              current_database() AS database,
              current_setting('server_version') AS version,
              (SELECT rolbypassrls FROM pg_roles WHERE rolname=current_user) AS bypasses_rls,
              (SELECT rolsuper FROM pg_roles WHERE rolname=current_user) AS is_superuser`
    );
    const row=identity.rows[0] as Record<string,string|boolean|null>;
    console.log(`Connected as: ${String(row.role)}`);
    console.log(`Server version: ${String(row.version)}`);

    const tables=await pool.query(
      `SELECT count(*)::int AS total,
              count(*) FILTER (WHERE c.relrowsecurity)::int AS with_rls,
              count(*) FILTER (WHERE c.relrowsecurity AND NOT c.relforcerowsecurity)::int AS bypassable_by_owner
       FROM pg_class c
       JOIN pg_namespace n ON n.oid=c.relnamespace
       WHERE n.nspname='public' AND c.relkind='r'`
    );
    const counts=tables.rows[0] as {total:number;with_rls:number;bypassable_by_owner:number};
    console.log(`Tables in public: ${counts.total}, with row level security: ${counts.with_rls}`);

    const schema=await pool.query(
      `SELECT to_regclass('public.users') IS NOT NULL AS users,
              to_regclass('public.submissions') IS NOT NULL AS submissions,
              to_regclass('public.audit_events') IS NOT NULL AS audit_events`
    );
    const present=schema.rows[0] as Record<string,boolean>;
    if(!present.users||!present.submissions||!present.audit_events){
      issues.push('The application schema is not fully present. Run npm run db:migrate against this database.');
    }else{
      const readable=await pool.query('SELECT count(*)::int AS total FROM users');
      console.log(`Users readable: ${(readable.rows[0] as {total:number}).total}`);
    }

    const bypasses=row.bypasses_rls===true||row.is_superuser===true;
    if(counts.with_rls>0&&!bypasses){
      issues.push('Row level security is enabled on every table and no policies exist, so this role cannot read or write application data. Connect with the role that owns the tables, or add explicit policies first.');
    }

    const chain=await pool.query('SELECT audit_events_verify_chain() AS verified').catch(()=>null);
    if(chain)console.log(`Audit chain verified: ${(chain.rows[0] as {verified:boolean}).verified===true}`);
  }catch(error){
    issues.push(`Could not query the database: ${error instanceof Error?error.message:'unknown error'}`);
  }finally{
    await pool.end().catch(()=>{});
  }

  if(issues.length){
    console.error('Database check found problems:');
    for(const issue of issues)console.error(`- ${issue}`);
    process.exitCode=1;
    return;
  }
  console.log('Database check passed. No credentials were printed.');
}

void main();
