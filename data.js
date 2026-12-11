// DOON catalog — names & prices taken from the "DOON App Screens" canvas (claude.ai, 2026-10-20).
// Colours / garment types are ASSUMPTIONS for the placeholder art until real Shopify images are connected.
// type: tee | pants | set | socks | toy | mask | swim | gadget   tryOn: which body zone the try-on draws
window.DOON_CATS = [
  { id: 'clothes', name: 'ملابس', color: '#FF8FB1' },
  { id: 'toys', name: 'ألعاب', color: '#7FD6FF' },
  { id: 'trends', name: 'ترندات دوون', color: '#C8F94A' },
  { id: 'plush', name: 'دمى', color: '#FFC56B' },
  { id: 'acc', name: 'إكسسوارات', color: '#B9A2FF' },
  { id: 'masks', name: 'أقنعة', color: '#FF7A59' },
  { id: 'car', name: 'للسيارة', color: '#9BE7C4' }
];

window.DOON_PRODUCTS = [
  { id: 'bubble-cig', name: 'زقاير فقاعات', price: 49, was: 60, cat: 'trends', type: 'gadget', c1: '#F4F2EE', c2: '#FF7A59', flags: ['trending'] },
  { id: 'hk-pants', name: 'سروال هيلو كيتي', price: 39, was: 59, cat: 'clothes', type: 'pants', c1: '#FF9EC0', c2: '#FFFFFF', pattern: 'dots', tryOn: 'bottom', sizes: ['S','M','L'], flags: ['trending'] },
  { id: 'santa', name: 'سانتا يهز', price: 52, was: 82, cat: 'toys', type: 'toy', c1: '#E8443A', c2: '#FFFFFF', flags: ['trending'] },
  { id: 'medwakh', name: 'مدواخ الفقاعات', price: 29, cat: 'trends', type: 'gadget', c1: '#C8F94A', c2: '#2A2A2E', flags: ['trending','new'] },
  { id: 'batman-pants', name: 'بنطلون باتمان', price: 39, was: 59, cat: 'clothes', type: 'pants', c1: '#2B2D3A', c2: '#FFD84A', pattern: 'bats', tryOn: 'bottom', sizes: ['S','M','L','XL'], flags: ['new'] },
  { id: 'spidey-web', name: 'جهاز خيوط سبايدرمان', price: 70, cat: 'toys', type: 'gadget', c1: '#D7263D', c2: '#1F4AA8', stock: 0, flags: ['new'] },
  { id: 'batman-bikini', name: 'باتمان بيكيني', price: 24, cat: 'clothes', type: 'swim', c1: '#2B2D3A', c2: '#FFD84A', flags: ['new'] },
  { id: 'magnet-socks', name: 'جوارب مغناطيسية', price: 16, was: 36, cat: 'acc', type: 'socks', c1: '#F4F2EE', c2: '#7FD6FF', flags: ['sale'] },
  { id: 'hk-kids-pants', name: 'سروال هيلو كيتي للأطفال', price: 29, was: 58, cat: 'clothes', type: 'pants', c1: '#FFC2D6', c2: '#E8443A', pattern: 'hearts', tryOn: 'bottom', sizes: ['2Y','4Y','6Y'], flags: ['sale'] },
  { id: 'pikmi-pj', name: 'بجامة البكمي', price: 62, was: 95, cat: 'clothes', type: 'set', c1: '#9FD8FF', c2: '#FFFFFF', pattern: 'stars', tryOn: 'full', sizes: ['S','M','L'], flags: ['sale'] },
  { id: 'croc-plush', name: 'دبدوب التمساح الاخضر', price: 26, was: 45, cat: 'plush', type: 'toy', c1: '#58B85C', c2: '#F4F2EE', flags: ['sale'] },
  { id: 'buttercup-pj', name: 'بجامة بتر كب', price: 67, cat: 'clothes', type: 'set', c1: '#9EE6C0', c2: '#2E7D57', pattern: 'dots', tryOn: 'full', sizes: ['S','M','L'], soldOutSizes: ['M'],
    desc: 'بيجامة بتر كب بتصميم فتيات القوة المميز، مكوّنة من تيشيرت أخضر نعناعي وبنطال طويل مليان رسومات لطيفة. مريحة للنوم والجلسات البيتية.' },
  { id: 'hk-tee', name: 'تيشيرت هيلوكيتي', price: 38, cat: 'clothes', type: 'tee', c1: '#FFFFFF', c2: '#FF5C8A', pattern: 'hearts', tryOn: 'top', sizes: ['S','M','L','XL'] },
  { id: 'hk-bikini', name: 'بكيني هيلو كيتي', price: 24, cat: 'clothes', type: 'swim', c1: '#FF9EC0', c2: '#FFFFFF' },
  { id: 'melody-set', name: 'عرض ماي ميلودي', price: 69, cat: 'clothes', type: 'set', c1: '#FFB3D1', c2: '#FFFFFF', pattern: 'hearts', tryOn: 'full', sizes: ['S','M','L'] },
  { id: 'glow-mask', name: 'ماسك يضوي', price: 38, cat: 'masks', type: 'mask', c1: '#1E1E21', c2: '#C8F94A' }
];
