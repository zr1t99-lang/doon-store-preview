// DOON store (v3, 2026-12-04): "no frames". Pure white page, no cards and no boxes. Every product is a
// transparent cut-out that floats on the page in front of a giant faded word, so it looks like it is
// coming out of the screen (the owner liked that on the white Santa video). One accent colour, one font.
// Real products come from the Shopify snapshot via ../rail/shopify.js; checkout is Shopify's cart link.
// Previous look (6 colour themes, cards) is kept in _backup-2026-12-04/.
(async function () {
  const $ = (s, r = document) => r.querySelector(s);
  const view = $('#view');
  const { source, products: all } = await window.loadDoonProducts();
  document.documentElement.dataset.source = source;

  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const money = (v) => (Math.round(v * 100) / 100).toString().replace(/\.0+$/, '') + ' د.إ';
  const im = (src, w) => src ? (/^media\//.test(src) ? src : src + (src.includes('?') ? '&' : '?') + 'width=' + w) : '../icon.svg';
  const off = (p) => (p.was > p.price ? Math.round((1 - p.price / p.was) * 100) : 0);
  const icon = (d, cls = 'ico') => `<svg class="${cls}" viewBox="0 0 24 24">${d}</svg>`;
  const I = {
    back: '<path d="M9 5l7 7-7 7"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
    bag: '<path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>'
  };

  // photos: media/v3/<shopifyId>.webp = the product cut out with a transparent background
  // (scripts/product-photo-white.py; product pixels untouched). ANIM = moving cut-outs from the owner's own videos.
  const CUT = new Set('15204422615411,15204422713715,15204423401843,15205553013107,15253674525043,15273409184115,15283307774323,15322165412211,15322166231411,15322168033651,15327666504051,15334724895091,15335575683443,15352116838771,15430852346227,15434399580531,15468703908211,15469755203955,15469800980851,15471669510515,15479799677299,15485607281011,15489469153651,15498342203763,15500967870835,15500971114867,15501005029747,15501022134643,15501031178611,15501715276147,15514975142259,15515199865203,15522181185907,15537155866995,15556513235315,15573257650547,15584607633779,15584782385523'.split(','));
  // Real H.264 video on pure white (plays at true speed on phones; the old animated WebP lagged). CSS multiply makes the white vanish.
  const ANIM = {
    sp15283307774323: 'media/santa-hero.mp4',   // سانتا يهز: his real dance on white
    sp15204423401843: 'media/pants-kitty.mp4',   // سروال هيلو كيتي: ad clip, backdrop lifted to white (no pockets)
    sp15253674525043: 'media/pants-batman.mp4',  // بنطلون باتمان: same treatment (no pockets)
    sp15498342203763: 'media/pants-spider.mp4',  // بنطلون سبايدرمان: same treatment (no pockets)
    sp15352116838771: 'media/pants-blackcat.mp4', // بنطلون بلاك كات: same treatment (no pockets)
    sp15204424515955: 'media/pants-kittyblack.mp4', // سروال هيلو كيتي (اسود): same treatment (no pockets)
    sp15573257650547: 'media/bikini-kitty.mp4',  // بيكيني هيلو كيتي (rotating mannequin, video-matte-white.py)
    sp15584782385523: 'media/bikini-batman.mp4', // باتمان بيكيني (rotating mannequin, video-matte-white.py)
    sp15469755203955: 'media/tee-batman.mp4',    // تيشيرت باتمان (man + girl, feather-face)
    sp15469800980851: 'media/tee-spider.mp4',    // تيشيرت سبايدرمان (girl2 + man2, feather-face)
    sp15471669510515: 'media/crop-spider.mp4',   // كروب توب سبايدرمان (push-in, video-matte-white.py)
    sp15514975142259: 'media/pj-buttercup.mp4',  // بجامة بتر كب (push-in, video-matte-white.py)
    sp15556513235315: 'media/pj-bubbles.mp4',    // بجامة ببلز (push-in, video-matte-white.py)
    sp15204422713715: 'media/pj-pikmi-black.mp4', // بجامة البكمي (اسود) (push-in, video-matte-white.py)
  sp15204422615411: 'media/pj-pikmi.mp4',       // بجامة البكمي (وردي) (push-in, video-matte-white.py)
    sp15479799677299: 'media/tee-kitty.mp4',     // تيشيرت هيلوكيتي: same treatment (white shirt: whitened with WB_LUM=.6)
    sp15522181185907: 'media/mask-spider-black.mp4', // ماسك سبايدرمان الاسود: real photo wide->close (Gemini refused, still-pushin.py)
    sp15430852346227: 'media/mask-miles.mp4',    // ماسك مايلز مورالز: real photo wide->close (still-pushin.py)
    sp15501005029747: 'media/mask-batman.mp4',   // ماسك باتمان: real photo wide->close (still-pushin.py)
    sp15515199865203: 'media/clip-kitty.mp4',    // مشبك هيلو كيتي: real photo wide->close (still-pushin.py)
    sp15205553013107: 'media/socks-magnet.mp4',  // جوارب مغناطيسية: real photo wide->close (still-pushin.py)
    sp15501022134643: 'media/socks-ostrich.mp4', // جوارب النعامة: real photo wide->close (Gemini refused, still-pushin.py)
    sp15537155866995: 'media/crocs-kitty.mp4',   // كروكس هيلو كيتي: real photo wide->close (Gemini refused, still-pushin.py)
    sp15501031178611: 'media/doll-stitch.mp4',   // دمية ستيتش: real photo wide->close (licensed character, still-pushin.py)
    sp15485607281011: 'media/set-melody.mp4',    // عرض ماي ميلودي: real photo, top then shorts (still-pushin.py)
    sp15489469153651: 'media/sound-buttons.mp4', // ازرار الصوت: real photo wide->close (still-pushin.py)
    sp15273409184115: 'media/bubble-cig.mp4',    // زقاير فقاعات: real photo wide->close (brand pack, still-pushin.py)
    sp15434399580531: 'media/carlight-kitty.mp4', // اضاءة ترحيبية للسيارة: real photos (projection + device), still-pushin.py
    sp15327666504051: 'media/bear-giant.mp4',    // الدبدوب العملاق: Gemini camera move from shop photo, matte-white, cut at 6.5s (pink fringe after)
    sp15322166231411: 'media/croc-grey.mp4',     // دبدوب التمساح الرصاصي: Gemini camera move from shop photo, matte-white, cut at 7.3s (before dissolve)
    sp15322165412211: 'media/croc-green.mp4',    // دبدوب التمساح الاخضر: Gemini camera move from shop photo, matte-white, cut at 6.2s (matte dropped 2 crocs after)
    sp15500967870835: 'media/squishy-butter.mp4', // سكوشي الزبدة: Gemini hand squeeze from shop photo, matte-white, cropped closer
    sp15334724895091: 'media/suit-abukasha.mp4',  // بدلة ابو كشه: Gemini from checked ChatGPT ref, matte-white, cut at 8.3s
    sp15335575683443: 'media/gun-water.mp4',       // مسدس ماي: Gemini from shop photo, LED muzzle glow per real usage videos, matte-white
    sp15322168033651: 'media/card-birthday.mp4',   // كرت عيد ميلاد: Gemini from shop photo, lights switch on
    sp15584607633779: 'media/bubble-medwakh.mp4',  // مدواخ الفقاعات: Gemini from shop photo, bubbles from the bowl
    sp15500971114867: 'media/mask-led.mp4',        // ماسك يضوي: real photo, wires blink in the 3 real modes (scripts/led-blink-clip.py)
    sp15468703908211: 'media/carlight-matcha.mp4', // إضاءة ماتشا: Gemini from shop photo, projection on the ground
    sp15501715276147: 'media/shooter-spider.mp4',  // رشاش ماي سبايدرمان: Gemini cord-pull motion, then the real shop photo of the spray
  };
  all.forEach((p) => {
    const sid = String(p.id).replace(/^sp/, '');
    p.shots = (p.imgs || []).slice(1);            // extra real photos from Shopify
    p.cut = CUT.has(sid) ? 'media/v3/' + sid + '.webp' : '';
    p.pic = p.cut || p.img;
    p.ssec = p.sec === 'pants' || (p.sec === 'tops' && /بجام|بيجام|pajama/i.test(p.name + ' ' + p.desc)) ? 'home' : p.sec;
  });
  // only what is available is shown (owner: sold-out products are left out)
  const products = all.filter((p) => p.stock).sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const byId = (id) => all.find((p) => p.id === id);

  // one row of plain words instead of icons, pills and banners
  const FILTERS = [
    { id: 'all', name: 'الكل', f: () => true },
    { id: 'tops', name: 'لبس وكشخة', f: (p) => p.ssec === 'tops' },
    { id: 'home', name: 'راحة وبيت', f: (p) => p.ssec === 'home' },
    { id: 'toys', name: 'ألعاب ودلع', f: (p) => p.ssec === 'toys' },
    { id: 'acc', name: 'إكسسوارات', f: (p) => p.ssec === 'acc' },
    { id: 'swim', name: 'صيف ومسبح', f: (p) => p.ssec === 'swim' },
    { id: 'more', name: 'أشياء عجيبة', f: (p) => p.ssec === 'more' },
    { id: 'sale', name: 'عروض', f: (p) => off(p) > 0 },
    { id: 'w-kitty', name: 'هيلو كيتي', f: (p) => /هيلو ?كيتي|هالو كيتي|hello kitty/i.test(p.name + ' ' + p.desc) },
    { id: 'w-spider', name: 'سبايدرمان', f: (p) => /سبايدر|spider/i.test(p.name + ' ' + p.desc) },
    { id: 'w-batman', name: 'باتمان', f: (p) => /باتمان|batman/i.test(p.name + ' ' + p.desc) }
  ].filter((c) => products.some(c.f));
  const inCat = (c) => products.filter((FILTERS.find((x) => x.id === c) || FILTERS[0]).f);
  const match = (list, q) => { q = q.trim(); return q ? list.filter((p) => (p.name + ' ' + p.desc).includes(q)) : list; };

  // ---------- storage ----------
  const store = (k) => ({ get: () => JSON.parse(localStorage.getItem(k) || '[]'), set: (v) => { localStorage.setItem(k, JSON.stringify(v)); badges(); } });
  const cart = store('doon.cart'), favs = store('doon.fav');
  const cartLines = () => cart.get().map((l) => ({ ...l, p: byId(l.id) })).filter((l) => l.p);
  function badges() {
    const n = cartLines().reduce((a, l) => a + l.qty, 0);
    document.querySelectorAll('[data-bagn]').forEach((b) => { b.textContent = n; b.hidden = !n; });
  }
  function toggleFav(id) {
    const f = favs.get(), i = f.indexOf(id);
    if (i >= 0) f.splice(i, 1); else f.push(id);
    favs.set(f); return i < 0;
  }
  let tt = 0;
  function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('show'), 1900); }

  // ---------- pieces ----------
  // the giant faded word behind a product: the first word of its name, sized to fill the width
  const giant = (p) => { const w = p.name.trim().split(/\s+/)[0]; return `<span class="giant" style="--n:${Math.max(w.length, 3)}" aria-hidden="true">${esc(w)}</span>`; };
  const obj = (p, w, lazy = true) => ANIM[p.id]
    ? `<video class="obj live" src="${ANIM[p.id]}?v=17" poster="${im(p.pic, w)}" autoplay muted loop playsinline preload="auto" aria-label="${esc(p.name)}"></video>`
    : `<img class="obj${ANIM[p.id] ? ' live' : p.cut ? '' : ' raw'}" src="${im(p.pic, w)}" alt="${esc(p.name)}"${lazy ? ' loading="lazy"' : ''}>`;
  const price = (p) => `<span class="pr${off(p) ? ' sale' : ''}">${money(p.price)}${p.was ? `<s>${money(p.was)}</s>` : ''}</span>`;
  const item = (p, big) => `<a class="it${big ? ' big' : ''}" href="#/p/${p.id}">
      <div class="ph">${big ? giant(p) : ''}${obj(p, 600)}
        <button class="fav" data-fav="${p.id}" aria-pressed="${favs.get().includes(p.id)}" aria-label="المفضلة">${icon(I.heart, '')}</button></div>
      <div class="nm">${esc(p.name)}</div>${price(p)}</a>`;
  // rhythm: two small, one big across the page, two small
  const grid = (list) => list.length ? `<div class="grid">${list.map((p, i) => item(p, i % 5 === 2)).join('')}</div>` : '<p class="empty">ما في منتجات هني</p>';
  const head = (title, back = true) => `<header class="top">${back ? `<a class="ib" href="#/" aria-label="رجوع">${icon(I.back)}</a>` : '<span class="ib"></span>'}<h1>${title}</h1><span class="ib"></span></header>`;
  // products rise into place as they scroll into view
  let io = null;
  function reveal() {
    const els = view.querySelectorAll('.it:not(.in)');
    if (!('IntersectionObserver' in window)) return els.forEach((e) => e.classList.add('in'));
    io = io || new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    els.forEach((e) => io.observe(e));
  }

  // ---------- the stage: one product at a time, in front of its giant word ----------
  let stageTimer = 0;
  const stageList = () => [...products.filter((p) => ANIM[p.id]), ...products.filter((p) => !ANIM[p.id] && p.cut)].slice(0, 5);
  function stageHTML() {
    return `<section class="stage" id="stage" aria-label="جديد عندنا">
      ${stageList().map((p, i) => `<a class="act${i ? '' : ' on'}" href="#/p/${p.id}">${giant(p)}${obj(p, 900, false)}</a>`).join('')}
      </section><div class="cap" id="cap"></div><div class="ticks" id="ticks">${stageList().map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>`;
  }
  function startStage() {
    const st = $('#stage'); if (!st) return;
    const list = stageList(), acts = [...st.children], ticks = [...$('#ticks').children];
    let cur = 0, hold = 0, x0 = null;
    const show = (i) => {
      cur = (i + list.length) % list.length; const p = list[cur];
      acts.forEach((a, k) => a.classList.toggle('on', k === cur)); ticks.forEach((t, k) => t.classList.toggle('on', k === cur));
      $('#cap').innerHTML = `<a href="#/p/${p.id}"><small>جديد عندنا</small><h2>${esc(p.name)}</h2>${price(p)}<span class="go">أبيه</span></a>`;
    };
    st.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; hold = performance.now() + 6000; }, { passive: true });
    st.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 40) show(cur + (d < 0 ? 1 : -1)); }, { passive: true });
    $('#ticks').addEventListener('click', (e) => { const k = ticks.indexOf(e.target); if (k >= 0) { hold = performance.now() + 6000; show(k); } });
    show(0);
    clearInterval(stageTimer);
    if (list.length > 1) stageTimer = setInterval(() => {
      if (!document.body.contains(st)) return clearInterval(stageTimer);
      if (document.hidden || performance.now() < hold || scrollY > st.offsetHeight) return;
      show(cur + 1);
    }, 4500);
  }

  // ---------- pages ----------
  let homeCat = 'all', homeQ = '';
  function home() {
    view.innerHTML = `
      <header class="top"><button class="ib" id="sb" aria-label="بحث">${icon(I.search)}</button>
        <a href="#/" aria-label="دوون"><span class="dlogo" role="img" aria-label="دوون"></span></a>
        <a class="ib" href="#/bag" aria-label="السلة">${icon(I.bag)}<b data-bagn hidden></b></a></header>
      <label class="find" id="find" ${homeQ ? '' : 'hidden'}><input id="q" type="search" placeholder="دوّر على منتج…" value="${esc(homeQ)}" enterkeyhint="search"></label>
      <div id="st">${homeQ ? '' : stageHTML()}</div>
      <div class="words" role="tablist">${FILTERS.map((c) => `<button data-cat="${c.id}" aria-pressed="${c.id === homeCat}">${c.name}</button>`).join('')}</div>
      <div id="g"></div>
      <p class="foot">دوون · ${products.length} منتج متوفر</p>`;
    const draw = () => { $('#g').innerHTML = grid(match(homeQ ? products : inCat(homeCat), homeQ)); reveal(); }; // search looks in everything
    view.querySelector('.words').addEventListener('click', (e) => {
      const b = e.target.closest('[data-cat]'); if (!b) return;
      homeCat = b.dataset.cat; view.querySelectorAll('[data-cat]').forEach((x) => x.setAttribute('aria-pressed', x === b));
      b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); draw();
    });
    $('#sb').addEventListener('click', () => { const f = $('#find'); f.hidden = !f.hidden; if (!f.hidden) $('#q').focus(); });
    $('#q').addEventListener('input', (e) => {
      const had = !!homeQ; homeQ = e.target.value;
      if (!!homeQ !== had) { $('#st').innerHTML = homeQ ? '' : stageHTML(); if (!homeQ) startStage(); }
      draw();
    });
    draw(); startStage();
  }

  function productPage(id) {
    const p = byId(id);
    if (!p) { view.innerHTML = head('') + '<p class="empty">المنتج مو موجود</p>'; return; }
    document.body.classList.add('pp-open');
    let size = p.sizes ? (p.sizes.find((s) => !p.soldOutSizes.includes(s)) || '') : '';
    const n = 1 + p.shots.length, fav = favs.get().includes(p.id), o = off(p);
    view.innerHTML = `<div class="pp">
      <div class="ppbar"><button class="ib" data-back aria-label="رجوع">${icon(I.back)}</button>
        <button class="ib" data-fav="${p.id}" aria-pressed="${fav}" aria-label="المفضلة">${icon(I.heart)}</button></div>
      <div class="pstage">${giant(p)}<div class="gallery"><div>${obj(p, 1100, false)}</div>${p.shots.map((s) => `<div><img class="shot" src="${im(s, 900)}" alt="" loading="lazy"></div>`).join('')}</div></div>
      ${n > 1 ? `<div class="ticks">${Array.from({ length: n }, (_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : ''}
      <div class="ppbody">
        <h2>${esc(p.name)}</h2>
        <div class="pline">${price(p)}${o ? `<span class="offp">خصم ${o}%</span>` : ''}</div>
        ${p.sizes ? `<div class="sizes">${p.sizes.map((s) => `<button data-size="${esc(s)}" aria-pressed="${s === size}" ${p.soldOutSizes.includes(s) ? 'disabled' : ''}>${esc(s)}</button>`).join('')}</div>` : ''}
        ${p.desc ? `<p class="desc">${esc(p.desc)}</p>` : ''}
        ${p.url ? `<a class="link" href="${esc(p.url)}" target="_blank" rel="noopener">شوف المنتج في متجر دوون</a>` : ''}
      </div>
      <div class="buy"><button class="btn" data-add ${p.stock ? '' : 'disabled'}>${p.stock ? `أبيه · ${money(p.price)}` : 'نفدت الكمية'}</button></div></div>`;
    const g = $('.gallery'), ticks = view.querySelectorAll('.ticks i');
    g.addEventListener('scroll', () => { const i = Math.round(Math.abs(g.scrollLeft) / g.clientWidth); ticks.forEach((d, k) => d.classList.toggle('on', k === i)); view.querySelector('.pstage').classList.toggle('away', i > 0); }, { passive: true });
    view.querySelector('.pp').addEventListener('click', (e) => {
      const s = e.target.closest('[data-size]');
      if (s) { size = s.dataset.size; view.querySelectorAll('[data-size]').forEach((b) => b.setAttribute('aria-pressed', b === s)); }
      if (e.target.closest('[data-add]')) {
        const c = cart.get(), key = p.id + '|' + size, l = c.find((x) => x.key === key);
        if (l) l.qty++; else c.push({ key, id: p.id, size, qty: 1, ...(p.variant ? { vid: p.variant(size) } : {}) });
        cart.set(c); toast('انضافت للسلة ✓');
      }
      if (e.target.closest('[data-back]')) history.length > 1 ? history.back() : (location.hash = '#/');
    });
  }

  function favPage() {
    const list = favs.get().map(byId).filter(Boolean);
    view.innerHTML = head('المفضلة') + (list.length ? grid(list) : '<p class="empty">ما عندك شي في المفضلة.<br>اضغط القلب على أي منتج يعجبك.</p>');
    reveal();
  }

  function bagPage() {
    const lines = cartLines();
    const total = lines.reduce((a, l) => a + l.p.price * l.qty, 0);
    view.innerHTML = head('السلة') + (lines.length ? lines.map((l) => `<div class="line"><a href="#/p/${l.p.id}">${obj(l.p, 300)}</a>
        <div class="mid"><b>${esc(l.p.name)}</b><small>${l.size ? 'المقاس ' + esc(l.size) + ' · ' : ''}${money(l.p.price)}</small>
        <div class="qty"><button data-q="${esc(l.key)}" data-d="1" aria-label="زود">+</button><b>${l.qty}</b><button data-q="${esc(l.key)}" data-d="-1" aria-label="نقص">−</button></div></div>
        <b class="sum">${money(l.p.price * l.qty)}</b></div>`).join('') + `
        <div class="total"><span>المجموع</span><b>${money(total)}</b></div>
        <p class="note">الشحن والضريبة تنحسب في صفحة الدفع حقت شوبيفاي.</p>
        <div class="buy still"><button class="btn" data-checkout>يلا نكمل الطلب</button></div>`
      : '<p class="empty">سلتك للحين فاضية.</p><a class="link center" href="#/">يلا نتسوّق</a>');
    view.addEventListener('click', onBag);
  }
  function onBag(e) {
    const q = e.target.closest('[data-q]');
    if (q) { const c = cart.get(), l = c.find((x) => x.key === q.dataset.q); if (l) { l.qty += +q.dataset.d; cart.set(c.filter((x) => x.qty > 0)); view.removeEventListener('click', onBag); bagPage(); badges(); } return; }
    if (e.target.closest('[data-checkout]')) {
      const lines = cartLines();
      if (lines.every((l) => l.vid)) location.href = window.shopifyCheckoutURL(lines);
      else toast('في منتجات تجريبية بالسلة، الدفع يشتغل بس مع منتجات شوبيفاي');
    }
  }

  // favourites toggle anywhere
  view.addEventListener('click', (e) => {
    const f = e.target.closest('[data-fav]'); if (!f) return;
    e.preventDefault(); e.stopPropagation();
    const on = toggleFav(f.dataset.fav); f.setAttribute('aria-pressed', on);
    toast(on ? 'انضافت للمفضلة ♥' : 'انشالت من المفضلة');
    if (location.hash === '#/fav') favPage();
  }, true);

  // ---------- router ----------
  function route() {
    view.removeEventListener('click', onBag);
    document.body.classList.remove('pp-open');
    clearInterval(stageTimer);
    const [, page = '', arg = ''] = (location.hash || '#/').split('/');
    const tab = { '': 'home', cat: 'home', fav: 'fav', bag: 'bag' }[page];
    document.querySelectorAll('#dock a').forEach((a) => a.setAttribute('aria-current', a.dataset.tab === tab ? 'page' : 'false'));
    if (page === 'p') productPage(decodeURIComponent(arg));
    else if (page === 'fav') favPage();
    else if (page === 'bag') bagPage();
    else { if (page === 'cat' && FILTERS.some((c) => c.id === arg)) homeCat = arg; home(); }
    badges();
    window.scrollTo(0, 0);
  }
  addEventListener('hashchange', route);
  route();
})();

// keep product clips playing after every re-render (innerHTML does not always start muted autoplay on phones)
new MutationObserver(() => document.querySelectorAll('video.live').forEach((v) => { if (v.paused) { v.muted = true; v.play().catch(() => {}); } })).observe(document.body, { childList: true, subtree: true });
