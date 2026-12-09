/* =========================================================
   JINDAL STUDIO — PORTFOLIO DATA & INTERACTIVE ENGINE
   Zero-dependency, works over HTTP and file:// alike.
========================================================= */

const VIDEOS = [
  {
    slug: 'courista-weekend-story',
    title: 'Courista — "Weekend Story" Split-Grid Cut',
    client: 'Courista Pickleball & Café',
    category: 'courista',
    categoryLabel: 'Courista',
    duration: 22.67,
    origResolution: '2160×3840 (4K)',
    origFps: 60,
    origSizeMB: '162.6 MB',
    webVideo: 'assets/videos/courista-weekend-story.mp4',
    poster: 'assets/posters/courista-weekend-story.jpg',
    hook: '3-frame split-grid court opener cutting into espresso grinder, toasted bun pull & tasting payoff.',
    craft: [
      '3-panel horizontal split-screen opener showcasing pickleball court & café energy',
      '60fps espresso grinder & bun-pull tactile food macro cuts',
      'Dual-type "WEEKEND Story" gold/white centered title lock',
      '4K 60fps master export pipeline'
    ],
    tags: ['4K 60FPS', 'Split-Screen', 'Hospitality']
  },
  {
    slug: 'courista-v3-grain',
    title: 'Courista — 35mm Grain Film Cut (v3)',
    client: 'Courista Pickleball & Café',
    category: 'courista',
    categoryLabel: 'Courista',
    duration: 16.28,
    origResolution: '2160×3840 (4K)',
    origFps: 25,
    origSizeMB: '126.2 MB',
    webVideo: 'assets/videos/courista-v3-grain.mp4',
    poster: 'assets/posters/courista-v3-grain.jpg',
    hook: 'Analog 35mm grain pass: saree court motion → candlelit grilled sandwich → glowing Couris sign.',
    craft: [
      'Organic 35mm film grain & halation finish for boutique hospitality mood',
      'Motion-blur saree opener transitioning to warm low-light table craft',
      'Glowing backlit "Couris" brand signage night lockup',
      '25fps cinematic cadence'
    ],
    tags: ['4K UHD', '35mm Grain', 'Color Grade v3']
  },
  {
    slug: 'courista-v2-vintage',
    title: 'Courista — "More Vintage" Grade (v2)',
    client: 'Courista Pickleball & Café',
    category: 'courista',
    categoryLabel: 'Courista',
    duration: 16.28,
    origResolution: '2160×3840 (4K)',
    origFps: 25,
    origSizeMB: '113.9 MB',
    webVideo: 'assets/videos/courista-v2-vintage.mp4',
    poster: 'assets/posters/courista-v2-vintage.jpg',
    hook: 'Deep Kodak-inspired warm vintage tint pass balancing outdoor court daylight and night café ambience.',
    craft: [
      'Warm amber-green vintage shadow LUT tailored for brand consistency',
      'Clean comparison deliverable alongside v1 & v3 film grain passes',
      'Tactile sandwich & spiced bun pull close-ups',
      '4K 25fps cinema timeline'
    ],
    tags: ['4K UHD', 'Vintage LUT', 'Color Grade v2']
  },
  {
    slug: 'courista-sample1',
    title: 'Courista — Heritage Court & Café Cut (v1)',
    client: 'Courista Pickleball & Café',
    category: 'courista',
    categoryLabel: 'Courista',
    duration: 16.28,
    origResolution: '2160×3840 (4K)',
    origFps: 25,
    origSizeMB: '114.5 MB',
    webVideo: 'assets/videos/courista-sample1.mp4',
    poster: 'assets/posters/courista-sample1.jpg',
    hook: 'Jaipur heritage court movement cutting into intimate candlelit food pulls and glowing sign reveal.',
    craft: [
      'Cultural storytelling opener pairing traditional saree drape with modern pickleball court',
      'Smooth tonal transition from daylight court to moody evening café lighting',
      'Clean base color pass for A/B/C client review',
      '16.28s tight retention arc'
    ],
    tags: ['4K UHD', '25 FPS', 'Brand Story']
  },
  {
    slug: 'founder-car-retention',
    title: 'Tech & AI Founder Breakdown',
    client: 'Personal Brand / Tech',
    category: 'retention',
    categoryLabel: 'Creator & Retention',
    duration: 59.21,
    origResolution: '2160×3840 (4K)',
    origFps: 60,
    origSizeMB: '1,104 MB',
    webVideo: 'assets/videos/founder-car-retention.mp4',
    poster: 'assets/posters/founder-car-retention.jpg',
    hook: 'In-car candid authority hook ("engineer ya FDE...") into crisp Hinglish retention pacing.',
    craft: [
      'Rounded-corner cinema frame matte for premium mobile feed feel',
      'Word-highlighted Hinglish captions positioned inside IG Reels safe zone',
      'Tight breath-removal J-cuts sustaining 59-second retention curve',
      '4K 60fps master export pipeline'
    ],
    tags: ['4K 60FPS', 'Hinglish Captions', 'Retention Edit']
  },
  {
    slug: 'redline-espresso-hook',
    title: 'RedLine Garage & Café — Espresso Hook',
    client: 'RedLine Café N\' Garage',
    category: 'redline',
    categoryLabel: 'RedLine Café',
    duration: 7.47,
    origResolution: '2160×3840 (4K)',
    origFps: 30,
    origSizeMB: '67.7 MB',
    webVideo: 'assets/videos/redline-espresso-hook.mp4',
    poster: 'assets/posters/redline-espresso-hook.jpg',
    hook: '7.5-second sensory loop: steam purge → dual espresso extraction → RedLine latte lockup.',
    craft: [
      'Zero-waste 7.47s micro-hook built for high replay & loop rate',
      'Macro espresso extraction graded for warm crema richness',
      'Custom RedLine Garage & Café vector logo lockup over latte pour',
      'Punchy mechanical steam-to-pour audio bridge'
    ],
    tags: ['4K UHD', '7.5s Loop', 'Brand Lockup']
  },
  {
    slug: 'redline-kitchen-craft',
    title: 'RedLine Café — Kitchen Craft & Tasting',
    client: 'RedLine Café N\' Garage',
    category: 'redline',
    categoryLabel: 'RedLine Café',
    duration: 27.32,
    origResolution: '2160×3840 (4K)',
    origFps: 60,
    origSizeMB: '497.2 MB',
    webVideo: 'assets/videos/redline-kitchen-craft.mp4',
    poster: 'assets/posters/redline-kitchen-craft.jpg',
    hook: 'Chef intro with lav audio cutting into high-tempo prep & first-bite customer payoff.',
    craft: [
      'Chef storytelling anchor paired with fast kitchen prep B-roll',
      '60fps beetroot & sauce prep speed-ramps for kinetic energy',
      'Seamless cut to dining-floor bite reaction & neon-lit café ambiance',
      'RedLine Garage & Café end-card branding'
    ],
    tags: ['4K 60FPS', 'Hospitality', 'Story + B-Roll']
  },
  {
    slug: 'festive-fashion-lookbook',
    title: 'Festive Apparel Lookbook — Beat Sync',
    client: 'Fashion / Apparel Brand',
    category: 'fashion',
    categoryLabel: 'Fashion 100fps',
    duration: 32.91,
    origResolution: '1080×1920 (FHD)',
    origFps: 100,
    origSizeMB: '266.0 MB',
    webVideo: 'assets/videos/festive-fashion-lookbook.mp4',
    poster: 'assets/posters/festive-fashion-lookbook.jpg',
    hook: '100fps wardrobe reveal with macro embroidery close-ups and sharp silhouette match cuts.',
    craft: [
      'Shot & edited from 100fps source for ultra-butter slow-motion twirls',
      'Match-cut wardrobe transitions across emerald, crimson, and lilac sets',
      'Clean white-pill caption styling matching editorial fashion aesthetics',
      'Macro jewelry & fabric texture emphasis'
    ],
    tags: ['100 FPS', 'Match Cuts', 'Apparel Ad']
  },
  {
    slug: 'creator-multi-scene',
    title: 'Creator Narrative — Green Screen to Himalayas',
    client: 'Lifestyle / Creator Brand',
    category: 'retention',
    categoryLabel: 'Creator & Retention',
    duration: 35.52,
    origResolution: '2160×3840 (4K)',
    origFps: 60,
    origSizeMB: '674.7 MB',
    webVideo: 'assets/videos/creator-multi-scene.mp4',
    poster: 'assets/posters/creator-multi-scene.jpg',
    hook: 'Relatable living-room hook shifting via studio green-screen beat into snow-peak payoff.',
    craft: [
      'Multi-location narrative arc (Home → Green Screen Studio → Mountain Highway)',
      'Synchronized Hinglish/English subtitles for silent-scroll accessibility',
      'Paced tonal shift from conversational setup to aspirational travel reveal',
      '4K 60fps crisp skin-tone color balance'
    ],
    tags: ['4K 60FPS', 'Multi-Scene', 'Story Arc']
  },
  {
    slug: 'chocolate-we-cook',
    title: 'Artisanal Chocolate — "We Cook / You Enjoy"',
    client: 'Artisanal Confectionery',
    category: 'artisanal',
    categoryLabel: 'Artisanal F&B',
    duration: 9.88,
    origResolution: '2160×3840 (4K)',
    origFps: 60,
    origSizeMB: '178.2 MB',
    webVideo: 'assets/videos/chocolate-we-cook.mp4',
    poster: 'assets/posters/chocolate-we-cook.jpg',
    hook: 'Bold editorial serif hook ("We Cook") slamming across rapid overhead prep to unmolded bar.',
    craft: [
      'High-contrast editorial serif typography lock centered on action',
      'Fast 4-beat kitchen prep cuts under 10 seconds',
      'Overhead flat-lay geometry aligned across cuts for visual smoothness',
      'Gloved unmolding hero reveal ("You Enjoy")'
    ],
    tags: ['4K 60FPS', 'Kinetic Serif', '9.9s Hook']
  },
  {
    slug: 'chocolate-idea-result',
    title: 'Artisanal Chocolate — "The Idea / Process / Result"',
    client: 'Artisanal Confectionery',
    category: 'artisanal',
    categoryLabel: 'Artisanal F&B',
    duration: 8.48,
    origResolution: '2160×3840 (4K)',
    origFps: 60,
    origSizeMB: '167.5 MB',
    webVideo: 'assets/videos/chocolate-idea-result.mp4',
    poster: 'assets/posters/chocolate-idea-result.jpg',
    hook: 'Classic 3-act micro-commercial structure compressed into 8.5 high-impact seconds.',
    craft: [
      '3-chapter narrative: The Idea (ingredients) → The Process (whisk) → The Result (bars)',
      'Italic editorial overlay typography aligned to golden-hour lighting',
      'Rhythmic beat match on bowl mixing and platter reveal',
      '4K 60fps overhead stabilization'
    ],
    tags: ['4K 60FPS', '3-Act Hook', '8.5s Cut']
  },
  {
    slug: 'chocolate-process-vs-result',
    title: 'Artisanal Chocolate — "Process Vs Result"',
    client: 'Artisanal Confectionery',
    category: 'artisanal',
    categoryLabel: 'Artisanal F&B',
    duration: 10.28,
    origResolution: '2160×3840 (4K)',
    origFps: 30,
    origSizeMB: '93.3 MB',
    webVideo: 'assets/videos/chocolate-process-vs-result.mp4',
    poster: 'assets/posters/chocolate-process-vs-result.jpg',
    hook: 'Raw kitchen flat-lay contrasted instantaneously against macro drizzle glamour shots.',
    craft: [
      'High-conversion contrast edit: raw prep flat-lay vs luxury macro finishes',
      'Smooth chocolate drizzle & pistachio crunch macro framing',
      'Clean dropped-shadow sans typography for instant legibility',
      'Built for paid social & organic Reels discovery'
    ],
    tags: ['4K UHD', 'Macro Glamour', 'Contrast Cut']
  },
  {
    slug: 'chocolate-pov-craving',
    title: 'Artisanal Chocolate — "POV: Your Craving"',
    client: 'Artisanal Confectionery',
    category: 'artisanal',
    categoryLabel: 'Artisanal F&B',
    duration: 11.88,
    origResolution: '2160×3840 (4K)',
    origFps: 60,
    origSizeMB: '205.1 MB',
    webVideo: 'assets/videos/chocolate-pov-craving.mp4',
    poster: 'assets/posters/chocolate-pov-craving.jpg',
    hook: 'Sensorial letterboxed POV hook pairing glossy spoon-pour motion with finished rosettes.',
    craft: [
      'Cinema letterbox framing with top-mounted POV serif hook',
      '60fps silky molten pour cadence designed for appetite appeal',
      'Warm wood tabletop color grading for artisanal warmth',
      '11.9s sweet-spot completion length'
    ],
    tags: ['4K 60FPS', 'POV Hook', 'Sensorial']
  },
  {
    slug: 'chocolate-full-process',
    title: 'Artisanal Chocolate — Full Maker Story',
    client: 'Artisanal Confectionery',
    category: 'artisanal',
    categoryLabel: 'Artisanal F&B',
    duration: 53.27,
    origResolution: '2160×3840 (4K)',
    origFps: 30,
    origSizeMB: '485.1 MB',
    webVideo: 'assets/videos/chocolate-full-process.mp4',
    poster: 'assets/posters/chocolate-full-process.jpg',
    hook: 'Long-form maker documentary reel: dry-fruit assembly, cold-set fridge POV, and plating.',
    craft: [
      '53-second founder/maker story building trust & craft authenticity',
      'Creative inside-fridge POV shot breaking static tabletop monotony',
      'Clean chronological pacing from empty mold to finished wooden-board plating',
      '4K natural kitchen lighting preservation'
    ],
    tags: ['4K UHD', 'Maker Story', '53s Long Cut']
  },
  {
    slug: 'tejas-campus-film',
    title: 'Tejas School — "Real Campus, Real Learning"',
    client: 'Tejas School',
    category: 'brand',
    categoryLabel: 'Brand Film',
    duration: 18.33,
    origResolution: '720×1280 (HD)',
    origFps: 30,
    origSizeMB: '19.3 MB',
    webVideo: 'assets/videos/tejas-campus-film.mp4',
    poster: 'assets/posters/tejas-campus-film.jpg',
    hook: 'Joyful campus montage from playground & STEM robotics lab into animated school crest.',
    craft: [
      'Upbeat institutional montage balancing play, STEM robotics, and warmth',
      'Synchronized lyric/title accents ("Happy Days") timed to student expressions',
      'Animated sky-backdrop brand lockup: "REAL CAMPUS · REAL LEARNING"',
      'Parent-targeted emotional pacing for admissions campaigns'
    ],
    tags: ['Brand Film', 'Admissions', 'Motion Lockup']
  }
];

const HERO_POSTERS = [
  {
    file: 'assets/graphics/redline-beetroot-diptych.png',
    title: 'Beetroot Burger — Split & Exploded Diptych',
    tag: 'CAMPAIGN KEY VISUAL · 01'
  },
  {
    file: 'assets/graphics/redline-beetroot-split.png',
    title: 'Beetroot Burger — Racing Check Diptych',
    tag: 'CAMPAIGN KEY VISUAL · 02'
  },
  {
    file: 'assets/graphics/redline-cafe-burger.png',
    title: 'RedLine Café Burger — 2025 Retro Checkered',
    tag: 'CAMPAIGN KEY VISUAL · 03'
  },
  {
    file: 'assets/graphics/redline-mushroom-sandwich.png',
    title: 'Mushroom Sandwich — Fresh / Flavorful / Fast',
    tag: 'CAMPAIGN KEY VISUAL · 04'
  },
  {
    file: 'assets/graphics/redline-this-or-that.png',
    title: 'This or That? — Sandwich vs Dessert Poll',
    tag: 'SOCIAL ENGAGEMENT · 05'
  }
];

const PDF_DECK = [
  { page: 1, cat: 'minimal', title: '01 · Bold Graphic Poster — RedLine Café Style', file: 'assets/graphics/redline_deck/page_01.png' },
  { page: 2, cat: 'minimal', title: '02 · Retro Modern Café Poster Advertisement', file: 'assets/graphics/redline_deck/page_02.png' },
  { page: 3, cat: 'minimal', title: '03 · Clean Variant — Bottom Lockup Edition', file: 'assets/graphics/redline_deck/page_03.png' },
  { page: 4, cat: 'diptych', title: '04 · 6-Up Graphic Compilation Grid', file: 'assets/graphics/redline_deck/page_04.png' },
  { page: 5, cat: 'minimal', title: '05 · High-End Food Advertising Poster', file: 'assets/graphics/redline_deck/page_05.png' },
  { page: 6, cat: 'minimal', title: '06 · Minimal Beige Cream Food Poster', file: 'assets/graphics/redline_deck/page_06.png' },
  { page: 7, cat: 'minimal', title: '07 · Minimal Café Poster on Warm Cream', file: 'assets/graphics/redline_deck/page_07.png' },
  { page: 8, cat: 'minimal', title: '08 · Minimal High-End Cream Food Poster', file: 'assets/graphics/redline_deck/page_08.png' },
  { page: 9, cat: 'minimal', title: '09 · Minimal Editorial RedLine Poster', file: 'assets/graphics/redline_deck/page_09.png' },
  { page: 10, cat: 'minimal', title: '10 · Minimalist Warm Cream Ivory Poster', file: 'assets/graphics/redline_deck/page_10.png' },
  { page: 11, cat: 'minimal', title: '11 · Minimalist Off-White Food Poster', file: 'assets/graphics/redline_deck/page_11.png' },
  { page: 12, cat: 'minimal', title: '12 · Styled Food Poster — RedLine Café N\' Garage', file: 'assets/graphics/redline_deck/page_12.png' },
  { page: 13, cat: 'moody', title: '13 · Modern "This or That?" Poll Poster', file: 'assets/graphics/redline_deck/page_13.png' },
  { page: 14, cat: 'moody', title: '14 · Stylish Dark Café Ad Poster', file: 'assets/graphics/redline_deck/page_14.png' },
  { page: 15, cat: 'diptych', title: '15 · Side-by-Side Diptych Dual Poster', file: 'assets/graphics/redline_deck/page_15.png' },
  { page: 16, cat: 'moody', title: '16 · Cinematic Editorial Torn-Paper Poll', file: 'assets/graphics/redline_deck/page_16.png' },
  { page: 17, cat: 'diptych', title: '17 · Split Diptych Advertising Poster', file: 'assets/graphics/redline_deck/page_17.png' },
  { page: 18, cat: 'diptych', title: '18 · Split Side-by-Side Marketing Layout', file: 'assets/graphics/redline_deck/page_18.png' },
  { page: 19, cat: 'diptych', title: '19 · Split Two-Panel Food Composition', file: 'assets/graphics/redline_deck/page_19.png' },
  { page: 20, cat: 'diptych', title: '20 · Split Two-Panel Promotional Poster', file: 'assets/graphics/redline_deck/page_20.png' },
  { page: 21, cat: 'diptych', title: '21 · Stylized Moody RedLine Café Poster', file: 'assets/graphics/redline_deck/page_21.png' },
  { page: 22, cat: 'styles', title: '22 · Hummus Toast — Style 1 (Stacked Split)', file: 'assets/graphics/redline_deck/page_22.png' },
  { page: 23, cat: 'styles', title: '23 · Hummus Toast — Style 2 (Exploded Dark)', file: 'assets/graphics/redline_deck/page_23.png' },
  { page: 24, cat: 'styles', title: '24 · Hummus Toast — Style 3 (2025 Checkered)', file: 'assets/graphics/redline_deck/page_24.png' },
  { page: 25, cat: 'styles', title: '25 · Burger — Style 1 (Stacked Split)', file: 'assets/graphics/redline_deck/page_25.png' },
  { page: 26, cat: 'styles', title: '26 · Burger — Style 2 (Exploded Dark)', file: 'assets/graphics/redline_deck/page_26.png' },
  { page: 27, cat: 'styles', title: '27 · Burger — Style 3 (2025 Checkered)', file: 'assets/graphics/redline_deck/page_27.png' }
];

const CV_ROLES = [
  {
    period: 'Aug 2026 — Present',
    title: 'Content Research & Strategy Associate',
    org: 'SocialPiece — Jaipur',
    desc: 'Researches trends, competitors, audiences, and content formats; converts insights into ideas, scripts, recommendations, and briefs for creative teams.'
  },
  {
    period: 'Apr 2026',
    title: 'Intern',
    org: 'NESO Fugensus — Jaipur',
    desc: 'Supported agency operations and creative execution workflows in a fast-paced team environment.'
  },
  {
    period: 'Nov 2024 — Jan 2025',
    title: 'Social Media Manager',
    org: 'Loondry — Jaipur',
    desc: 'Planned content calendars, researched campaign opportunities, created promotional creatives, and supported daily social media communication.'
  },
  {
    period: 'Sep 2024 — Mar 2025',
    title: 'Coordinator — Outreach & Funding/Disbursement',
    org: 'JECRC Incubation Centre — Jaipur',
    desc: 'Coordinated founders, mentors, university stakeholders, and incubation teams while supporting entrepreneurship programs, records, administration, and funding communication.'
  },
  {
    period: 'Dec 2024',
    title: 'Volunteer',
    org: 'Rising Rajasthan — Jaipur',
    desc: 'Supported live event execution and on-ground coordination during Rising Rajasthan.'
  }
];

const COMPARATOR_DATA = {
  burger: [
    { file: 'assets/graphics/redline_deck/page_25.png', cap: 'Burger Style 01 — Bold Stacked Ingredient Type on Warm Ivory' },
    { file: 'assets/graphics/redline_deck/page_26.png', cap: 'Burger Style 02 — Exploded Floating Layers on Obsidian Studio Backdrop' },
    { file: 'assets/graphics/redline_deck/page_27.png', cap: 'Burger Style 03 — 2025 Racing-Check Retro Heritage Grid' }
  ],
  hummus: [
    { file: 'assets/graphics/redline_deck/page_22.png', cap: 'Hummus Toast Style 01 — Color-Coded Ingredient Stack Split' },
    { file: 'assets/graphics/redline_deck/page_23.png', cap: 'Hummus Toast Style 02 — High-Contrast Moody Floating Crunch' },
    { file: 'assets/graphics/redline_deck/page_24.png', cap: 'Hummus Toast Style 03 — 2025 Racing-Check Editorial Plate' }
  ]
};

// =========================================================
// UTILITIES
// =========================================================
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function formatSec(sec) {
  const s = Math.floor(sec);
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

// =========================================================
// MOBILE NAV
// =========================================================
const mobileDrawer = $('#mobileDrawer');
$('#mobileMenuBtn')?.addEventListener('click', () => {
  mobileDrawer.classList.toggle('open');
});
$$('#mobileDrawer a').forEach(a => a.addEventListener('click', () => mobileDrawer.classList.remove('open')));

// =========================================================
// HERO 3-SCREEN STAGE INTERACTION
// =========================================================
let heroSoundOn = false;
const heroSoundBtn = $('#heroSoundBtn');
const heroCenterVideo = $('#heroCenterVideo');

heroSoundBtn?.addEventListener('click', () => {
  heroSoundOn = !heroSoundOn;
  if (heroCenterVideo) {
    heroCenterVideo.muted = !heroSoundOn;
    if (heroSoundOn) heroCenterVideo.play().catch(() => {});
  }
  heroSoundBtn.classList.toggle('active', heroSoundOn);
  $('#heroSoundIcon').textContent = heroSoundOn ? '🔊' : '🔇';
  $('#heroSoundLabel').textContent = heroSoundOn ? 'SOUND ON' : 'SOUND OFF';
});

$$('.stage-card').forEach(card => {
  card.addEventListener('click', () => {
    const slug = card.dataset.slug;
    const idx = VIDEOS.findIndex(v => v.slug === slug);
    if (idx !== -1) openVideoModal(idx);
  });
});

$('#playLeadReelBtn')?.addEventListener('click', () => openVideoModal(0));

// =========================================================
// SECTION 1: INTERACTIVE NLE TIMELINE
// =========================================================
const TIMELINE_TRACKS = [
  {
    id: 'V1',
    name: 'V1 · F&B / CAFE',
    sub: 'Hospitality Reels',
    cls: 'track-v1',
    clips: [
      { type: 'video', slug: 'courista-weekend-story', label: 'Courista Weekend', meta: '22.7s · 60fps', pct: 6 },
      { type: 'video', slug: 'courista-v3-grain', label: 'Courista 35mm', meta: '16.3s · Grain', pct: 20 },
      { type: 'video', slug: 'redline-espresso-hook', label: 'Espresso Hook', meta: '07.5s · 4K', pct: 36 },
      { type: 'video', slug: 'redline-kitchen-craft', label: 'RedLine Kitchen', meta: '27.3s · 60fps', pct: 52 },
      { type: 'video', slug: 'chocolate-we-cook', label: 'We Cook / Enjoy', meta: '09.9s · 60fps', pct: 68 },
      { type: 'video', slug: 'chocolate-idea-result', label: 'Idea → Result', meta: '08.5s · 60fps', pct: 82 },
      { type: 'video', slug: 'chocolate-pov-craving', label: 'POV Craving', meta: '11.9s · 60fps', pct: 94 }
    ]
  },
  {
    id: 'V2',
    name: 'V2 · RETENTION',
    sub: 'Creator & Brand',
    cls: 'track-v2',
    clips: [
      { type: 'video', slug: 'founder-car-retention', label: 'Founder Car Breakdown', meta: '59.2s · 4K 60fps', pct: 15 },
      { type: 'video', slug: 'festive-fashion-lookbook', label: 'Festive Lookbook', meta: '32.9s · 100fps', pct: 42 },
      { type: 'video', slug: 'creator-multi-scene', label: 'GreenScreen → Peaks', meta: '35.5s · 60fps', pct: 68 },
      { type: 'video', slug: 'tejas-campus-film', label: 'Tejas Campus Film', meta: '18.3s · Brand', pct: 90 }
    ]
  },
  {
    id: 'G1',
    name: 'G1 · GRAPHICS',
    sub: 'RedLine Plates',
    cls: 'track-g1',
    clips: [
      { type: 'graphic', gIdx: 0, label: 'Beetroot Diptych', meta: 'PNG Master', pct: 12 },
      { type: 'graphic', gIdx: 1, label: 'Split Poster', meta: 'PNG Master', pct: 34 },
      { type: 'graphic', gIdx: 2, label: '2025 Café Burger', meta: 'PNG Master', pct: 56 },
      { type: 'graphic', gIdx: 3, label: 'Mushroom Sandwich', meta: 'PNG Master', pct: 76 },
      { type: 'graphic', gIdx: 4, label: 'This or That Poll', meta: 'PNG Master', pct: 94 }
    ]
  }
];

let activeNleClip = { type: 'video', slug: 'redline-espresso-hook' };
const nleTracksEl = $('#nleTracks');
const nlePlayhead = $('#nlePlayhead');
const nlePreviewVideo = $('#nlePreviewVideo');
const nlePreviewImg = $('#nlePreviewImg');

function renderTimeline() {
  // Ruler ticks
  const ruler = $('#nleRulerTicks');
  ruler.innerHTML = ['00:00', '00:15', '00:30', '00:45', '01:00', '01:15', '01:30', '01:45']
    .map(t => `<span>${t}</span>`).join('');

  nleTracksEl.innerHTML = TIMELINE_TRACKS.map(tr => `
    <div class="nle-track-row">
      <div class="track-label">
        <strong>${tr.name}</strong>
        <span>${tr.sub}</span>
      </div>
      <div class="track-lane">
        ${tr.clips.map((c, idx) => `
          <button type="button" class="clip-block ${tr.cls}" data-type="${c.type}" data-slug="${c.slug || ''}" data-gidx="${c.gIdx ?? ''}" data-pct="${c.pct}">
            <strong>${c.label}</strong>
            <span>${c.meta}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `).join('');

  $$('.clip-block', nleTracksEl).forEach(btn => {
    btn.addEventListener('click', () => selectNleClip(btn));
  });

  // Activate first clip
  const first = $('.clip-block', nleTracksEl);
  if (first) selectNleClip(first);
}

function selectNleClip(btn) {
  $$('.clip-block', nleTracksEl).forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const pct = Number(btn.dataset.pct || 10);
  nlePlayhead.style.left = `${pct}%`;

  const type = btn.dataset.type;
  if (type === 'video') {
    const vid = VIDEOS.find(v => v.slug === btn.dataset.slug);
    if (!vid) return;
    activeNleClip = { type: 'video', idx: VIDEOS.indexOf(vid) };
    nlePreviewImg.classList.add('hidden');
    nlePreviewVideo.classList.remove('hidden');
    nlePreviewVideo.poster = vid.poster;
    nlePreviewVideo.src = vid.webVideo;
    nlePreviewVideo.load();
    nlePreviewVideo.play().catch(() => {});
    $('#nleMonitorTc').textContent = `${formatSec(vid.duration)}`;
    $('#nleClipCategory').textContent = `${vid.categoryLabel.toUpperCase()} · ${vid.client.toUpperCase()}`;
    $('#nleClipTitle').textContent = vid.title;
    $('#nleClipNotes').textContent = vid.hook;
    $('#nleSpecPills').innerHTML = [
      vid.origResolution, `${vid.origFps} FPS`, `${vid.duration}s`, ...vid.tags
    ].map(t => `<span class="spec-pill">${t}</span>`).join('');
  } else {
    const gIdx = Number(btn.dataset.gidx);
    const gfx = HERO_POSTERS[gIdx];
    if (!gfx) return;
    activeNleClip = { type: 'graphic', gIdx };
    nlePreviewVideo.pause();
    nlePreviewVideo.classList.add('hidden');
    nlePreviewImg.classList.remove('hidden');
    nlePreviewImg.src = gfx.file;
    $('#nleMonitorTc').textContent = 'STILL · PLATE 0' + (gIdx + 1);
    $('#nleClipCategory').textContent = gfx.tag;
    $('#nleClipTitle').textContent = gfx.title;
    $('#nleClipNotes').textContent = 'High-resolution RedLine Café N\' Garage campaign graphic ready for print, menu boards, and paid social.';
    $('#nleSpecPills').innerHTML = ['PNG Master', 'RedLine Identity', 'Print & Social'].map(t => `<span class="spec-pill">${t}</span>`).join('');
  }
}

$('#nleOpenFullBtn')?.addEventListener('click', () => {
  if (activeNleClip.type === 'video') openVideoModal(activeNleClip.idx);
  else openGraphicModal(HERO_POSTERS, activeNleClip.gIdx);
});

// Ruler scrubbing across timeline clips
const rulerWrap = $('#nleRulerWrap');
let scrubbingRuler = false;
function scrubRulerAt(clientX) {
  const rect = rulerWrap.getBoundingClientRect();
  const pct = Math.max(2, Math.min(98, ((clientX - rect.left) / rect.width) * 100));
  nlePlayhead.style.left = `${pct}%`;
  // Pick closest V1/V2 clip by pct
  const allClips = $$('.clip-block', nleTracksEl);
  let closest = allClips[0];
  let minDiff = 999;
  allClips.forEach(c => {
    const diff = Math.abs(Number(c.dataset.pct) - pct);
    if (diff < minDiff) { minDiff = diff; closest = c; }
  });
  if (closest && !closest.classList.contains('active')) selectNleClip(closest);
}
rulerWrap?.addEventListener('mousedown', e => { scrubbingRuler = true; scrubRulerAt(e.clientX); });
window.addEventListener('mousemove', e => { if (scrubbingRuler) scrubRulerAt(e.clientX); });
window.addEventListener('mouseup', () => { scrubbingRuler = false; });

// =========================================================
// SECTION 2: REELS VAULT (FILTER + SEARCH + HOVER PLAY)
// =========================================================
let currentVideoFilter = 'all';
let currentVideoSearch = '';
let currentVideoSort = 'featured';

function getFilteredVideos() {
  let list = VIDEOS.filter(v => {
    const matchCat = currentVideoFilter === 'all' || v.category === currentVideoFilter;
    const q = currentVideoSearch.trim().toLowerCase();
    const matchSearch = !q ||
      v.title.toLowerCase().includes(q) ||
      v.client.toLowerCase().includes(q) ||
      v.hook.toLowerCase().includes(q) ||
      v.tags.some(t => t.toLowerCase().includes(q));
    return matchCat && matchSearch;
  });
  if (currentVideoSort === 'duration-desc') list.sort((a, b) => b.duration - a.duration);
  else if (currentVideoSort === 'duration-asc') list.sort((a, b) => a.duration - b.duration);
  else if (currentVideoSort === 'fps-desc') list.sort((a, b) => b.origFps - a.origFps);
  return list;
}

function renderReelsVault() {
  const grid = $('#reelsGrid');
  const items = getFilteredVideos();
  if (!items.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;padding:40px;text-align:center;color:var(--text-muted);border:1px dashed var(--border);border-radius:16px;">No reels matched your filter. Try clearing the search box.</div>`;
    return;
  }

  grid.innerHTML = items.map(v => {
    const origIdx = VIDEOS.indexOf(v);
    return `
      <article class="reel-card" data-idx="${origIdx}" tabindex="0">
        <div class="reel-media">
          <img src="${v.poster}" alt="${v.title}" loading="lazy" />
          <video muted loop playsinline preload="none" data-src="${v.webVideo}"></video>
          <div class="reel-top-hud">
            <span class="hud-chip">${formatSec(v.duration)}</span>
            <span class="hud-chip fps">${v.origFps} FPS</span>
          </div>
          <div class="reel-play-badge">▶</div>
        </div>
        <div class="reel-body">
          <span class="badge-mono">${v.categoryLabel}</span>
          <h3>${v.title}</h3>
          <p>${v.hook}</p>
          <div class="reel-tags">
            ${v.tags.map(t => `<span>${t}</span>`).join('')}
          </div>
        </div>
      </article>
    `;
  }).join('');

  $$('.reel-card', grid).forEach(card => {
    const video = $('video', card);
    const startPreview = () => {
      if (!video.src) video.src = video.dataset.src;
      card.classList.add('playing');
      video.play().catch(() => {});
    };
    const stopPreview = () => {
      card.classList.remove('playing');
      video.pause();
    };
    card.addEventListener('mouseenter', startPreview);
    card.addEventListener('mouseleave', stopPreview);
    card.addEventListener('click', () => openVideoModal(Number(card.dataset.idx)));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openVideoModal(Number(card.dataset.idx));
      }
    });
  });
}

$$('#videoFilters .filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('#videoFilters .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentVideoFilter = btn.dataset.filter;
    renderReelsVault();
  });
});
$('#videoSearch')?.addEventListener('input', e => { currentVideoSearch = e.target.value; renderReelsVault(); });
$('#videoSort')?.addEventListener('change', e => { currentVideoSort = e.target.value; renderReelsVault(); });

// =========================================================
// DIRECTOR'S SCREENING ROOM MODAL
// =========================================================
const videoModal = $('#videoModal');
const modalVideo = $('#modalVideo');
const modalPhoneFrame = $('#modalPhoneFrame');
const modalScrubber = $('#modalScrubber');
let modalVideoIdx = 0;
const SPEEDS = [0.5, 1.0, 1.25, 1.5];
let speedIdx = 1;
const RATIOS = ['9:16', '4:5', '1:1', '16:9'];
let ratioIdx = 0;

function pauseBackgroundVideos() {
  $$('video').forEach(vidEl => {
    if (vidEl !== modalVideo) vidEl.pause();
  });
}

function resumeHeroVideos() {
  $$('.stage-card video').forEach(vidEl => vidEl.play().catch(() => {}));
}

async function startModalPlayback() {
  try {
    await modalVideo.play();
  } catch {
    modalVideo.muted = true;
    updateMuteUi();
    try {
      await modalVideo.play();
    } catch {
      // User can press Play manually
    }
  }
}

function openVideoModal(idx) {
  modalVideoIdx = (idx + VIDEOS.length) % VIDEOS.length;
  const v = VIDEOS[modalVideoIdx];

  pauseBackgroundVideos();

  videoModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  modalVideo.pause();
  modalVideo.poster = v.poster;
  modalVideo.src = v.webVideo;
  modalVideo.muted = false;
  modalVideo.playbackRate = SPEEDS[speedIdx];
  modalVideo.load();

  $('#modalCurTime').textContent = '00:00';
  $('#modalDurTime').textContent = formatSec(v.duration);
  modalScrubber.value = 0;

  updateMuteUi();
  startModalPlayback();

  $('#modalCategory').textContent = `${v.categoryLabel.toUpperCase()} // ${v.client.toUpperCase()}`;
  $('#modalCounter').textContent = `${String(modalVideoIdx + 1).padStart(2, '0')} / ${String(VIDEOS.length).padStart(2, '0')}`;
  $('#modalTitle').textContent = v.title;
  $('#modalDesc').textContent = v.hook;
  $('#modalCraftList').innerHTML = v.craft.map(c => `<li>${c}</li>`).join('');
  $('#modalTelemetry').innerHTML = `
    <div class="tele-box"><span>MASTER RESOLUTION</span><strong>${v.origResolution}</strong></div>
    <div class="tele-box"><span>SOURCE FRAMERATE</span><strong>${v.origFps} FPS</strong></div>
    <div class="tele-box"><span>CUT DURATION</span><strong>${v.duration.toFixed(2)} sec</strong></div>
    <div class="tele-box"><span>ORIGINAL MASTER</span><strong>${v.origSizeMB}</strong></div>
  `;
}

function closeVideoModal() {
  videoModal.classList.add('hidden');
  modalVideo.pause();
  modalVideo.removeAttribute('src');
  modalVideo.load();
  document.body.style.overflow = '';
  resumeHeroVideos();
}

function updateMuteUi() {
  $('#modalMuteBtn').textContent = modalVideo.muted ? '🔇 MUTED' : '🔊 SOUND';
}

function toggleModalPlay() {
  if (modalVideo.paused) modalVideo.play().catch(() => {});
  else modalVideo.pause();
}

modalVideo.addEventListener('loadedmetadata', () => {
  if (modalVideo.duration) $('#modalDurTime').textContent = formatSec(modalVideo.duration);
});
modalVideo.addEventListener('click', toggleModalPlay);
modalVideo.addEventListener('play', () => {
  modalPhoneFrame.classList.remove('paused');
  $('#modalPlayPause').textContent = '❚❚ PAUSE';
});
modalVideo.addEventListener('pause', () => {
  modalPhoneFrame.classList.add('paused');
  $('#modalPlayPause').textContent = '▶ PLAY';
});
modalVideo.addEventListener('timeupdate', () => {
  if (!modalVideo.duration) return;
  modalScrubber.value = (modalVideo.currentTime / modalVideo.duration) * 100;
  $('#modalCurTime').textContent = formatSec(modalVideo.currentTime);
  $('#modalDurTime').textContent = formatSec(modalVideo.duration);
});
modalScrubber.addEventListener('input', () => {
  if (!modalVideo.duration) return;
  modalVideo.currentTime = (Number(modalScrubber.value) / 100) * modalVideo.duration;
});

$('#closeVideoModal')?.addEventListener('click', closeVideoModal);
$('#modalCenterPlay')?.addEventListener('click', toggleModalPlay);
$('#modalPlayPause')?.addEventListener('click', toggleModalPlay);
$('#modalBack3')?.addEventListener('click', () => { modalVideo.currentTime = Math.max(0, modalVideo.currentTime - 3); });
$('#modalFwd3')?.addEventListener('click', () => { modalVideo.currentTime = Math.min(modalVideo.duration || 99, modalVideo.currentTime + 3); });
$('#modalMuteBtn')?.addEventListener('click', () => { modalVideo.muted = !modalVideo.muted; updateMuteUi(); });
$('#modalRatioBtn')?.addEventListener('click', () => {
  ratioIdx = (ratioIdx + 1) % RATIOS.length;
  const r = RATIOS[ratioIdx];
  modalPhoneFrame.setAttribute('data-ratio', r);
  $('#modalRatioBtn').textContent = r;
});
$('#modalSpeedBtn')?.addEventListener('click', () => {
  speedIdx = (speedIdx + 1) % SPEEDS.length;
  modalVideo.playbackRate = SPEEDS[speedIdx];
  $('#modalSpeedBtn').textContent = `${SPEEDS[speedIdx]}x`;
});
$('#modalSafeZoneBtn')?.addEventListener('click', () => {
  const sz = $('#safeZoneOverlay');
  sz.classList.toggle('hidden');
  $('#modalSafeZoneBtn').classList.toggle('active', !sz.classList.contains('hidden'));
});
$('#modalPrevBtn')?.addEventListener('click', () => openVideoModal(modalVideoIdx - 1));
$('#modalNextBtn')?.addEventListener('click', () => openVideoModal(modalVideoIdx + 1));
videoModal?.addEventListener('click', e => { if (e.target === videoModal) closeVideoModal(); });

// =========================================================
// SECTION 3: REDLINE BRAND GRAPHICS STUDIO
// =========================================================
const graphicsSection = $('#graphics-studio');
$('#lightroomToggle')?.addEventListener('click', () => {
  const isPaper = graphicsSection.getAttribute('data-theme') === 'paper';
  graphicsSection.setAttribute('data-theme', isPaper ? 'dark' : 'paper');
  $('#lightroomLabel').textContent = isPaper ? 'SWITCH TO PAPER WHITE' : 'INVERT TO INK BLACK';
});

function renderHeroPosters() {
  const grid = $('#heroPostersGrid');
  grid.innerHTML = HERO_POSTERS.map((p, i) => `
    <div class="poster-card" data-idx="${i}">
      <img src="${p.file}" alt="${p.title}" loading="lazy" />
      <div class="poster-meta">
        <span>${p.tag}</span>
        <strong>${p.title}</strong>
      </div>
    </div>
  `).join('');

  $$('.poster-card', grid).forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -10;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 10;
      card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    card.addEventListener('click', () => openGraphicModal(HERO_POSTERS, Number(card.dataset.idx)));
  });
}

// Style Comparator
let compProduct = 'burger';
let compStyle = 0;
function updateComparator() {
  const item = COMPARATOR_DATA[compProduct][compStyle];
  $('#comparatorImg').src = item.file;
  $('#comparatorCaption').textContent = item.cap;
}
$$('#comparatorProductTabs .lab-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('#comparatorProductTabs .lab-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    compProduct = btn.dataset.product;
    updateComparator();
  });
});
$$('#comparatorStyleBtns .style-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('#comparatorStyleBtns .style-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    compStyle = Number(btn.dataset.style);
    updateComparator();
  });
});
$('#comparatorZoomBtn')?.addEventListener('click', () => {
  const list = COMPARATOR_DATA[compProduct].map((x, i) => ({
    file: x.file,
    title: x.cap,
    tag: `${compProduct.toUpperCase()} VARIANT 0${i + 1}`
  }));
  openGraphicModal(list, compStyle);
});

// Interactive "This or That?" Poll
let sandwichVotes = 82;
let dessertVotes = 60;
function renderPoll(votedSide) {
  const total = sandwichVotes + dessertVotes;
  const sPct = Math.round((sandwichVotes / total) * 100);
  const dPct = 100 - sPct;
  $('#sandwichPct').textContent = `${sPct}%`;
  $('#dessertPct').textContent = `${dPct}%`;
  $('#pollBarFill').style.width = `${sPct}%`;
  $('#pollTotalVotes').textContent = `${total} AGENCY VOTES`;
  if (votedSide) {
    $('#voteSandwichBtn').classList.toggle('voted', votedSide === 'sandwich');
    $('#voteDessertBtn').classList.toggle('voted', votedSide === 'dessert');
    $('#pollStatusMsg').textContent = `Vote locked for Team ${votedSide === 'sandwich' ? 'Sandwich' : 'Dessert'}! High-engagement interactive poll format.`;
  }
}
$('#voteSandwichBtn')?.addEventListener('click', () => { sandwichVotes++; renderPoll('sandwich'); });
$('#voteDessertBtn')?.addEventListener('click', () => { dessertVotes++; renderPoll('dessert'); });

// 27-Page Graphics Deck
let currentDeckFilter = 'all';
function renderDeck() {
  const grid = $('#deckGrid');
  const list = PDF_DECK.filter(p => currentDeckFilter === 'all' || p.cat === currentDeckFilter);
  grid.innerHTML = list.map((p, i) => `
    <div class="deck-card" data-idx="${i}">
      <span class="deck-num">#${String(p.page).padStart(2, '0')}</span>
      <img src="${p.file}" alt="${p.title}" loading="lazy" />
      <div class="deck-cap">${p.title}</div>
    </div>
  `).join('');

  $$('.deck-card', grid).forEach(card => {
    card.addEventListener('click', () => {
      const mapped = list.map(x => ({
        file: x.file,
        title: x.title,
        tag: `REDLINE DECK · PAGE ${String(x.page).padStart(2, '0')}`
      }));
      openGraphicModal(mapped, Number(card.dataset.idx));
    });
  });
}

$$('#deckFilters .filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('#deckFilters .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentDeckFilter = btn.dataset.deck;
    renderDeck();
  });
});

// Graphic Lightbox Modal
const graphicModal = $('#graphicModal');
let gfxList = [];
let gfxIdx = 0;

function openGraphicModal(list, idx) {
  gfxList = list;
  gfxIdx = (idx + list.length) % list.length;
  const item = gfxList[gfxIdx];
  graphicModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  $('#gfxModalImg').src = item.file;
  $('#gfxModalTag').textContent = `${item.tag} (${gfxIdx + 1}/${gfxList.length})`;
  $('#gfxModalTitle').textContent = item.title;
}

function closeGraphicModal() {
  graphicModal.classList.add('hidden');
  document.body.style.overflow = '';
}
$('#closeGfxModal')?.addEventListener('click', closeGraphicModal);
$('#gfxPrevBtn')?.addEventListener('click', () => openGraphicModal(gfxList, gfxIdx - 1));
$('#gfxNextBtn')?.addEventListener('click', () => openGraphicModal(gfxList, gfxIdx + 1));
graphicModal?.addEventListener('click', e => { if (e.target === graphicModal) closeGraphicModal(); });

// =========================================================
// SECTION 4: VERIFIED CV ROLES
// =========================================================
function renderCV() {
  $('#cvList').innerHTML = CV_ROLES.map(r => `
    <div class="cv-card">
      <div class="cv-period">${r.period}</div>
      <div class="cv-role">
        <h4>${r.title}</h4>
        <span class="cv-org">${r.org}</span>
        <p>${r.desc}</p>
      </div>
    </div>
  `).join('');
}

// =========================================================
// SECTION 5: PRICING PACKAGES & CLIENT BRIEF BUILDER
// =========================================================
const PRICING_PLANS = {
  'business-core': {
    name: 'Business Shoot — Content Core',
    price: '₹20,000 / month',
    scopes: ['reels', 'graphics']
  },
  'business-full': {
    name: 'Full Business Social (Shoot + Ads + SEO + Inbox)',
    price: '₹35,000 / month',
    scopes: ['reels', 'graphics', 'growth']
  },
  'personal-brand': {
    name: 'Personal Branding (Shoot + Script + Edit)',
    price: '₹35,000 – ₹40,000 / month',
    scopes: ['personal']
  }
};

let selectedPlanKey = 'business-core';
const selectedScopes = new Set(['reels', 'graphics']);
let selectedTurnaround = 'Monthly Retainer (Scheduled Shoot + Weekly Drops)';

const SCOPE_LABELS = {
  reels: '• 12 High-Retention Reels + On-Site Business Shoot (grading, SFX & captions)',
  graphics: '• 4 Brand Carousels / Posters (RedLine-grade key visuals & social polls)',
  growth: '• Full Business Social Media (Meta Ads + SEO + Instagram Inbox / DM Handling)',
  personal: '• Personal Branding Suite (End-to-End Shooting + Trend Scripting + Retention Editing)'
};

function syncScopeButtonsUI() {
  $$('#scopeToggles .scope-chip').forEach(btn => {
    btn.classList.toggle('active', selectedScopes.has(btn.dataset.scope));
  });
}

function updateBriefPreview() {
  const brand = $('#clientBrandInput').value.trim() || '[Your Brand / Founder Name]';
  const plan = PRICING_PLANS[selectedPlanKey];
  const lines = Array.from(selectedScopes).map(k => SCOPE_LABELS[k]);
  const text = [
    `CREATIVE RETAINER BRIEF — WeC (JASHAN JINDAL)`,
    `================================================`,
    `Client / Brand : ${brand}`,
    `Selected Plan  : ${plan.name} (${plan.price})`,
    `Cadence        : ${selectedTurnaround}`,
    `Direct Contact : +91 7023782239 | jashanjindal234@gmail.com`,
    ``,
    `Included Deliverables:`,
    lines.length ? lines.join('\n') : '• (Select at least one deliverable above)',
    ``,
    `Workflow:`,
    `01. Trend & Hook Strategy → 02. Shoot / Cut / Graphics → 03. Growth & Delivery`
  ].join('\n');
  $('#briefPreview').textContent = text;
  const waBtn = $('#sendWaBtn');
  const emailBtn = $('#sendEmailBtn');
  if (waBtn) waBtn.href = `https://wa.me/917023782239?text=${encodeURIComponent(text)}`;
  if (emailBtn) emailBtn.href = `mailto:jashanjindal234@gmail.com?subject=${encodeURIComponent(`WeC Brief (${plan.price}) — ${brand}`)}&body=${encodeURIComponent(text)}`;
}

$$('#pricingGrid .price-card').forEach(card => {
  card.addEventListener('click', () => {
    selectedPlanKey = card.dataset.plan;
    $$('#pricingGrid .price-card').forEach(c => {
      const isAct = c === card;
      c.classList.toggle('active', isAct);
      const cta = $('.price-cta', c);
      if (cta) cta.textContent = isAct ? 'SELECTED PLAN ✓' : 'SELECT THIS PLAN →';
    });
    selectedScopes.clear();
    PRICING_PLANS[selectedPlanKey].scopes.forEach(s => selectedScopes.add(s));
    syncScopeButtonsUI();
    updateBriefPreview();
  });
});

$$('#scopeToggles .scope-chip').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.scope;
    if (selectedScopes.has(key)) selectedScopes.delete(key);
    else selectedScopes.add(key);
    syncScopeButtonsUI();
    updateBriefPreview();
  });
});

$$('#turnaroundRow .turn-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('#turnaroundRow .turn-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedTurnaround = btn.dataset.turn;
    updateBriefPreview();
  });
});

$('#clientBrandInput')?.addEventListener('input', updateBriefPreview);

$('#copyBriefBtn')?.addEventListener('click', () => {
  navigator.clipboard?.writeText($('#briefPreview').textContent).then(() => {
    $('#copyBriefText').textContent = '✓ COPIED TO CLIPBOARD!';
    setTimeout(() => { $('#copyBriefText').textContent = 'COPY BRIEF TO CLIPBOARD'; }, 2200);
  });
});

$('#downloadBriefBtn')?.addEventListener('click', () => {
  const blob = new Blob([$('#briefPreview').textContent], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'WeC-Creative-Brief.txt';
  a.click();
});

// =========================================================
// GLOBAL KEYBOARD SHORTCUTS
// =========================================================
window.addEventListener('keydown', e => {
  if (!videoModal.classList.contains('hidden')) {
    if (e.key === 'Escape') closeVideoModal();
    else if (e.key === ' ') { e.preventDefault(); toggleModalPlay(); }
    else if (e.key === 'ArrowRight') openVideoModal(modalVideoIdx + 1);
    else if (e.key === 'ArrowLeft') openVideoModal(modalVideoIdx - 1);
    else if (e.key.toLowerCase() === 'm') { modalVideo.muted = !modalVideo.muted; updateMuteUi(); }
    else if (e.key.toLowerCase() === 'z') $('#modalSafeZoneBtn')?.click();
    return;
  }
  if (!graphicModal.classList.contains('hidden')) {
    if (e.key === 'Escape') closeGraphicModal();
    else if (e.key === 'ArrowRight') openGraphicModal(gfxList, gfxIdx + 1);
    else if (e.key === 'ArrowLeft') openGraphicModal(gfxList, gfxIdx - 1);
    return;
  }
  if (e.key === ' ' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'BUTTON') {
    e.preventDefault();
    openVideoModal(0);
  }
});

// =========================================================
// INIT
// =========================================================
renderTimeline();
renderReelsVault();
renderHeroPosters();
renderDeck();
renderCV();
updateBriefPreview();
