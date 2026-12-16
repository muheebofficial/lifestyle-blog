
:root{box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);--bg:#f5f6fc;--ink:#151a3d;--card:#fff;--blue:#2b43cf;--gold:#ffb627}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]){color-scheme:dark;--bg:#10132a;--ink:#eef0ff;--card:#1b2043}}
:root[data-theme=dark]{color-scheme:dark;--bg:#10132a;--ink:#eef0ff;--card:#1b2043}
*{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--ink);font:18px/1.65 Literata,Georgia,serif}
h1,h2,h3,nav,button,input,.btn{font-family:'Bricolage Grotesque',system-ui,sans-serif}
h1{font-size:clamp(2.6rem,8vw,5.4rem);line-height:.98;letter-spacing:-.03em}
h2{font-size:clamp(1.8rem,5vw,3rem);line-height:1.1;margin-bottom:24px}
section,footer{padding:72px max(22px,calc(50% - 520px))}
.hero{background:var(--blue);color:#fff;display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:32px;align-items:center;min-height:92vh;overflow:hidden;padding-top:24px}
nav{grid-column:1/-1;display:flex;justify-content:space-between;font-weight:800}
nav a{color:inherit}
.btn{display:inline-block;background:var(--gold);color:#151a3d;border:0;border-radius:40px;padding:14px 26px;font-weight:800;font-size:1rem;text-decoration:none;cursor:pointer;margin-top:22px}
.hero p{max-width:32ch;margin-top:18px}
.stage{perspective:1200px;height:410px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:36px;cursor:pointer}
.float{transform-style:preserve-3d;animation:float 6s ease-in-out infinite}
@keyframes float{50%{transform:translateY(-22px) rotateZ(-2deg)}}
.book{width:150px;height:240px;position:relative;left:75px;transform-style:preserve-3d;transform:rotateX(var(--x,24deg)) rotateY(var(--y,-8deg));transition:transform .2s}
.cover{position:absolute;top:-7px;bottom:-7px;left:-158px;right:-8px;background:linear-gradient(90deg,#e99a00,#ffb627 45%,#a96c00 50%,#ffb627 55%,#e99a00);border-radius:10px;transform:translateZ(-16px);box-shadow:0 8px 0 #9a6400}
.page,.face{position:absolute;inset:0;background:#fffdf6;color:#151a3d;padding:14px 12px;font-size:11.5px;line-height:1.45;text-align:left}
.page{box-shadow:0 2px 0 #cfc9b8,0 4px 0 #fffdf6,0 6px 0 #cfc9b8,0 8px 0 #fffdf6,0 10px 0 #cfc9b8}
.base-l{left:-150px;right:100%;background:linear-gradient(90deg,#fffdf6 80%,#d9d4c4);transform:translateZ(-4px)}
.base-r{transform:translateZ(-4px)}
.leaf{position:absolute;inset:0;transform-origin:left;transform-style:preserve-3d;transition:transform 1.3s cubic-bezier(.45,.05,.25,1)}
.face{backface-visibility:hidden;-webkit-backface-visibility:hidden;transform:translateZ(.5px);background:linear-gradient(90deg,#d9d4c4,#fffdf6 18%)}
.back{transform:rotateY(180deg) translateZ(.5px);background:linear-gradient(270deg,#d9d4c4,#fffdf6 18%)}
.page b,.face b{display:block;font:800 16px/1.15 'Bricolage Grotesque',sans-serif;margin-bottom:8px;color:#2b43cf}
.shade{width:240px;height:18px;border-radius:50%;background:#0007;filter:blur(12px);animation:shade 6s ease-in-out infinite}
@keyframes shade{50%{transform:scale(.75);opacity:.55}}
.story{max-width:none}
.ch{border-left:4px solid var(--blue);padding:0 0 48px 26px;max-width:620px;opacity:.25;transform:translateX(30px);transition:.7s}
.ch.on{opacity:1;transform:none}
.ch h3{font-size:1.5rem}
.posts{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:20px}
.post{background:var(--card);color:inherit;border:0;text-align:left;border-radius:6px 26px 6px 6px;padding:28px;cursor:pointer;font:inherit;transition:transform .25s}
.post:hover,.post:focus-visible{transform:translateY(-6px) rotate(-1deg)}
.post h3{font-size:1.45rem;line-height:1.15;margin-bottom:10px}
.row{overflow:hidden;margin-bottom:12px}
.track{display:flex;width:max-content;animation:scroll 26s linear infinite}
.rev .track{animation-direction:reverse}
.row:hover .track,.row:focus-within .track{animation-play-state:paused}
@keyframes scroll{to{transform:translateX(-50%)}}
.tax button,.cats button{font:600 .95rem 'Bricolage Grotesque',sans-serif;border:2px solid var(--ink);background:none;color:var(--ink);border-radius:40px;padding:8px 18px;margin-right:12px;cursor:pointer;white-space:nowrap}
.cats{display:flex;flex-wrap:wrap;row-gap:10px;margin:24px 0}
.cats button[aria-pressed=true]{background:var(--blue);border-color:var(--blue);color:#fff}
@media(prefers-reduced-motion:reduce){.row{overflow-x:auto}}
#gift{background:var(--gold);color:#151a3d}
input{padding:14px 18px;border-radius:40px;border:2px solid #151a3d;font-size:1rem;width:min(100%,320px);margin-right:8px;background:#fff;color:#151a3d}
#gift .btn{background:#151a3d;color:#fff}
#prompts{margin-top:24px;padding-left:22px}
dialog{background:var(--card);color:var(--ink);border:0;border-radius:14px;width:min(92vw,640px);padding:32px;margin:auto}
dialog::backdrop{background:#0a0d22cc}
dialog h3{font-size:1.2rem;margin-top:22px}
:focus-visible{outline:3px solid var(--gold);outline-offset:3px}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}html{scroll-behavior:auto}}

[hidden]{display:none!important}a.post{display:block;text-decoration:none}article{max-width:720px;margin:auto;padding:48px 22px}article img{max-width:100%}.admin{max-width:760px;margin:auto;padding:32px 18px}.admin input,.admin select,.admin textarea{display:block;width:100%;margin:8px 0;padding:12px;border-radius:8px;font:inherit}.admin button{margin:4px;padding:8px 14px}
