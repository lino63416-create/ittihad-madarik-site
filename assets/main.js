const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

// header + progress bar
const hdr = $('#hdr'), prog = $('#progress');
function sc() {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  hdr.classList.toggle('solid', y > 60);
  prog.style.width = (h > 0 ? y / h * 100 : 0) + '%';
}
addEventListener('scroll', sc, { passive: true }); sc();

// mobile menu
const nav = $('#nav'), bg = $('#burger');
bg.onclick = () => { nav.style.top = hdr.getBoundingClientRect().bottom + 'px'; nav.classList.toggle('on'); bg.classList.toggle('on'); hdr.classList.add('solid'); };
$$('#nav a').forEach(a => a.onclick = () => { nav.classList.remove('on'); bg.classList.remove('on'); });

// hero slides (home only)
const sl = $$('#slides div');
if (sl.length > 1) {
  let si = 0;
  setInterval(() => { sl[si].classList.remove('on'); si = (si + 1) % sl.length; sl[si].classList.add('on'); }, 6500);
}

// logos marquee
const lg = $('#logos');
if (lg) lg.innerHTML += lg.innerHTML + lg.innerHTML;

// reveal on scroll
const io = new IntersectionObserver(e => e.forEach(x => {
  if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
}), { threshold: .1, rootMargin: '0px 0px -40px 0px' });
$$('.rv').forEach(el => io.observe(el));

// counters
const co = new IntersectionObserver(e => e.forEach(x => {
  if (!x.isIntersecting) return;
  const el = x.target, end = +el.dataset.n, sm = el.querySelector('small'), smH = sm ? sm.outerHTML : '', t0 = performance.now(), d = 2000;
  (function f(t) {
    const p = Math.min((t - t0) / d, 1);
    el.innerHTML = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString('en-US') + smH;
    if (p < 1) requestAnimationFrame(f);
  })(t0);
  co.unobserve(el);
}));
$$('[data-n]').forEach(c => co.observe(c));

// service tabs (services page)
const tabsBox = $('#tabs');
function tab(id) {
  $$('.tab').forEach(t => t.classList.toggle('on', t.dataset.p === id));
  $$('.panel').forEach(p => p.classList.toggle('on', p.id === id));
  $$('.pinfo').forEach(p => p.hidden = p.dataset.for !== id);
}
if (tabsBox) {
  $$('.tab').forEach(t => t.onclick = () => tab(t.dataset.p));
  $$('.svc[data-go]').forEach(s => s.onclick = () => { tab(s.dataset.go); tabsBox.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  const h = location.hash.slice(1);
  if (/^p[1-3]$/.test(h)) { tab(h); setTimeout(() => tabsBox.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300); }
}

// lightbox (grouped by container)
const lb = $('#lb'), li = lb.querySelector('img'); let gal = [], gi = 0;
const show = () => li.src = gal[gi].getAttribute('href');
$$('a.zoom').forEach(a => a.onclick = e => {
  e.preventDefault();
  gal = [...a.parentElement.querySelectorAll('a.zoom')]; gi = gal.indexOf(a); show(); lb.classList.add('on');
});
lb.querySelector('.x').onclick = () => lb.classList.remove('on');
lb.querySelector('.n').onclick = e => { e.stopPropagation(); gi = (gi + 1) % gal.length; show(); };
lb.querySelector('.p').onclick = e => { e.stopPropagation(); gi = (gi - 1 + gal.length) % gal.length; show(); };
lb.onclick = e => { if (e.target === lb) lb.classList.remove('on'); };
addEventListener('keydown', e => {
  if (!lb.classList.contains('on')) return;
  if (e.key === 'Escape') lb.classList.remove('on');
  if (e.key === 'ArrowLeft') lb.querySelector('.n').click();
  if (e.key === 'ArrowRight') lb.querySelector('.p').click();
});

// contact form → WhatsApp
const form = $('#form');
if (form) form.onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  window.open('https://wa.me/966552894990?text=' + encodeURIComponent(`طلب عرض سعر من الموقع\nالاسم: ${f.get('name')}\nالجوال: ${f.get('phone')}\nالجهة: ${f.get('company') || '-'}\nالخدمة: ${f.get('service')}\n${f.get('msg')}`), '_blank');
};

const mb = $('#mailBtn');
if (mb) mb.onclick = () => {
  if (!form.reportValidity()) return;
  const f = new FormData(form);
  location.href = 'mailto:info@im.com.sa?subject=' + encodeURIComponent('طلب عرض سعر') + '&body=' + encodeURIComponent(`الاسم: ${f.get('name')}\nالجوال: ${f.get('phone')}\nالجهة: ${f.get('company') || '-'}\nالخدمة: ${f.get('service')}\n${f.get('msg')}`);
};

const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();
