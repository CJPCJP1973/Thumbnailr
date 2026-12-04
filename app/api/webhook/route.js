import {redis,stripe} from '../../../lib/server.js';
export async function POST(req){
 const sig=req.headers.get('stripe-signature'),body=await req.text();let ev;
 try{ev=stripe().webhooks.constructEvent(body,sig,process.env.STRIPE_WEBHOOK_SECRET)}catch{return new Response('bad signature',{status:400})}
 if(ev.type==='checkout.session.completed'||ev.type==='checkout.session.async_payment_succeeded'){const s=ev.data.object;if(s.payment_status==='paid'&&s.client_reference_id)await redis.set('paid:'+s.client_reference_id,1)}
 return new Response('ok')}
