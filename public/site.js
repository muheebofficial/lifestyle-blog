(()=>{
const hero=document.getElementById('hero'),book=document.getElementById('book');
hero.addEventListener('pointermove',e=>{book.style.setProperty('--y',(-8+(e.clientX/innerWidth-.5)*30)+'deg');book.style.setProperty('--x',(24-(e.clientY/innerHeight-.5)*24)+'deg')});
const leaves=[...document.querySelectorAll('.leaf')],stage=document.getElementById('stage');
let n=0,timer;
const draw=()=>leaves.forEach((l,i)=>l.style.transform=i<n?`translateZ(${i+1}px) rotateY(-180deg)`:`translateZ(${leaves.length-i}px) rotateY(0deg)`);
const turn=()=>{n=(n+1)%(leaves.length+1);draw()};
const play=()=>{clearInterval(timer);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(turn,3800)};
stage.onclick=()=>{turn();play()};
stage.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();stage.onclick()}};
draw();play();
const cats=[...document.querySelectorAll('.cats button')];
const pick=c=>{cats.forEach(b=>b.setAttribute('aria-pressed',b.textContent===c));document.querySelectorAll('.post').forEach(p=>p.hidden=c!=='All'&&p.dataset.c!==c)};
cats.forEach(b=>b.onclick=()=>pick(b.textContent));
document.querySelectorAll('.track').forEach(t=>{const set=[...t.children];for(let i=0;i<3;i++)set.forEach(b=>{const k=b.cloneNode(true);k.tabIndex=-1;k.setAttribute('aria-hidden','true');t.append(k)})});
document.querySelectorAll('.tax button').forEach(b=>b.onclick=()=>pick(b.dataset.c));
const io=new IntersectionObserver(a=>a.forEach(x=>x.isIntersecting&&x.target.classList.add('on')),{threshold:.6});
document.querySelectorAll('.ch').forEach(c=>io.observe(c));

document.getElementById('form').onsubmit=async e=>{e.preventDefault();const f=e.target;
const r=await fetch('/api/subscribe',{method:'POST',body:JSON.stringify({email:f.querySelector('input').value})}).catch(()=>null);
if(!r||!r.ok)return alert('That did not save. Please try again.');f.hidden=true;document.getElementById('done').hidden=false};
})();
