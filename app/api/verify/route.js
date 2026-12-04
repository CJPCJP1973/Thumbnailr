import {NextResponse} from 'next/server';import {redis,getId,status,stripe} from '../../../lib/server.js';
export const dynamic='force-dynamic';
export async function GET(req){
 const id=await getId(),sid=new URL(req.url).searchParams.get('session_id');
 if(sid){try{const s=await stripe().checkout.sessions.retrieve(sid);if(s.payment_status==='paid'&&s.client_reference_id===id)await redis.set('paid:'+id,1)}catch{}}
 return NextResponse.json(await status(id))}
