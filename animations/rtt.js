/* ============================================================================
   READY TO TELL: the animation layer
   ----------------------------------------------------------------------------
   Squarespace owns the words, buttons, photos and links.
   This file only adds motion to them. It never contains page wording.

   How it finds things: each Squarespace section has an "Anchor link" name.
   Name a section one of these and it gets that motion:

     walk-1, walk-2, walk-3 ...  the walk up the path to the church
     film                        the video grows as it scrolls in
     blue-line                   a blue line draws itself from photo to photo
     books                       book cover images become turning 3D books
     results                     percentages count up, with a bar under each
     doors                       text blocks that contain a link become doors
     hero                        top of an inside page: words settle in, a blue line sweeps under them
     steps                       text blocks become numbered steps on one blue line
     cards                       text blocks become cards that rise in turn
     quotes                      text blocks become quotes on paper notes
     logos                       a row of logos fades in, one after another
     rise                        everything in the section glides up gently

   In steps and cards, a text block counts if it starts with a Heading 3.
   Before adding a new kind of motion, read DESIGN.md.

   Need the same one twice on a page? Add a number: rise-1, rise-2.
   Take the name off a section and it goes back to being a normal section.
   ========================================================================== */
(() => {
'use strict';

/* ---------------------------------------------------------------- SETTINGS
   Safe to change. Everything a person would want to tune is here.          */
const SETTINGS = {
  colors: {
    navy: '#1B365D',
    cream: '#FAF7EF',
    sky: '#EDE6DA',        // the paper sky behind the church
    line: '#2F86F6',       // THE blue line
    gold: '#F7C968',
  },
  walk: {
    screensPerSection: 1.6, // how long each walk section holds. Higher = slower walk
    textColor: '#1B365D',   // '' = use the color set in Squarespace
    softenLeftSide: true,   // cream fade behind the words on computers
    wideFrames: 70,         // pictures in animations/walk/wide
    phoneFrames: 36,        // pictures in animations/walk/phone
  },
  blueLine: { width: 7, tiltPhotos: true },
  books: {
    screens: 2.4,           // how long the books hold on a computer
    spines: ['#1D4B9A', '#A8432C', '#4B4A33', '#B67A22'], // used if a cover's own color can't be read
  },
  results: { seconds: 1.4 },
  steps: { firstNumber: 1 },
  progressBar: true,        // thin blue line across the top of the window
};

/* ------------------------------------------------------------- DO NOT RUN...
   ...inside the Squarespace editor (it shows the page in a frame), so Grant
   always edits a plain, normal page. The preview page sets data-force.     */
const me = document.currentScript;
const BASE = new URL('.', (me && me.src) || location.href).href;   // pictures load from beside this file
const FORCE = !!(me && me.hasAttribute('data-force'));
if (!FORCE && window.self !== window.top) return;

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const C = SETTINGS.colors;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => t * t * (3 - 2 * t);
const vh = () => window.innerHeight;
const small = () => window.innerWidth <= 767;
const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.append(e); return e; };
const box = e => e.getBoundingClientRect();

/* Squarespace's own published names for these parts, with the older class names as backup. */
const Q = {
  image: '[data-sqsp-block="image"], [data-sqsp-block="image-classic"], .sqs-block-image',
  text: '[data-sqsp-block="text"], .sqs-block-html',
  video: '[data-sqsp-block="video"], .sqs-block-video',
  block: '.sqs-block',
};

const CSS = `
.rtt-on .content-wrapper{z-index:1}
/* walk */
.rtt-walk{z-index:1}.rtt-walk.rtt-first{z-index:0}
.rtt-walk>.section-border,.rtt-walk .section-background{background:transparent!important}
.rtt-walk .section-background>*,.rtt-walk .section-divider-display{display:none!important}
/* the words share the screen with the church, so their size is capped whatever Site Styles says */
.rtt-walk h1{font-size:clamp(38px,4.7vw,68px)!important;line-height:1.1!important}.rtt-walk h2{font-size:clamp(32px,3.7vw,52px)!important;line-height:1.12!important}
.rtt-walk.rtt-live{min-height:var(--rtt-h)!important;align-items:flex-start!important}
.rtt-walk.rtt-live>.content-wrapper{position:sticky!important;top:0;min-height:100vh;min-height:100svh;box-sizing:border-box;align-items:center}
.rtt-ink :is(h1,h2,h3,h4,p,li){color:var(--rtt-ink)!important}
.rtt-stage{position:absolute;left:0;top:0;width:100%;z-index:0;pointer-events:none}
.rtt-stage>div{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;background:${C.sky}}
.rtt-stage canvas{position:absolute;inset:0;width:100%;height:100%}
.rtt-soft::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(250,247,239,.95),rgba(250,247,239,.84) 28%,rgba(250,247,239,.34) 43%,rgba(250,247,239,0) 57%)}
.rtt-cue{position:absolute;left:50%;bottom:26px;z-index:2;width:30px;height:48px;margin-left:-15px;border:2px solid ${C.navy};border-radius:20px;background:rgba(250,247,239,.75);pointer-events:none}
.rtt-cue::after{content:"";position:absolute;left:50%;top:8px;width:6px;height:12px;margin-left:-3px;border-radius:4px;background:${C.line};animation:rtt-cue 1.7s ease-in-out infinite}
@keyframes rtt-cue{0%{transform:translateY(0);opacity:1}70%{transform:translateY(17px);opacity:0}100%{opacity:0}}
@media(max-width:767px),(max-aspect-ratio:1/1){
 .rtt-soft::after{display:none}
 .rtt-walk.rtt-live>.content-wrapper{align-items:flex-start;padding-top:max(104px,13vh)!important}}
/* film */
.rtt-film{will-change:transform;border-radius:16px;box-shadow:0 30px 80px rgba(3,10,28,.45)}
.rtt-film :is(iframe,video,img,.sqs-video-wrapper,.fluid-image-container){border-radius:16px}
/* blue line */
.rtt-line{position:absolute;inset:0;width:100%;height:100%;z-index:0;overflow:visible;pointer-events:none}
.rtt-line path{fill:none;stroke-linecap:round;stroke-width:${SETTINGS.blueLine.width}}
.rtt-line circle{fill:#fff;stroke:${C.line};stroke-width:5;filter:drop-shadow(0 0 9px #6fb1ff)}
.rtt-tilt{will-change:transform;border-radius:16px;box-shadow:0 26px 60px rgba(27,54,93,.26)}
.rtt-tilt :is(img,.fluid-image-container){border-radius:16px}
/* books */
.rtt-books.rtt-live{min-height:var(--rtt-h)!important;align-items:flex-start!important}
.rtt-books.rtt-live>.content-wrapper{position:sticky!important;top:0;min-height:100vh;min-height:100svh;box-sizing:border-box;align-items:center}
.rtt-shelf{position:relative}.rtt-shelf>.sqs-block-content{opacity:0}
.rtt-lift{position:absolute;inset:0;pointer-events:none;perspective:1500px;transition:transform .35s}
.rtt-shelf:hover .rtt-lift,.rtt-shelf:focus-within .rtt-lift{transform:translateY(-12px)}
.rtt-shelf:focus-within{outline:3px solid ${C.line};outline-offset:6px;border-radius:6px}
.rtt-book{position:absolute;left:50%;top:50%;width:var(--w);height:var(--h);margin:calc(var(--h)/-2) 0 0 calc(var(--w)/-2);transform-style:preserve-3d;will-change:transform}
.rtt-book>*{position:absolute;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.rtt-book .f,.rtt-book .b{inset:0;border-radius:2px 5px 5px 2px;overflow:hidden}
.rtt-book .f{transform:translateZ(calc(var(--d)/2));background:var(--c)}
.rtt-book .f img{width:100%;height:100%;object-fit:cover;display:block}
.rtt-book .f::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.3),rgba(255,255,255,.2) 3.5%,rgba(0,0,0,.14) 6%,transparent 10%,transparent 72%,rgba(255,255,255,.1))}
.rtt-book .b{background:var(--c);transform:rotateY(180deg) translateZ(calc(var(--d)/2))}
.rtt-book .s{left:50%;top:0;width:var(--d);height:100%;margin-left:calc(var(--d)/-2);background:linear-gradient(90deg,rgba(0,0,0,.34),rgba(255,255,255,.12),rgba(0,0,0,.2)),var(--c);transform:rotateY(-90deg) translateZ(calc(var(--w)/2))}
.rtt-book .s span{position:absolute;left:50%;top:50%;width:calc(var(--h) - 28px);margin-left:calc((var(--h) - 28px)/-2);height:20px;margin-top:-10px;transform:rotate(90deg);color:var(--t);font:600 calc(var(--d)*.42)/20px var(--heading-font-font-family,Georgia),serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center}
.rtt-book .p{left:50%;top:3px;width:calc(var(--d) - 4px);height:calc(100% - 6px);margin-left:calc(var(--d)/-2 + 2px);background:repeating-linear-gradient(90deg,#fffaf0,#fffaf0 2px,#ddd2bb 3px);transform:rotateY(90deg) translateZ(calc(var(--w)/2 - 3px))}
.rtt-book .u{left:3px;top:50%;width:calc(100% - 6px);height:calc(var(--d) - 4px);margin-top:calc(var(--d)/-2 + 2px);background:repeating-linear-gradient(0deg,#fffaf0,#fffaf0 2px,#ddd2bb 3px);transform:rotateX(90deg) translateZ(calc(var(--h)/2 - 2px))}
/* results */
.rtt-bar{display:block;height:18px;margin-top:10px;border-radius:99px;background:rgba(27,54,93,.13);overflow:hidden}
.rtt-bar i{display:block;height:100%;width:0;border-radius:99px;background:${C.navy}}
.rtt-bar.rtt-last i{background:${C.line};box-shadow:0 0 16px rgba(47,134,246,.6)}
/* doors */
.rtt-frame{perspective:1200px}
.rtt-door{position:relative;height:100%;min-height:236px;box-sizing:border-box;padding:58px 22px 26px!important;border-radius:130px 130px 14px 14px;text-align:center;background:linear-gradient(180deg,#FFF2CF,${C.gold});transform-origin:0 50%;transition:box-shadow .3s,filter .3s}
.rtt-door :is(h1,h2,h3,h4,p,a){color:${C.navy}!important;text-align:center!important}
.rtt-door a{text-decoration:none!important;background:none!important}
.rtt-door a.rtt-whole::after{content:"";position:absolute;inset:0;border-radius:inherit}
.rtt-door:hover,.rtt-door:focus-within{box-shadow:0 22px 60px rgba(247,201,104,.5);filter:brightness(1.04)}
.rtt-door:focus-within{outline:3px solid ${C.line};outline-offset:4px}
/* hero */
.rtt-sweep{position:absolute;left:0;bottom:-1px;width:100%;height:clamp(46px,7vw,110px);z-index:0;pointer-events:none;clip-path:inset(-40px 100% -40px 0);transition:clip-path 1.6s cubic-bezier(.3,.1,.2,1) .25s}
.rtt-sweep path{fill:none;stroke:${C.line};stroke-width:6;stroke-linecap:round;vector-effect:non-scaling-stroke;filter:drop-shadow(0 0 7px rgba(111,177,255,.7))}
.rtt-sweep.rtt-go{clip-path:inset(-40px 0 -40px 0)}
.rtt-settle{opacity:0;transform:translateY(26px);transition:opacity .7s,transform .8s cubic-bezier(.2,.7,.2,1)}
.rtt-settle.rtt-go{opacity:1;transform:none}
/* steps */
.rtt-step{position:relative;padding:66px 16px 0 0!important}
.rtt-column .rtt-step{padding:4px 0 0 68px!important}
.rtt-num{position:absolute;left:0;top:0;width:48px;height:48px;box-sizing:border-box;border-radius:50%;border:3px solid ${C.line};background:#fff;color:${C.navy};font:700 20px/42px var(--heading-font-font-family,Georgia),serif;text-align:center;transition:background .35s,color .35s,box-shadow .35s}
.rtt-num.rtt-on2{background:${C.navy};border-color:${C.navy};color:#fff;box-shadow:0 0 0 6px rgba(47,134,246,.2)}
/* cards */
.rtt-card{position:relative;height:100%;box-sizing:border-box;padding:28px 26px 30px!important;border-radius:16px;background:#fff;box-shadow:0 14px 40px rgba(21,36,68,.13);transition:box-shadow .3s}
.rtt-card :is(h1,h2,h3,h4){color:${C.navy}!important}.rtt-card :is(p,li){color:#1B2A42!important}.rtt-card a{color:${C.navy}!important}
.rtt-card a.rtt-whole::after{content:"";position:absolute;inset:0;border-radius:inherit}
.rtt-card.rtt-link:hover,.rtt-card.rtt-link:focus-within{box-shadow:0 22px 56px rgba(21,36,68,.24)}
.rtt-card.rtt-link:focus-within{outline:3px solid ${C.line};outline-offset:4px}
/* quotes */
.rtt-note{position:relative;height:100%;box-sizing:border-box;padding:52px 26px 26px!important;border-radius:4px 4px 22px 4px;background:#FFFDF6;box-shadow:0 16px 40px rgba(21,36,68,.16)}
.rtt-note::before{content:"";position:absolute;left:26px;top:28px;width:52px;height:6px;border-radius:9px;background:${C.line}}
.rtt-note :is(p,h1,h2,h3,h4,blockquote){color:#1B2A42!important}
@media(min-width:768px){.rtt-card,.rtt-note,.rtt-door{margin-inline:6px}}
/* progress */
.rtt-progress{position:fixed;left:0;top:0;width:100%;height:3px;z-index:9999;pointer-events:none;background:${C.line};box-shadow:0 0 12px #6fb1ff;transform:scaleX(0);transform-origin:0 0}
`;

const onScroll = [];   // each effect adds one function, run at most once per screen refresh
const onSize = [];
let queued = 0;
const run = () => { queued = 0; for (const f of onScroll) f(); };
const ask = () => { if (!queued) queued = requestAnimationFrame(run); };

/* A long section whose content stays put while the visitor scrolls through it.
   If the content is taller than the window it is left alone, so nothing is ever cut off. */
function hold(section, screens, cls) {
  const inner = section.querySelector(':scope > .content-wrapper');
  if (!inner) return () => false;
  section.style.setProperty('--rtt-h', screens * 100 + 'vh');
  let live = false;
  const check = () => {
    section.classList.remove('rtt-live');
    const content = inner.firstElementChild || inner;
    const pad = parseFloat(getComputedStyle(inner).paddingTop) + parseFloat(getComputedStyle(inner).paddingBottom);
    live = !calm && content.offsetHeight + Math.min(pad, 120) <= vh() * 1.02;
    section.classList.toggle('rtt-live', live);
  };
  section.classList.add(cls); check(); onSize.push(check);
  return () => live;
}
/* 0 when the section reaches the top of the window, 1 when its end reaches the bottom */
const through = (top, height) => clamp(-top / Math.max(1, height - vh()));

/* ================================================================== WALK */
function walk(sections) {
  const first = sections[0], last = sections[sections.length - 1], W = SETTINGS.walk;
  sections.forEach((s, i) => {
    hold(s, W.screensPerSection, 'rtt-walk');
    if (i === 0) s.classList.add('rtt-first');
    if (W.textColor) { s.classList.add('rtt-ink'); s.style.setProperty('--rtt-ink', W.textColor); }
  });
  const stage = el('div', 'rtt-stage'), win = el('div', W.softenLeftSide ? 'rtt-soft' : '', stage);
  const canvas = el('canvas', '', win), ctx = canvas.getContext('2d');
  stage.setAttribute('aria-hidden', 'true');
  first.prepend(stage);
  const cue = calm ? null : el('div', 'rtt-cue', win);

  const tall = () => window.innerWidth <= 767 || window.innerWidth < window.innerHeight;
  let set = null, pics = [], count = 0, at = -1, want = 0, w = 0, h = 0, raf = 0;

  function load() {
    const next = tall() ? 'phone' : 'wide';
    if (next === set) return;
    set = next; count = next === 'phone' ? W.phoneFrames : W.wideFrames; pics = []; at = -1;
    const mine = set, get = i => new Promise(done => {
      const im = new Image();
      im.onload = () => { if (mine === set) { pics[i] = im; if (Math.abs(i - want) < 9 || i === 0) paint(); } done(); };
      im.onerror = done;
      im.src = `${BASE}walk/${mine}/${String(i + 1).padStart(2, '0')}.webp`;
    });
    if (calm) { get(0); return; }
    (async () => {           // a few pictures from the whole walk first, then fill the gaps
      const seen = new Set();
      for (const step of [count, 16, 8, 4, 2, 1]) {
        const batch = [];
        for (let i = 0; i < count; i += step) if (!seen.has(i)) { seen.add(i); batch.push(i); }
        for (let k = 0; k < batch.length; k += 6) { if (mine !== set) return; await Promise.all(batch.slice(k, k + 6).map(get)); }
      }
    })();
  }
  const near = i => { for (let d = 0; d < count; d++) { if (pics[i - d]) return pics[i - d]; if (pics[i + d]) return pics[i + d]; } };
  function put(im, alpha) {
    ctx.globalAlpha = alpha;
    const iw = im.naturalWidth, ih = im.naturalHeight;
    if (set === 'phone') {
      const H = h * .66, s = Math.max(w / iw, H / ih);
      ctx.drawImage(im, (w - iw * s) / 2, h - ih * s, iw * s, ih * s);
    } else {
      const s = Math.max(w * 1.17 / iw, h / ih);
      ctx.drawImage(im, Math.min(0, (w * 1.17 - iw * s) / 2), (h - ih * s) * .55, iw * s, ih * s);
    }
    ctx.globalAlpha = 1;
  }
  function paint() {
    if (!w || !count) return;
    const v = clamp(at < 0 ? want : at, 0, count - 1), i = Math.floor(v), f = v - i, a = near(i);
    if (!a) return;
    if (set === 'phone') { ctx.fillStyle = C.sky; ctx.fillRect(0, 0, w, h); }
    put(a, 1);
    if (f > .02 && pics[i + 1]) put(pics[i + 1], f);
    if (set === 'phone') {     // melt the top of the picture into the paper sky
      const s = Math.max(w / 640, h * .66 / 720), y = Math.max(0, h - 720 * s), g = ctx.createLinearGradient(0, y - 1, 0, y + h * .16);
      g.addColorStop(0, 'rgba(237,230,218,1)'); g.addColorStop(1, 'rgba(237,230,218,0)');
      ctx.fillStyle = g; ctx.fillRect(0, y - 1, w, h * .16 + 1);
    }
  }
  function glide() {           // eases toward the scroll position, always coming to rest on a whole picture
    raf = 0;
    if (at < 0) at = want;
    const gap = want - at;
    at = Math.abs(gap) < .04 ? want : at + gap * .22;
    paint();
    if (at !== want) raf = requestAnimationFrame(glide);
  }
  function tick() {
    const top = box(first).top, height = box(last).bottom - top;
    if (top > vh() || top + height < 0) return;
    const p = calm ? 0 : through(top, height);
    want = Math.round(clamp(p / .94) * (count - 1));
    if (!raf && at !== want) raf = requestAnimationFrame(glide);
    if (cue) cue.style.opacity = clamp(1 - p * 14);
    if (!calm) sections.forEach((s, i) => {
      const r = box(s), inner = s.querySelector(':scope > .content-wrapper');
      if (!inner || !s.classList.contains('rtt-live')) { if (inner) inner.style.opacity = ''; return; }
      const enter = i === 0 ? 1 : clamp((vh() * .34 - r.top) / (vh() * .3));
      const leave = i === sections.length - 1 ? 1 : clamp((r.bottom - vh() * .72) / (vh() * .26));
      const o = ease(Math.min(enter, leave));
      inner.style.opacity = o; inner.style.pointerEvents = o < .1 ? 'none' : '';
    });
  }
  function size() {
    stage.style.height = box(last).bottom - box(first).top + 'px';
    const r = box(win), d = Math.min(devicePixelRatio || 1, 2);
    w = canvas.width = Math.round(r.width * d); h = canvas.height = Math.round(r.height * d);
    load(); paint();
  }
  onSize.push(size); onScroll.push(tick);
  new ResizeObserver(() => { stage.style.height = box(last).bottom - box(first).top + 'px'; }).observe(last);
}

/* ================================================================== FILM */
function film(section) {
  const target = section.querySelector(Q.video) || section.querySelector(Q.image);
  if (!target) return;
  target.classList.add('rtt-film');
  if (calm) return;
  onScroll.push(() => {
    const r = box(section), t = ease(clamp((vh() - r.top) / (vh() * .8)));
    target.style.transform = t >= 1 ? '' : `perspective(1400px) translateY(${(1 - t) * 60}px) rotateX(${(1 - t) * 14}deg) scale(${.84 + t * .16})`;
  });
}

/* ============================================================= BLUE LINE */
function blueLine(section) {
  const photos = [...section.querySelectorAll(Q.image)];
  if (!photos.length) return;
  const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'rtt-line'); svg.setAttribute('aria-hidden', 'true');
  const mk = (t, s) => { const n = document.createElementNS(NS, t); if (s) n.setAttribute('stroke', s); svg.append(n); return n; };
  const guide = mk('path', 'rgba(47,134,246,.17)'), line = mk('path', C.line), tip = mk('circle');
  const inner = section.querySelector(':scope > .content-wrapper');
  section.insertBefore(svg, inner);
  let len = 1, order = [];
  function lay() {
    photos.forEach(p => { p.style.transform = ''; });
    const R = box(section), m = small();
    order = photos.map(p => { const r = box(p); return { p, x: r.left - R.left + r.width / 2, y: r.top - R.top + r.height / 2 }; }).sort((a, b) => a.y - b.y);
    let d;
    if (m) { const top = box(photos[0]).top - R.top; tip.setAttribute('r', 6); d = `M12 ${Math.max(0, top - 30)}V${R.height}`; }
    else {
      tip.setAttribute('r', 9);
      let x = R.width / 2, y = Math.max(0, order[0].y - box(order[0].p).height / 2 - 90);
      d = `M${x} ${y}`;
      for (const q of [...order, { x: R.width / 2, y: R.height }]) { const k = (q.y - y) / 2; d += `C${x} ${y + k} ${q.x} ${q.y - k} ${q.x} ${q.y}`; x = q.x; y = q.y; }
    }
    guide.setAttribute('d', d); line.setAttribute('d', d);
    len = line.getTotalLength(); line.style.strokeDasharray = len;
  }
  function tick() {
    const r = box(section);
    if (r.top > vh() || r.bottom < 0) return;
    /* find how far along the line reaches two thirds down the window */
    const goal = vh() * .66 - r.top;
    let a = 0, b = len;
    if (calm) a = len; else for (let i = 0; i < 14; i++) { const mid = (a + b) / 2; if (line.getPointAtLength(mid).y < goal) a = mid; else b = mid; }
    line.style.strokeDashoffset = len - a;
    const pt = line.getPointAtLength(a);
    tip.setAttribute('cx', pt.x); tip.setAttribute('cy', pt.y);
    tip.style.opacity = calm || a < 4 || a > len - 4 ? 0 : 1;
    if (!calm && SETTINGS.blueLine.tiltPhotos) for (const q of order) {
      const t = clamp((r.top + q.y - vh() / 2) / vh(), -1, 1), side = q.x > r.width / 2 ? -1 : 1, k = small() ? .45 : 1;
      q.p.style.transform = `perspective(1100px) rotateY(${t * 20 * side * k}deg) rotateX(${t * -9 * k}deg)`;
    }
  }
  photos.forEach(p => p.classList.add('rtt-tilt'));
  onSize.push(lay); onScroll.push(tick);
  new ResizeObserver(() => { lay(); ask(); }).observe(section);
}

/* ================================================================= BOOKS */
function books(section) {
  const blocks = [...section.querySelectorAll(Q.image)];
  if (!blocks.length || calm) return;       // calm visitors simply see the covers
  const isHeld = hold(section, SETTINGS.books.screens, 'rtt-books');
  const list = blocks.map((block, i) => {
    const img = block.querySelector('img');
    if (!img) return null;
    const src = img.dataset.src || img.currentSrc || img.src;
    const url = /squarespace-cdn\.com/.test(src) ? src.split('?')[0] + '?format=750w' : src;
    const lift = el('div', 'rtt-lift'), b = el('div', 'rtt-book', lift);
    lift.setAttribute('aria-hidden', 'true');
    el('div', 'b', b); const spine = el('div', 's', b); el('div', 'p', b); el('div', 'u', b); const front = el('div', 'f', b);
    el('span', '', spine).textContent = (img.alt || '').replace(/\s*\b(book|front)?\s*cover\b\s*/ig, ' ').trim();
    const cover = el('img', '', front); cover.alt = '';
    const color = (c, light) => { b.style.setProperty('--c', c); b.style.setProperty('--t', light ? '#1b2a42' : '#fff'); };
    color(SETTINGS.books.spines[i % SETTINGS.books.spines.length], false);
    const item = { block, b, ratio: .66, x: 0, w: 0 };
    cover.onload = () => {
      item.ratio = cover.naturalWidth / cover.naturalHeight; measure(); ask();
      try {                                   // match the spine to the cover's left edge
        const c = document.createElement('canvas'); c.width = 1; c.height = 1;
        const x = c.getContext('2d'); x.drawImage(cover, 0, 0, cover.naturalWidth * .06, cover.naturalHeight, 0, 0, 1, 1);
        const [r, g, bl] = x.getImageData(0, 0, 1, 1).data; color(`rgb(${r},${g},${bl})`, r * .3 + g * .59 + bl * .11 > 150);
      } catch (e) { /* keep the color from SETTINGS */ }
      block.classList.add('rtt-shelf');       // only now hide the flat picture, once the book is ready
      block.append(lift);
    };
    cover.onerror = () => { if (cover.crossOrigin) { cover.removeAttribute('crossorigin'); cover.src = url; } };
    cover.crossOrigin = 'anonymous'; cover.src = url;
    return item;
  }).filter(Boolean);
  function measure() {
    const R = box(section);
    for (const k of list) {
      const r = box(k.block), h = Math.min(r.height || 300, (r.width * .92) / k.ratio), w = h * k.ratio;
      k.w = w; k.x = r.left - R.left + r.width / 2; k.y = Math.round((r.top + r.height / 2) / 60);
      k.b.style.setProperty('--w', w + 'px'); k.b.style.setProperty('--h', h + 'px'); k.b.style.setProperty('--d', Math.max(18, w * .15) + 'px');
    }
    /* place in its own row, so two rows on a phone each start as a neat stack */
    for (const k of list) { const row = list.filter(o => o.y === k.y); k.c = row.indexOf(k) - (row.length - 1) / 2; k.mid = row.reduce((t, o) => t + o.x, 0) / row.length; }
  }
  function tick() {
    const R = box(section);
    if (R.top > vh() || R.bottom < 0) return;
    const held = isHeld(), p = held ? through(R.top, R.height) : 0, n = list.length;
    list.forEach((k, i) => {
      const c = k.c || 0;
      const e = held ? ease(clamp((p - .05 - i * .4 / n) / .4)) : (() => { const r = box(k.block); return ease(clamp((vh() * .96 - r.top - r.height * .2) / (vh() * .5))); })();
      const gather = held ? (k.mid + c * (k.w * .22 + 8) - k.x) * (1 - e) : 0;   // start side by side, spines out
      const z = Math.sin(e * Math.PI) * 120;
      const ry = 78 * (1 - e) + clamp(-c * 6 - 9, -20, 6) * e + (held ? Math.sin(p * 5 + i) * 3 * e : 0);
      k.b.style.transform = `translate3d(${gather}px,0,${z}px) rotateX(${4 * e - 6 * (1 - e)}deg) rotateY(${ry}deg)`;
      k.b.style.zIndex = Math.round(e * 10);
    });
  }
  onSize.push(measure); onScroll.push(tick);
}

/* =============================================================== RESULTS */
function results(section) {
  const found = [];
  for (const e of section.querySelectorAll('h1,h2,h3,h4,p')) {
    const m = e.textContent.trim().match(/^(\d{1,3})\s*%$/);
    if (m) found.push({ e, n: Math.min(100, +m[1]) });
  }
  found.forEach((f, i) => {
    const bar = document.createElement('span'); bar.className = 'rtt-bar' + (i === found.length - 1 ? ' rtt-last' : ''); bar.setAttribute('aria-hidden', 'true');
    f.fill = el('i', '', bar); f.e.after(bar);
    const words = document.createTreeWalker(f.e, NodeFilter.SHOW_TEXT);
    while (words.nextNode()) if (/\d/.test(words.currentNode.data)) { f.node = words.currentNode; break; }
    f.keep = f.node.data;
    if (calm) { f.fill.style.width = f.n + '%'; return; }
    f.e.setAttribute('aria-label', f.e.textContent.trim());
    f.node.data = f.keep.replace(/\d+/, '0');
    const seen = new IntersectionObserver(([x]) => {
      if (!x.isIntersecting) return;
      seen.disconnect();
      const t0 = performance.now() + i * 180, go = now => {
        const t = clamp((now - t0) / (SETTINGS.results.seconds * 1000)), v = 1 - Math.pow(1 - t, 3);
        f.node.data = f.keep.replace(/\d+/, Math.round(f.n * v)); f.fill.style.width = f.n * v + '%';
        if (t < 1) requestAnimationFrame(go); else f.node.data = f.keep;
      };
      requestAnimationFrame(go);
    }, { threshold: .6 });
    seen.observe(bar);
  });
}

/* ================================================================= DOORS */
function doors(section) {
  const cards = [...section.querySelectorAll(Q.text)].filter(b => b.querySelector('a[href]'));
  cards.forEach((block, i) => {
    const card = block.querySelector('.sqs-block-content') || block, links = card.querySelectorAll('a[href]');
    block.classList.add('rtt-frame'); card.classList.add('rtt-door');
    if (links.length === 1) links[0].classList.add('rtt-whole');
    if (calm) return;
    onScroll.push(() => {
      const r = box(block), t = ease(clamp((vh() * .94 - r.top - i * 26) / (vh() * .42)));
      card.style.transform = t >= 1 ? '' : `rotateY(${(1 - t) * -74}deg)`;
      card.style.opacity = clamp(t * 3);
    });
  });
}

/* ================================================================== RISE */
function rise(section) {
  if (calm) return;
  [...section.querySelectorAll(Q.block)].forEach((b, i) => onScroll.push(() => {
    const top = box(b.parentElement).top, t = ease(clamp((vh() - top - (i % 3) * 30) / (vh() * .32)));
    b.style.opacity = t; b.style.transform = t >= 1 ? '' : `translateY(${(1 - t) * 46}px)`;
  }));
}

/* Text blocks that start with a Heading 3. The section's own title and intro are left alone. */
const titled = section => [...section.querySelectorAll(Q.text)].filter(b => {
  const first = b.querySelector('h1,h2,h3,h4,p');
  return first && first.tagName === 'H3';
});
const face = block => block.querySelector('.sqs-block-content') || block;
/* Rises into place once, one after another. `turn` adds a small tilt that straightens out. */
function arrive(block, i, turn = 0) {
  if (calm) return;
  const f = face(block);
  onScroll.push(() => {
    const t = ease(clamp((vh() * .97 - box(block).top - (i % 4) * 28) / (vh() * .34)));
    f.style.opacity = clamp(t * 1.6);
    f.style.transform = t >= 1 && !turn ? '' : `translateY(${(1 - t) * 44}px) rotate(${turn * (1 + (1 - t) * 4)}deg)`;
  });
}

/* ================================================================== HERO */
function hero(section) {
  const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), path = document.createElementNS(NS, 'path');
  svg.setAttribute('class', 'rtt-sweep'); svg.setAttribute('viewBox', '0 0 100 10'); svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('aria-hidden', 'true');
  path.setAttribute('d', 'M-2 1.5C22 10.5 60 9.6 102 5.2');
  svg.append(path); section.insertBefore(svg, section.querySelector(':scope > .content-wrapper'));
  const blocks = calm ? [] : [...section.querySelectorAll(Q.block)];
  blocks.forEach((b, i) => { b.classList.add('rtt-settle'); b.style.transitionDelay = i * 110 + 'ms'; });
  requestAnimationFrame(() => requestAnimationFrame(() => { svg.classList.add('rtt-go'); blocks.forEach(b => b.classList.add('rtt-go')); }));
}

/* ================================================================= STEPS */
function steps(section) {
  const blocks = titled(section);
  if (!blocks.length) return;
  const nums = blocks.map((b, i) => {
    const f = face(b); f.classList.add('rtt-step');
    const n = el('span', 'rtt-num'); n.textContent = SETTINGS.steps.firstNumber + i; n.setAttribute('aria-hidden', 'true'); f.prepend(n);
    return n;
  });
  const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'rtt-line'); svg.setAttribute('aria-hidden', 'true');
  const [guide, line] = ['rgba(47,134,246,.2)', C.line].map(c => { const p = document.createElementNS(NS, 'path'); p.setAttribute('stroke', c); svg.append(p); return p; });
  section.insertBefore(svg, section.querySelector(':scope > .content-wrapper'));
  let len = 1, at = [], first = 0, last = 1;
  function lay() {
    /* stacked in one column (phones): words sit beside the line, never on top of it */
    const xs = blocks.map(b => box(b).left);
    section.classList.toggle('rtt-column', blocks.length > 1 && Math.max(...xs) - Math.min(...xs) < 8);
    const R = box(section), pts = nums.map(n => { const r = box(n); return [r.left - R.left + r.width / 2, r.top - R.top + r.height / 2]; });
    let d = `M${pts[0]}`; at = [0];
    for (let i = 1; i < pts.length; i++) {
      const [x, y] = pts[i - 1], [X, Y] = pts[i];
      /* same row or same column: straight. New row: down the gap between the rows, then across. */
      if (Math.abs(Y - y) < 30 || Math.abs(X - x) < 30) d += `L${X} ${Y}`;
      else { const g = Y - 44; d += `C${x + 70} ${y + 40} ${x} ${g} ${(x + X) / 2} ${g}S${X} ${g - 6} ${X} ${Y}`; }
      line.setAttribute('d', d); at.push(line.getTotalLength());
    }
    guide.setAttribute('d', d); line.setAttribute('d', d);
    len = Math.max(1, line.getTotalLength()); line.style.strokeDasharray = len;
    first = pts[0][1]; last = pts[pts.length - 1][1];
  }
  function tick() {
    const r = box(section);
    if (r.top > vh() || r.bottom < 0) return;
    /* all on one row: draw across while the row climbs the window. Otherwise follow the scroll down. */
    const flat = last - first < 60, y = vh() * .74 - r.top - first;
    const p = calm ? 1 : clamp(flat ? y / (vh() * .34) : y / (last - first));
    line.style.strokeDashoffset = len * (1 - p);
    nums.forEach((n, i) => n.classList.toggle('rtt-on2', y > 0 && len * p >= at[i] - 2 || calm));
  }
  onSize.push(lay); onScroll.push(tick);
  new ResizeObserver(() => { lay(); ask(); }).observe(section);
}

/* ================================================================= CARDS */
function cards(section) {
  titled(section).forEach((b, i) => {
    const f = face(b), links = f.querySelectorAll('a[href]');
    f.classList.add('rtt-card');
    if (links.length === 1) { links[0].classList.add('rtt-whole'); f.classList.add('rtt-link'); }
    arrive(b, i);
  });
}

/* ================================================================ QUOTES */
function quotes(section) {
  [...section.querySelectorAll(Q.text)].filter(b => !b.querySelector('h1,h2,h3')).forEach((b, i) => {
    const f = face(b); f.classList.add('rtt-note');
    const turn = [-.8, .6, -.4, .9][i % 4];
    if (calm) f.style.transform = `rotate(${turn}deg)`; else arrive(b, i, turn);
  });
}

/* ================================================================= LOGOS */
function logos(section) { [...section.querySelectorAll(Q.image)].forEach((b, i) => arrive(b, i)); }

/* ================================================================= START */
function start() {
  const groups = { walk: [], film: [], 'blue-line': [], books: [], results: [], doors: [],
    hero: [], steps: [], cards: [], quotes: [], logos: [], rise: [] };
  for (const s of document.querySelectorAll('section[id]')) {
    const m = s.id.match(/^(walk|film|blue-line|books|results|doors|hero|steps|cards|quotes|logos|rise)(?:-\d+)?$/);
    if (m) groups[m[1]].push(s);
  }
  if (!Object.values(groups).some(g => g.length)) return;    // nothing named on this page: do nothing at all
  document.documentElement.classList.add('rtt-on');
  el('style', '', document.head).textContent = CSS;

  /* Each effect stands alone. If one ever fails, the page and the others carry on. */
  const safely = (name, f) => { try { f(); } catch (e) { console.warn('[Ready to Tell] ' + name + ' was skipped:', e); } };
  if (groups.walk.length) safely('walk', () => walk(groups.walk));
  for (const [name, f] of [['film', film], ['blue-line', blueLine], ['books', books], ['results', results], ['doors', doors],
    ['hero', hero], ['steps', steps], ['cards', cards], ['quotes', quotes], ['logos', logos], ['rise', rise]])
    for (const s of groups[name]) safely(name, () => f(s));

  if (SETTINGS.progressBar && !calm) {
    const bar = el('div', 'rtt-progress', document.body);
    onScroll.push(() => { bar.style.transform = `scaleX(${clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - vh()))})`; });
  }
  let lastW = 0;
  const size = () => { lastW = innerWidth; for (const f of onSize) f(); run(); };
  addEventListener('scroll', ask, { passive: true });
  /* phones fire "resize" whenever the address bar hides; only react to real changes */
  addEventListener('resize', () => { if (innerWidth !== lastW || innerWidth > 1024) size(); });
  addEventListener('load', size);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(size);
  size();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
