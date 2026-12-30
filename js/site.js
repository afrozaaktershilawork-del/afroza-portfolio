{
const $ = id => document.getElementById(id);
const V = 'assets/video/', S = 'assets/still/', W = 'assets/web/', OLD = 'assets/videos/';
const icon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg>';

/* ---------- Your work. To add a video: put the .mp4 in assets/video, a cover
   image in assets/still, then copy one line below and change the words. ---------- */
const work = {
  perfume: {name:'Perfume ad', len:'10 seconds', src:V+'perfume.mp4', loop:V+'perfume-loop.mp4', pic:S+'perfume-hold.jpg',
    text:'A vertical fragrance ad with an AI presenter.', did:['Product in frame from the first second','Spray and reaction shots show it in use','Black and gold styling for a premium look']},
  oil: {name:'Face oil ad', len:'12 seconds', src:V+'face-oil.mp4', loop:V+'face-oil-loop.mp4', pic:S+'oil-hook.jpg',
    text:'A UGC-style skincare ad for a rosehip oil, made with AI.', did:['Opens on a surprised reaction','Close-ups that show texture and glow','Fast cuts for TikTok and Reels']},
  talk: {name:'Talking-head reel', len:'17 seconds', src:V+'talking-head.mp4', loop:V+'talking-head-loop.mp4', pic:S+'talk-pip.jpg',
    text:'A reel for a wellness business, edited so the story is easy to follow on mute.', did:['Energetic opening to catch attention','Bold captions with highlighted keywords','B-roll with the speaker in picture']},
  r1: {name:'Moving from love', len:'Captioned reel', src:OLD+'v1.mp4', pic:W+'v1.jpg'},
  r2: {name:'A personal story', len:'Captioned reel', src:OLD+'v2.mp4', pic:W+'v2.jpg'},
  r3: {name:'On location', len:'Captioned reel', src:OLD+'v3.mp4', pic:W+'v3.jpg'},
  r4: {name:'Apartment tour', len:'Listing video', src:OLD+'v4.mp4', pic:W+'v4.jpg'},
};
const posts = [
  {name:'Big Ticket', text:'Five-slide Instagram carousel for a home shop.', files:['ig1','ig2','ig3','ig4','ig5']},
  {name:'MirrorGlowRoom', text:'Welcome posts for a new skincare page.', files:['cd3_1','cd3_2','cd3_3']},
  {name:'WellNestToday', text:'Launch posts for a wellness page.', files:['cd1','cd2','cd3','cd4','cd2_3','cd2_2','cd2_1']},
  {name:'Solshine', text:'Educational carousel for a medical practice.', files:['dr2','dr3','dr4']},
  {name:'Jarik', text:'Six-slide LinkedIn carousel for a hiring tool.', files:['ln1','ln2','ln3','ln4','ln5','ln6']},
];
const quotes = [
  ['Afroza did an amazing job! She’s a talented and solid designer, highly dedicated to her work, and always punctual with deadlines. Her professionalism and creativity truly stand out — highly recommended!','Upwork client','Beauty brand Instagram posts, 2025'],
  ['Afroza was a pleasure to work with. She demonstrated a good understanding of social media marketing and strategy, and her communication was clear, concise, and to the point. We appreciate her contributions and wish her continued success in her future projects.','Upwork client','Social media marketing, 2026'],
  ['Working with Afroza was seamless. She understood our vision immediately and delivered content that exceeded expectations every single time.','Lisa Park','Marketing Director, FreshFoods'],
  ['Afroza transformed our Instagram completely. Engagement went from near zero to thousands of genuine interactions within 3 months. Absolutely phenomenal work!','James Mitchell','CEO, StyleBrand Co.'],
  ["Best investment we made. Afroza's Meta Ads campaign gave us a 4x return on ad spend. She knows exactly what she is doing and communicates brilliantly.",'Sarah Rodriguez','Owner, Bloom Boutique'],
  ['Incredibly professional. The content strategy she built set us apart from competitors. Our brand now has a real voice and identity. Highly recommend!','David Kim','Founder, TechNova'],
];

/* ---------- Page ---------- */
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
$('phones').innerHTML = ['oil','perfume','talk'].map(k => `<button data-v="${k}" aria-label="Play with sound: ${work[k].name}"><video src="${work[k].loop}" poster="${work[k].pic}" muted loop playsinline ${still?'preload="none"':'autoplay'}></video><span class="play">${icon}${work[k].name}</span></button>`).join('');

const media = k => `<button class="media" data-v="${k}" aria-label="Play ${work[k].name}"><img src="${work[k].pic}" alt="Frame from ${work[k].name}" loading="lazy"><span class="play">${icon}Play</span></button>`;
const wide = k => `<article class="card wide-card">${media(k)}<div class="info"><h3>${work[k].name}</h3><p>${work[k].text} ${work[k].len}.</p><ul>${work[k].did.map(d => `<li>${d}</li>`).join('')}</ul></div></article>`;
const small = k => `<article class="card small">${media(k)}<div class="info"><h3>${work[k].name}</h3><p>${work[k].len}</p></div></article>`;
const tabs = [
  ['AI product ads','2 videos','ai', ['perfume','oil'].map(wide)],
  ['Edited footage','5 videos','edits', [wide('talk'), ...['r1','r2','r3','r4'].map(small)]],
  ['Posts and carousels','5 sets','posts', posts.map((p,i) => `<article class="card"><button class="media" data-p="${i}" aria-label="Open ${p.name}, ${p.files.length} slides"><img src="${W+p.files[0]}.webp" alt="${p.name}, first slide" loading="lazy"></button><div class="info"><h3>${p.name}</h3><p>${p.text}</p></div></article>`)],
];
$('tabs').innerHTML = tabs.map(([t,n,c],i) => `<button role="tab" id="tab-${c}" aria-controls="panel-${c}" aria-selected="${!i}" tabindex="${i?-1:0}">${t}<small>${n}</small></button>`).join('');
$('panels').innerHTML = tabs.map(([,,c,h],i) => `<div class="panel ${c}" role="tabpanel" id="panel-${c}" aria-labelledby="tab-${c}" ${i?'hidden':''}>${h.join('')}</div>`).join('');
const tabEls = [...$('tabs').children];
const pick = i => { tabEls.forEach((t,n) => { t.setAttribute('aria-selected', n===i); t.tabIndex = n===i?0:-1; $('panels').children[n].hidden = n!==i; }); };
tabEls.forEach((t,i) => { t.onclick = () => pick(i); t.onkeydown = e => { const d={ArrowRight:1,ArrowLeft:-1}[e.key]; if (d) { const n=(i+d+3)%3; pick(n); tabEls[n].focus(); } }; });

$('quotes').innerHTML = quotes.map(([q,n,r]) => `<figure><blockquote>“${q}”</blockquote><figcaption><b>${n}</b>${r}</figcaption></figure>`).join('');

/* ---------- Viewer: plays videos with sound, flips through slides ---------- */
let set = null, at = 0;
const slide = n => { at = (n+set.files.length)%set.files.length;
  $('stage').innerHTML = `<img src="${W+set.files[at]}.webp" alt="${set.name}, slide ${at+1}">`; $('count').textContent = `${at+1} / ${set.files.length}`; };
document.addEventListener('click', e => {
  const v = e.target.closest('[data-v]'), p = e.target.closest('[data-p]'), need = e.target.closest('[data-need]');
  if (need) $('service').value = need.dataset.need;
  if (!v && !p) return;
  $('box').classList.toggle('single', !!v); set = null;
  if (v) { const w = work[v.dataset.v]; $('stage').innerHTML = `<video src="${w.src}" poster="${w.pic}" controls playsinline aria-label="${w.name}"></video>`; }
  else { set = posts[p.dataset.p]; slide(0); }
  document.querySelectorAll('#phones video').forEach(x => x.pause());
  $('box').showModal();
  if (v) $('stage').firstChild.play().catch(() => {});
});
$('prev').onclick = () => slide(at-1); $('next').onclick = () => slide(at+1); $('close').onclick = () => $('box').close();
$('box').onclick = e => { if (e.target === $('box')) $('box').close(); };
$('box').onkeydown = e => { if (set && e.key==='ArrowRight') slide(at+1); if (set && e.key==='ArrowLeft') slide(at-1); };
$('box').onclose = () => { $('stage').innerHTML = ''; if (!still) document.querySelectorAll('#phones video').forEach(x => x.play().catch(() => {})); };

/* ---------- Contact form: keeps an unsent draft, sends with EmailJS, falls back to WhatsApp ---------- */
const form = $('form'), fields = ['name','email','service','message'];
try { const d = JSON.parse(sessionStorage.draft||'{}'); fields.forEach(f => { if (d[f] && (f!=='service' || [...$(f).options].some(o => o.value===d[f]))) $(f).value = d[f]; }); } catch {}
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
