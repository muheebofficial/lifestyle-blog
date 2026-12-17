import Script from 'next/script';
import body from './body';
import { db } from '@/lib/db';
import { samplePosts } from '@/lib/posts';
export const dynamic = 'force-dynamic';
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export default async function Home() {
  const { data } = await db().from('posts').select('title,slug,category,cover').eq('status', 'published')
    .lte('published_at', new Date().toISOString()).order('published_at', { ascending: false });
  const cards = [...(data || []), ...samplePosts].map(p => `<a class="post" data-c="${esc(p.category)}" href="/post/${esc(p.slug)}">${p.cover ? `<img src="${esc(p.cover)}" alt="">` : ''}<h3>${esc(p.title)}</h3><p>${esc(p.category)}</p></a>`).join('') || '<p>New stories are coming soon.</p>';
  return <><div dangerouslySetInnerHTML={{ __html: body.replace('__POSTS__', () => cards) }} /><Script src="/site.js" /></>;
}
