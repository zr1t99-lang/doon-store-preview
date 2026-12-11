// Real DOON products from Shopify (free, read-only).
// Reads a local snapshot of the store's public product list (../shop/products.json, made by
// scripts/shopify-snapshot.py). No keys, nothing is written to the store. If the snapshot is
// missing, the rail falls back to the placeholder products in ../data.js.
(function () {
  const STORE = 'https://doonstoreuae.myshopify.com';

  // which aisle a product belongs to, from its product_type + tags + title (Arabic or English)
  // order matters: a pajama set is a top even though it has trousers
  const RULES = [
    ['swim', /swim|bikini|سباح|مايوه|بيكيني|بكيني/i],
    ['tops', /\btee\b|t-shirt|shirt|hoodie|pajama|pyjama|تيشيرت|تيشرت|قميص|بيجام|بجام|هودي|طقم|توب|بدلة/i],
    ['pants', /\bpants?\b|trouser|jogger|legging|jean|بنطلون|بنطرون|بناطي|شورت|سروال/i],
    ['acc', /sock|mask|\bcap\b|slipper|croc|جوارب|جراب|قناع|ماسك|كاب|شنط|اكسسوار|إكسسوار|مشبك|كروكس|سليبر|شبشب/i],
    ['toys', /\btoy|plush|لعب|العاب|ألعاب|دمي|دمية|دبدوب|مخدة|سكوشي|مسدس|رشاش|جهاز|ازرار|أزرار|سانتا|فقاعات/i]
  ];
  const sectionOf = (sp) => {
    const byTitle = [sp.product_type, ...(sp.tags || []), sp.title].join(' ');
    const hit = RULES.find(([, re]) => re.test(byTitle)) || RULES.find(([, re]) => re.test(text(sp.body_html)));
    return hit ? hit[0] : 'more';
  };
  const KIND = { tops: 'tee', pants: 'pants', swim: 'swim', toys: 'toy', acc: 'socks', more: 'toy' };

  const text = (h) => { const d = document.createElement('div'); d.innerHTML = h || ''; return (d.textContent || '').replace(/\s+/g, ' ').trim(); };
  const isSize = (n) => /size|المقاس|مقاس|حجم/i.test(n || '');

  function convert(sp) {
    const sec = sectionOf(sp);
    const vs = sp.variants || [];
    const sizeIdx = (sp.options || []).findIndex((o) => isSize(o.name));
    const multi = vs.length > 1;
    const label = (v) => (sizeIdx >= 0 ? v['option' + (sizeIdx + 1)] : v.title);
    const first = vs.find((v) => v.available) || vs[0] || {};
    const price = parseFloat(first.price) || 0;
    const was = parseFloat(first.compare_at_price) || 0;
    const desc = text(sp.body_html);
    return {
      id: 'sp' + sp.id,
      shop: true,
      sec,
      type: KIND[sec],
      name: sp.title,
      price,
      was: was > price ? was : 0,
      desc: desc.length >= 240 ? Array.from(desc).slice(0, 236).join('') + '…' : desc, // snapshot keeps 240 chars
      img: (sp.images && sp.images[0] && sp.images[0].src) || '',
      imgs: (sp.images || []).map((i) => i.src).filter((s) => !/\.heic(\?|$)/i.test(s)),
      date: sp.published_at || '',
      url: STORE + '/products/' + sp.handle,
      stock: vs.some((v) => v.available) ? 1 : 0,
      sizes: multi ? vs.map(label) : null,
      soldOutSizes: multi ? vs.filter((v) => !v.available).map(label) : [],
      variant: (size) => (vs.find((v) => label(v) === size) || first).id,
      c1: '#d9d4cc', c2: '#1B1A18'
    };
  }

  window.DOON_STORE = STORE;
  window.loadDoonProducts = async function () {
    try {
      const r = await fetch('../shop/products.json', { cache: 'no-cache' });
      if (!r.ok) throw new Error(r.status);
      const j = await r.json();
      const list = (j.products || []).filter((p) => p.published_at !== null).map(convert);
      if (list.length) return { source: 'shopify', products: list };
    } catch (e) { /* no snapshot yet: use placeholders */ }
    return { source: 'placeholder', products: window.DOON_PRODUCTS || [] };
  };
  window.shopifyCheckoutURL = (lines) => STORE + '/cart/' + lines.map((l) => l.vid + ':' + l.qty).join(',');
})();
