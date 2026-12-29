{
const $ = id => document.getElementById(id);

// Add a project: put its images in assets/web and add a line here.
// bg / fg are the band colours; files are names without .webp
const projects = [
  {name:'Big Ticket', text:'A five-slide Instagram carousel for a curated home shop, from one coffee maker to a full wishlist.', bg:'#e4dcfb', fg:'#2f1a78', files:['ig1','ig2','ig3','ig4','ig5']},
  {name:'Jarik', text:'A six-slide LinkedIn carousel that explains an AI hiring tool one problem at a time.', bg:'#0b62d6', fg:'#ffffff', files:['ln1','ln2','ln3','ln4','ln5','ln6']},
  {name:'WellNestToday', text:'Launch posts for a wellness page: calm prompts, a five-minute reset and a post worth saving.', bg:'#93a78a', fg:'#14251a', files:['cd1','cd2','cd3','cd4','cd2_3','cd2_2','cd2_1']},
  {name:'Solshine', text:'An educational carousel for a medical practice on stress and recovery, ending in a booking prompt.', bg:'#ffe9a3', fg:'#5a2a10', files:['dr1','dr2','dr3','dr4']},
  {name:'MirrorGlowRoom', text:'Three welcome posts that introduce a new skincare page and what followers can expect from it.', bg:'#e9d3cb', fg:'#4a221c', files:['cd3_1','cd3_2','cd3_3']},
];
const reels = [['v1','Nina Wetz, talking to camera'],['v2','Nina Wetz, personal story'],['v3','Nina Wetz, on location'],['v4','Apartment listing tour']];

const arrow = d => `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="${d}"/></svg>`;
$('projects').innerHTML = projects.map((p,i) => `
  <article class="project" style="--b:${p.bg};--f:${p.fg}">
    <div class="txt"><h3>${p.name}</h3><p>${p.text}</p>
      <div class="move"><button data-go="-1" aria-label="Previous slides, ${p.name}">${arrow('M12 4l-6 6 6 6')}</button><button data-go="1" aria-label="Next slides, ${p.name}">${arrow('M8 4l6 6-6 6')}</button></div></div>
    <div class="strip" tabindex="0" aria-label="${p.name} slides">${p.files.map((f,n) => `<button class="slide" data-p="${i}" data-n="${n}" aria-label="Open slide ${n+1}"><img src="assets/web/${f}.webp" width="1080" height="${i===1?1350:1080}" loading="lazy" alt="${p.name}, slide ${n+1} of ${p.files.length}"></button>`).join('')}</div>
  </article>`).join('');
$('reels').innerHTML = reels.map(([f,t]) => `<figure><video src="assets/videos/${f}.mp4" poster="assets/web/${f}.jpg" controls playsinline preload="none" aria-label="${t}"></video><figcaption>${t}</figcaption></figure>`).join('');

const move = (strip,d) => strip.scrollBy({left: d*(strip.firstElementChild.offsetWidth+16), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
document.querySelectorAll('.strip').forEach(s => s.addEventListener('keydown', e => {
  const d = {ArrowRight:1,ArrowLeft:-1}[e.key];
  if (d && e.target.tagName !== 'VIDEO') { e.preventDefault(); move(s,d); }
}));
// Only one reel plays at a time
$('reels').addEventListener('play', e => document.querySelectorAll('video').forEach(v => v !== e.target && v.pause()), true);

// Slide viewer
let at = [0,0];
const show = (p,n) => {
  const f = projects[p].files; n = (n+f.length)%f.length; at = [p,n];
  $('big').src = `assets/web/${f[n]}.webp`; $('big').alt = `${projects[p].name}, slide ${n+1}`;
  $('count').textContent = `${n+1} / ${f.length}`;
};
$('projects').addEventListener('click', e => {
  const go = e.target.closest('[data-go]'), s = e.target.closest('.slide');
  if (go) move(go.closest('.project').querySelector('.strip'), +go.dataset.go);
  if (s) { show(+s.dataset.p, +s.dataset.n); $('box').showModal(); }
});
$('prev').onclick = () => show(at[0],at[1]-1);
$('next').onclick = () => show(at[0],at[1]+1);
$('close').onclick = () => $('box').close();
$('box').addEventListener('click', e => e.target === $('box') && $('box').close());
$('box').addEventListener('keydown', e => { if (e.key==='ArrowRight') $('next').click(); if (e.key==='ArrowLeft') $('prev').click(); });

// Contact form: keeps an unsent draft, sends with EmailJS, falls back to WhatsApp
const form = $('form'), fields = ['name','email','service','message'];
try { const d = JSON.parse(sessionStorage.draft||'{}'); fields.forEach(f => d[f] && ($(f).value = d[f])); } catch {}
form.addEventListener('input', () => { try { sessionStorage.draft = JSON.stringify(Object.fromEntries(fields.map(f => [f,$(f).value]))); } catch {} });
form.addEventListener('submit', async e => {
  e.preventDefault();
  $('send').disabled = true; $('status').textContent = 'Sending…';
  try {
    await window.emailjs.sendForm('service_emo1i9i','template_20js1wj',form,{publicKey:'X0qFevAwKiVX4Eo-G'});
    form.reset(); try { sessionStorage.removeItem('draft'); } catch {}
    $('status').textContent = 'Message sent. I will reply within 24 hours.';
  } catch {
    const a = document.createElement('a');
    a.href = 'https://wa.me/8801732522501?text=' + encodeURIComponent(`Hi Afroza, I'm ${$('name').value} (${$('email').value}). I need: ${$('service').value}. ${$('message').value}`);
    a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Send it on WhatsApp instead';
    $('status').replaceChildren('Your message was not sent. ', a);
  }
  $('send').disabled = false;
});
$('year').textContent = new Date().getFullYear();
}
