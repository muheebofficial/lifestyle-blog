import { notFound } from 'next/navigation';
import { marked } from 'marked';
import { db } from '@/lib/db';
import { samplePosts } from '@/lib/posts';
export const dynamic = 'force-dynamic';
export default async function Post({ params }) {
  const { slug } = await params;
  const p = samplePosts.find(s => s.slug === slug) || (await db().from('posts').select('*').eq('slug', slug).eq('status', 'published')
    .lte('published_at', new Date().toISOString()).maybeSingle()).data;
  if (!p) notFound();
  return <article><a href="/">All stories</a><h1>{p.title}</h1><p>{[p.category, ...(p.tags || [])].join(', ')}</p>
    {p.cover && <img src={p.cover} alt="" />}
    <div dangerouslySetInnerHTML={{ __html: marked.parse(p.body.replace(/</g, '&lt;')) }} />
    <p><a href="/#gift">Get the free workbook</a></p>
    <footer style={{ padding: '32px 0 0' }}><p>&copy; 2027 Dog-Eared. Designed by <a href="https://www.correctmarketer.com.ng/services/best-web-development-company-in-lagos-nigeria" target="_blank" rel="noopener" style={{ color: "inherit", textDecoration: "underline" }}>Correct Marketer NG</a></p></footer></article>;
}
