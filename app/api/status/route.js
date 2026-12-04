import {NextResponse} from 'next/server';import {getId,status} from '../../../lib/server.js';
export const dynamic='force-dynamic';
export async function GET(){return NextResponse.json(await status(await getId()))}
