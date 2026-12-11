import type {NextFunction,Request,Response} from 'express';
import {randomBytes,timingSafeEqual} from 'node:crypto';
import {pool} from './db.js';

export type Role='MEMBER'|'MARKER'|'ADMIN'|'OWNER';
declare module 'express-session' {interface SessionData {userId?:string;role?:Role;csrfToken?:string}}
export async function requireAuth(req:Request,res:Response,next:NextFunction){if(!req.session.userId)return res.status(401).json({error:'authentication_required'});try{const result=await pool.query('SELECT id, role, status FROM users WHERE id=$1',[req.session.userId]);const user=result.rows[0];if(!user||user.status!=='ACTIVE'){req.session.destroy(()=>{});return res.status(401).json({error:'authentication_required'});}req.session.role=user.role as Role;next()}catch(e){next(e)}}
export function requireRole(...roles:Role[]){return(req:Request,res:Response,next:NextFunction)=>{if(!req.session.role||!roles.includes(req.session.role))return res.status(403).json({error:'forbidden'});next()}}
export async function requirePracticalAccess(req:Request,res:Response,next:NextFunction){if(['MARKER','ADMIN','OWNER'].includes(req.session.role||''))return next();try{const result=await pool.query("SELECT 1 FROM entitlements WHERE member_id=$1 AND ((practical_ends_at>now() AND (practical_starts_at IS NULL OR practical_starts_at<=now())) OR provisional_until>now()) LIMIT 1",[req.session.userId]);if(!result.rowCount)return res.status(403).json({error:'practical_access_required'});next()}catch(error){next(error)}}
export function csrfProtection(req:Request,res:Response,next:NextFunction){if(['GET','HEAD','OPTIONS'].includes(req.method))return next();const supplied=req.get('x-csrf-token');const expected=req.session.csrfToken;if(!supplied||!expected)return res.status(403).json({error:'csrf_invalid'});const a=Buffer.from(supplied),b=Buffer.from(expected);if(a.length!==b.length||!timingSafeEqual(a,b))return res.status(403).json({error:'csrf_invalid'});next()}
export function newCsrfToken(){return randomBytes(32).toString('base64url')}
