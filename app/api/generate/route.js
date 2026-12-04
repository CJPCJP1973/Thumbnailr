import {NextResponse} from 'next/server';import {redis,getId,status,FREE} from '../../../lib/server.js';
export const maxDuration=60;
export async function POST(req){
 const id=await getId();const {prompt,json}=await req.json();
 if(!prompt||String(prompt).length>8000)return NextResponse.json({error:'bad_request'},{status:400});
 const s=await status(id);
 if(!s.paid){const n=await redis.incr('free:'+id);if(n>FREE){await redis.decr('free:'+id);return NextResponse.json({error:'paywall',remaining:0},{status:402})}}
 const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':process.env.ANTHROPIC_API_KEY,'anthropic-version':'2023-06-01'},body:JSON.stringify({model:process.env.ANTHROPIC_MODEL||'claude-sonnet-4-6',max_tokens:4000,messages:[{role:'user',content:prompt+(json?'\n\nReturn only valid JSON, no markdown fences.':'')}]})});
 if(!r.ok){if(!s.paid)await redis.decr('free:'+id);return NextResponse.json({error:'upstream'},{status:502})}
 const d=await r.json();const text=(d.content||[]).map(c=>c.text||'').join('');
 let parsed=null;if(json){try{parsed=JSON.parse(text.replace(/```json|```/g,'').trim())}catch{}}
 return NextResponse.json({text,json:parsed,remaining:(await status(id)).remaining})}
