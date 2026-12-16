'use client';
import { useEffect, useState } from 'react';
import { db } from '@/lib/db';
const sb = db();
const blank = { title: '', category: 'Work', tags: '', cover: '', body: '', status: 'draft', when: '' };
const local = d => d ? new Date(new Date(d) - new Date(d).getTimezoneOffset() * 60000).toISOString().slice(0, 16) : '';

export default function Admin() {
  const [user, setUser] = useState(null), [posts, setPosts] = useState([]), [f, setF] = useState(blank), [msg, setMsg] = useState('');
  const load = async () => { const { data, error } = await sb.from('posts').select('*').order('created_at', { ascending: false }); error ? setMsg(error.message) : setPosts(data); };
  useEffect(() => { const { data } = sb.auth.onAuthStateChange((_, s) => setUser(s?.user || null)); return () => data.subscription.unsubscribe(); }, []);
  useEffect(() => { if (user) load(); }, [user?.id]);
  const set = k => e => setF({ ...f, [k]: e.target.value });

  async function login(e) {
    e.preventDefault();
    const { email, password } = Object.fromEntries(new FormData(e.target));
    const { error } = await sb.auth.signInWithPassword({ email, password });
    setMsg(error?.message || '');
  }
  async function save(e) {
    e.preventDefault();
    const slug = f.slug || f.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + Date.now().toString(36);
    const row = { title: f.title, slug, category: f.category, cover: f.cover, body: f.body, status: f.status,
      tags: String(f.tags).split(',').map(t => t.trim()).filter(Boolean),
      published_at: f.when ? new Date(f.when).toISOString() : new Date().toISOString() };
    const { error } = f.id ? await sb.from('posts').update(row).eq('id', f.id) : await sb.from('posts').insert(row);
    if (error) return setMsg(error.message);
    setF(blank); setMsg('Saved'); load();
  }
  async function remove() {
    if (!confirm('Delete this post?')) return;
    const { error } = await sb.from('posts').delete().eq('id', f.id);
    if (error) return setMsg(error.message);
    setF(blank); load();
  }
  async function upload(e) {
    const file = e.target.files[0]; if (!file) return;
    const path = Date.now() + '-' + file.name.replace(/[^\w.]/g, '_');
    const { error } = await sb.storage.from('media').upload(path, file);
    if (error) return setMsg(error.message);
    const url = sb.storage.from('media').getPublicUrl(path).data.publicUrl;
    setF(x => ({ ...x, cover: url }));
  }
  async function exportCsv() {
    const { data, error } = await sb.from('subscribers').select('email,created_at');
    if (error) return setMsg(error.message);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['email,date\n' + data.map(r => `"${/^[=+\-@]/.test(r.email) ? "'" : ''}${r.email.replace(/"/g, '""')}",${r.created_at}`).join('\n')], { type: 'text/csv' }));
    a.download = 'subscribers.csv'; a.click();
  }
  const add = mark => () => setF({ ...f, body: f.body + mark });

  if (!user) return <form className="admin" onSubmit={login}><h2>Writer login</h2><input name="email" type="email" placeholder="Email" required /><input name="password" type="password" placeholder="Password" required /><button>Log in</button><p>{msg}</p></form>;
  return <main className="admin">
    <button onClick={() => setF(blank)}>New post</button><button onClick={exportCsv}>Export subscribers</button><button onClick={() => sb.auth.signOut()}>Log out</button>
    <p>{msg}</p>
    <form onSubmit={save}>
      <input placeholder="Title" value={f.title} onChange={set('title')} required />
      <select value={f.category} onChange={set('category')}>{['Work', 'Relationships', 'Growth', 'Daily life'].map(c => <option key={c}>{c}</option>)}</select>
      <input placeholder="Tags, separated by commas" value={f.tags} onChange={set('tags')} />
      <label>Cover image<input type="file" accept="image/*" onChange={upload} /></label>
      {f.cover && <img src={f.cover} alt="" width="200" />}
      <button type="button" onClick={add('\n\n## Heading\n')}>Heading</button><button type="button" onClick={add(' **bold** ')}>Bold</button><button type="button" onClick={add('\n- item')}>List</button><button type="button" onClick={add(' [text](https://) ')}>Link</button>
      <textarea rows="16" placeholder="Write your story" value={f.body} onChange={set('body')} required />
      <select value={f.status} onChange={set('status')}><option value="draft">Draft</option><option value="published">Published</option></select>
      <label>Publish date (a future date schedules it)<input type="datetime-local" value={f.when} onChange={set('when')} /></label>
      <button>Save post</button>{f.id && <button type="button" onClick={remove}>Delete</button>}
    </form>
    <h3>Your posts</h3>
    {posts.map(p => <p key={p.id}><button onClick={() => setF({ ...p, tags: (p.tags || []).join(', '), when: local(p.published_at) })}>Edit</button> {p.title} ({p.status})</p>)}
  </main>;
}
