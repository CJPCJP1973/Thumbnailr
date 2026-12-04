import {NextResponse} from 'next/server';import {getId,stripe} from '../../../lib/server.js';
export async function POST(req){
 const id=await getId(),origin=new URL(req.url).origin;
 const s=await stripe().checkout.sessions.create({mode:'payment',line_items:[{price:process.env.STRIPE_PRICE_ID,quantity:1}],client_reference_id:id,success_url:origin+'/?paid=1&session_id={CHECKOUT_SESSION_ID}',cancel_url:origin+'/'});
 return NextResponse.json({url:s.url})}
