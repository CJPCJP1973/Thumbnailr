import {Redis} from '@upstash/redis';import Stripe from 'stripe';import {cookies} from 'next/headers';import {randomUUID} from 'crypto';
export const redis=new Redis({url:process.env.UPSTASH_REDIS_REST_URL||process.env.KV_REST_API_URL,token:process.env.UPSTASH_REDIS_REST_TOKEN||process.env.KV_REST_API_TOKEN});
export const stripe=()=>new Stripe(process.env.STRIPE_SECRET_KEY);
export const FREE=Number(process.env.FREE_GENERATIONS||5);
export async function getId(){const c=await cookies();let id=c.get('tid')?.value;if(!id){id=randomUUID();c.set('tid',id,{httpOnly:true,sameSite:'lax',secure:true,maxAge:157680000,path:'/'})}return id}
export async function status(id){const [p,u]=await Promise.all([redis.get('paid:'+id),redis.get('free:'+id)]);return{paid:!!p,remaining:Math.max(0,FREE-Number(u||0))}}
