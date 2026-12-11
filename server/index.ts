import 'dotenv/config';
import app from './app.js';
import {pool} from './db.js';

const port=Number(process.env.API_PORT||3001);
const server=app.listen(port,'0.0.0.0',()=>console.log(`LM Legal API listening on ${port}`));
async function shutdown(){server.close(async()=>{await pool.end();process.exit(0)})}
process.on('SIGTERM',shutdown);
process.on('SIGINT',shutdown);
