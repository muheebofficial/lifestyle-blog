import { notFound } from 'next/navigation';
import { marked } from 'marked';
import { db } from '@/lib/db';
export const dynamic = 'force-dynamic';
export default async function Post({ params }) {
  const { slug } = await params;
  const { data: p } = await db().from('posts').select('*').eq('slug', slug).eq('status', 'published')
    .lte('published_at', new Date().toISOString()).maybeSingle();
  if (!p) notFound();
  return <article><a href="/">All stories</a><h1>{p.title}</h1><p>{[p.category, ...(p.tags || [])].join(', ')}</p>
    {p.cover && <img src={p.cover} alt="" />}
    <div dangerouslySetInnerHTML={{ __html: marked.parse(p.body.replace(/</g, '&lt;')) }} />
    <p><a href="/#gift">Get the free workbook</a></p></article>;
}
