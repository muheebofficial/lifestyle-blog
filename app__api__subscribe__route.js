import { db } from '@/lib/db';
export async function POST(req) {
  const { email } = await req.json().catch(() => ({}));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '')) return new Response(null, { status: 400 });
  const { error } = await db().from('subscribers').insert({ email: email.toLowerCase() });
  return new Response(null, { status: error && error.code !== '23505' ? 500 : 200 });
}
