import pg from 'pg';
import type {Pool} from 'pg';

const connectionString=process.env.DATABASE_URL;
if(!connectionString) throw new Error('DATABASE_URL must be set to start the API.');
const ssl=process.env.NODE_ENV==='production'?{rejectUnauthorized:true}:process.env.DATABASE_SSL==='disable'?false:process.env.DATABASE_SSL==='require'?{rejectUnauthorized:false}:undefined;
export const pool:Pool=new pg.Pool({connectionString,ssl,max:Number(process.env.PG_POOL_MAX||2),idleTimeoutMillis:30_000,connectionTimeoutMillis:5_000});
pool.on('error',(error)=>console.error('Unexpected idle PostgreSQL client error',error));
