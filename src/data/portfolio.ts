export interface FlagshipProject {
  id: string;
  index: string;
  name: string;
  tagline: string;
  period: string;
  role: string;
  liveUrl?: string;
  repoUrl: string;
  previewImage: string;
  metrics: Array<{ label: string; value: string }>;
  stack: string[];
  bullets: string[];
  architectureNote: string;
}

export interface VentureOrClient {
  id: string;
  badge: string;
  category: 'Venture' | 'Freelance Client';
  name: string;
  period: string;
  liveUrl?: string;
  summary: string;
  impact: string;
  stack: string[];
  videoSrc?: string;
  posterPhoto?: string;
}

export interface PhotoCapture {
  id: string;
  src: string;
  title: string;
  place: string;
  date?: string;
  caption: string;
  alt: string;
  bw?: boolean;
}

export interface CredentialItem {
  title: string;
  issuer: string;
  date: string;
  category: 'Cloud' | 'Engineering' | 'Hackathon' | 'Leadership';
}

export const PROFILE = {
  name: 'Nikhil Rawat',
  title: 'AI Systems Engineer & Freelance Builder',
  subtitle: 'Architecting multi-client AI platforms, computer vision engines, automated digital commerce, production client websites, and mountain photography.',
  location: 'Indirapuram, Ghaziabad',
  hometown: 'Ranikhet, Uttarakhand',
  coordinates: '28.6692 N / 77.4538 E',
  email: 'nikhil2005114@gmail.com',
  phone: '+91-8700113731',
  education: {
    degree: 'B.Tech in Computer Science & Engineering (AKTU)',
    institution: 'ABES Engineering College, Ghaziabad',
    period: '2024 to 2028',
    school12: 'Modern School, Vaishali (CBSE Class XII, 2024 · 69.4%)',
    school10: 'Modern School, Vaishali (CBSE Class X, 2022 · 85.2%)',
  },
  links: {
    github: 'https://github.com/nikhilrawat2005',
    linkedin: 'https://linkedin.com/in/nikhilrawat-dev',
    leetcode: 'https://leetcode.com/u/nikhilrawat_dev',
    instaPhoto: 'https://www.instagram.com/nikhil_through_lens/?next=%2F',
  },
  portrait: './assets/media/nikhil-mountain-hero.webp',
  mountainHero: './assets/media/nikhil-mountain-hero.webp',
  heroMountain: './assets/photos/IMG_20260131_174910606.jpg',
};

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'bob',
    index: '01',
    name: 'BoB (Bob & Builder)',
    tagline: 'Distributed Personal AI OS & Multi-Client Engineering Workstation',
    period: 'Aug 2026 to Dec 2026',
    role: 'Architect & Sole Developer',
    liveUrl: 'https://bob-jade-tau.vercel.app',
    repoUrl: 'https://github.com/nikhilrawat2005/BoB',
    previewImage: './assets/media/bob.png',
    metrics: [
      { label: 'Uptime', value: '99.9%' },
      { label: 'Manual Audit Cut', value: '75%' },
      { label: 'Diagnostics Speed', value: '+65%' },
      { label: 'Compute Runners', value: '11 x 16GB' },
    ],
    stack: ['Node.js', 'Express', 'React 19', 'Electron 35', 'Expo RN', 'Firebase', 'Supabase', 'GitHub Actions'],
    bullets: [
      'Engineered a dual-brain Node.js/Express AI backend with 3-block OpenRouter/Gemini key bags and Firestore/Cloudinary vault, achieving 99.9% uptime.',
      'Offloaded heavy compute to 11 GitHub Actions 16 GB runners (Playwright QA, Obscura headless browser, Graphify AST mapper, FFmpeg/yt-dlp Reel Web).',
      'Unified Web SPA, Expo Android/iOS companion (native Share-Intent), and Windows Electron 35 workstation under a single auth & sync pipeline.',
    ],
    architectureNote: 'Serverless API -> 3-Block Key Router -> 16GB GitHub Actions Runners -> Authenticated SHA-256 Webhooks',
  },
  {
    id: 'findme',
    index: '02',
    name: 'Find Me',
    tagline: 'Calibrated AI Face Recognition Search & Event Ingestion Engine',
    period: 'Sep 2026 to Oct 2026',
    role: 'ML Pipeline & Backend Engineer',
    repoUrl: 'https://github.com/nikhilrawat2005/Find-Me',
    previewImage: './assets/media/findme-live.webp',
    metrics: [
      { label: 'Precision', value: '98.5%+' },
      { label: 'Photos Indexed', value: '5,000+' },
      { label: 'False Positives Cut', value: '92%' },
      { label: 'Sorting Time Cut', value: '65%' },
    ],
    stack: ['Python', 'FastAPI', 'InsightFace ArcFace', 'FAISS', 'OpenCV', 'Google Drive API', 'SQLite'],
    bullets: [
      'Built an ArcFace 512-D + FAISS vector search engine indexing 5,000+ event photos across dark stage and crowd conditions with >98.5% precision.',
      'Eliminated false positives by 92% via pairwise cosine outlier purging (<0.35), foreground bounding-box isolation, and dynamic crowd thresholds (>=0.45).',
      'Automated recursive Google Drive photo crawling, section-aware renaming, and incremental delta sync into FAISS and SQLite.',
    ],
    architectureNote: 'Drive Crawler -> ArcFace 512-D Embeddings -> FAISS Index -> Multi-Angle Consensus & Crowd Guard',
  },
  {
    id: 'bloom',
    index: '03',
    name: 'Bloom',
    tagline: 'AI Opportunity Intelligence & Career Acceleration Platform',
    period: 'Jul 2026 to Oct 2026',
    role: 'Full-Stack & Security Engineer',
    liveUrl: 'https://bloom-weld-three.vercel.app',
    repoUrl: 'https://github.com/nikhilrawat2005/Bloom',
    previewImage: './assets/media/nexora.png',
    metrics: [
      { label: 'Dead Links Purged', value: '98%' },
      { label: 'Curated Listings', value: '400+' },
      { label: 'Search Time Cut', value: '50%' },
      { label: 'User Retention', value: '+40%' },
    ],
    stack: ['Next.js 16', 'TypeScript', 'React 19', 'Tailwind v4', 'Firebase Firestore', 'Cloudinary', 'Groq + OpenRouter'],
    bullets: [
      'Architected 11+ domain scrapers (Devpost, Unstop, Internshala, Fellowships, Grants) with 12-hour expiry sweeps eliminating 98% of dead links.',
      'Built a multi-factor eligibility matching engine, 14 interactive career roadmaps, PDFKit ATS resume analyzer, and isolated Cloudinary Document Wallet.',
      'Hardened endpoints with default-deny Firestore rules, SSRF IP/DNS guards, prompt injection filters, and a node-cron deadline email service.',
    ],
    architectureNote: '11 Domain Scrapers -> Groq/OpenRouter Failover -> Eligibility Matcher -> Default-Deny Firestore + Cron Alerts',
  },
];

export const VENTURES_AND_FREELANCE: VentureOrClient[] = [
  {
    id: 'pookie-wishes',
    badge: 'PERSONAL VENTURE // DIGITAL BUSINESS',
    category: 'Venture',
    name: 'Pookie Wishes',
    period: '2026 Live Business',
    liveUrl: 'https://pookie-wishes.vercel.app',
    summary:
      'End-to-end digital surprises commerce platform where customers purchase interactive micro-experiences (11 custom vibes: Celestial 3D, Harry Potter, Hello Kitty, Among Us, Ninja Arcade, Anniversary Timeline), upload personal memories, and lock them behind a gift-box password gate.',
    impact: 'Automated Razorpay checkout -> Cloudinary photo personalization -> EmailJS delivery & Admin Console',
    stack: ['Vanilla JS', 'Python Serverless', 'Razorpay', 'Firebase Firestore', 'Cloudinary', 'EmailJS'],
    posterPhoto: './assets/media/pookiewishes.png',
  },
  {
    id: 'yagya',
    badge: 'FREELANCE CLIENT 01 // D2C E-COMMERCE',
    category: 'Freelance Client',
    name: 'Yagya Foods',
    period: 'Nov 2026 to Dec 2026',
    liveUrl: 'https://yagyafoods.com',
    summary:
      'Artisan organic superfoods D2C storefront engineered around single-source product provenance, batch transparency, cart/checkout flows, and unified Supabase + Firebase data architecture.',
    impact: '+35% customer engagement and -40% catalog load time in production',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Firebase', 'Zustand', 'Motion + Lenis'],
    posterPhoto: './assets/media/yagya.png',
  },
  {
    id: 'falcon-tour',
    badge: 'FREELANCE CLIENT 02 // TRAVEL & SEO',
    category: 'Freelance Client',
    name: 'The Falcon Tour',
    period: 'Jul 2026 to Oct 2026',
    liveUrl: 'https://thefalcontour.com',
    summary:
      'Conversion-focused adventure travel platform covering Kashmir, Ladakh, Himachal, Kerala, and international circuits across 70+ curated package pages, interactive Leaflet maps, and Schema.org structured SEO.',
    impact: '+40% user engagement and +35% organic search traffic across 70+ package pages',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Leaflet.js', 'Motion.js', 'Swiper.js', 'Technical SEO', 'Vercel'],
    posterPhoto: './assets/media/thefalcontour.png',
  },
  {
    id: 'abracore',
    badge: 'FREELANCE CLIENT 03 // ENTERPRISE B2B',
    category: 'Freelance Client',
    name: 'Abracore Global Pvt. Ltd.',
    period: 'Dec 2026',
    liveUrl: 'https://abracoreglobal.com',
    summary:
      'Corporate safety consulting and industrial training platform across 9 heavy-industry verticals with 4-layer anti-spam lead capture, ABR-YYYY-XXXX public enquiry tracker, Hostinger dual-SMTP email logs, and authenticated admin portal.',
    impact: 'Full lead lifecycle automation (Supabase PostgreSQL + Firebase Auth + GSAP/Lenis + SEO/GEO retainer)',
    stack: ['React 19', 'TypeScript', 'Vite 8', 'GSAP + Lenis', 'Supabase PostgreSQL', 'Firebase Auth', 'Nodemailer'],
    posterPhoto: './assets/media/abracoreglobal.png',
  },
];

export const FEATURED_PHOTOS: PhotoCapture[] = [
  {
    id: 'mountain-dusk',
    src: './assets/photos/IMG_20260131_174910606.jpg',
    title: 'The Mountain at Dusk',
    place: 'Ranikhet, Uttarakhand',
    date: '31 Jan 2026',
    caption: 'The valley stretched endlessly beneath the moon. Snow peaks catching the last amber signal.',
    alt: 'Himalayan mountain ridgelines glowing in evening dusk under a bright moon',
  },
  {
    id: 'midnight-lamp',
    src: './assets/photos/1000086173.jpg.jpeg',
    title: 'The Quiet Hours',
    place: 'Ghaziabad Streets',
    date: '14 Feb 2026',
    caption: 'In darkness, even the smallest light becomes noticeable. A perspective we rarely notice during the day.',
    alt: 'Quiet road at midnight under streetlights',
  },
  {
    id: 'prayer-flags',
    src: './assets/photos/IMG_20260131_141736567.jpg',
    title: 'Prayer Flags & Peaks',
    place: 'Uttarakhand',
    date: '31 Jan 2026',
    caption: 'Prayer flags danced with the wind while snow-covered peaks stood calm beyond the horizon.',
    alt: 'Colorful Himalayan prayer flags against distant snow ridges',
  },
  {
    id: 'faqir-chand',
    src: './assets/photos/1000165039_jpg.webp',
    title: 'Faqir Chand Book Store',
    place: 'Khan Market, Delhi',
    caption: 'Old wooden shelves, green creepers, and decades of ink surviving a hurried city.',
    alt: 'Classic Faqir Chand bookstore exterior framed by green foliage',
  },
  {
    id: 'metro-mural',
    src: './assets/photos/1000165021_jpg.webp',
    title: 'Metro ka Mural',
    place: 'Delhi',
    caption: 'Colourful painted mural of two faces on a metro station pillar.',
    alt: 'Colourful painted mural of two faces on a metro station pillar',
  },
  {
    id: 'lone-traveller',
    src: './assets/photos/IMG_20260130_174343405_HDR_AE (1).jpg',
    title: 'The Lone Traveller',
    place: 'Uttarakhand',
    date: '30 Jan 2026',
    caption: 'A traveller who did not search for a map, because he wanted his own path.',
    alt: 'Winding Himalayan ridge trail heading into dusk',
  },
  {
    id: 'pyaas-bw',
    src: './assets/photos/20260325_173931176.webp',
    title: 'Pyaas',
    place: 'Delhi',
    bw: true,
    caption: 'Quiet reflection captured in monochrome stillness.',
    alt: 'Monochrome reflection of a stray dog drinking from a street puddle',
  },
  {
    id: 'imaarat-bw',
    src: './assets/photos/20260330_154104959.webp',
    title: 'Imaarat',
    place: 'Delhi',
    bw: true,
    caption: 'Brutalist concrete geometry with a solitary bird cutting the sky.',
    alt: 'Black and white brutalist concrete facade with bird overhead',
  },
];

export interface ShowcaseArtifact3D {
  id: string;
  label: string;
  category: string;
  title: string;
  subtitle: string;
  texture: string;
  accent: string;
  targetSection: string;
}

export const SHOWCASE_ARTIFACTS_3D: ShowcaseArtifact3D[] = [
  {
    id: 'portrait',
    label: 'Peak Top',
    category: '00 // CREATOR & BUILDER',
    title: 'Nikhil Rawat',
    subtitle: 'AI Systems Engineer, Freelance Builder & Ranikhet Lens',
    texture: './assets/media/nikhil-mountain-hero.webp',
    accent: '#E8521A',
    targetSection: 'act-prologue',
  },
  {
    id: 'bob',
    label: 'BoB OS',
    category: '01 // FLAGSHIP AI OS',
    title: 'BoB (Bob & Builder)',
    subtitle: '3 Clients · 11 x 16GB Runners · 99.9% Uptime',
    texture: './assets/media/bob.png',
    accent: '#E8521A',
    targetSection: 'act-work',
  },
  {
    id: 'findme',
    label: 'Find Me',
    category: '01 // COMPUTER VISION',
    title: 'Find Me ArcFace Engine',
    subtitle: '5,000+ Indexed Photos · 98.5%+ Precision · FAISS',
    texture: './assets/media/findme-live.webp',
    accent: '#E8521A',
    targetSection: 'act-work',
  },
  {
    id: 'bloom',
    label: 'Bloom',
    category: '01 // OPPORTUNITY ATLAS',
    title: 'Bloom Career Platform',
    subtitle: '400+ Live Listings · 11 Domain Scrapers',
    texture: './assets/media/nexora.png',
    accent: '#E8521A',
    targetSection: 'act-work',
  },
  {
    id: 'pookie',
    label: 'Pookie Wishes',
    category: '02 // DIGITAL BUSINESS',
    title: 'Pookie Wishes Commerce',
    subtitle: 'Automated Custom Gift Reels · Razorpay & Shiprocket',
    texture: './assets/media/pookiewishes.png',
    accent: '#E8521A',
    targetSection: 'act-work',
  },
  {
    id: 'yagya',
    label: 'Yagya Foods',
    category: '02 // CLIENT 01',
    title: 'Yagya Foods',
    subtitle: '35 Artisan Selections · D2C Storefront',
    texture: './assets/media/yagya.png',
    accent: '#E8521A',
    targetSection: 'act-work',
  },
  {
    id: 'falcon',
    label: 'Falcon Tour',
    category: '02 // CLIENT 02',
    title: 'The Falcon Tour',
    subtitle: 'Next.js 16 Travel Platform · 35+ Destinations',
    texture: './assets/media/thefalcontour.png',
    accent: '#E8521A',
    targetSection: 'act-work',
  },
  {
    id: 'abracore',
    label: 'Abracore',
    category: '02 // CLIENT 03',
    title: 'Abracore Global Pvt. Ltd.',
    subtitle: 'Enterprise HSE Advisory · 18 Services · CRM Backend',
    texture: './assets/media/abracoreglobal.png',
    accent: '#E8521A',
    targetSection: 'act-work',
  },
  {
    id: 'eksathi',
    label: 'Ek Sathi',
    category: '03 // PLATFORM',
    title: 'Ek Sathi',
    subtitle: 'Community & Companion Platform',
    texture: './assets/media/ek-sathi.png',
    accent: '#E8521A',
    targetSection: 'act-work',
  },
  {
    id: 'pyaas',
    label: 'Pyaas',
    category: '03 // INITIATIVE',
    title: 'Pyaas',
    subtitle: 'Editorial Web Experience',
    texture: './assets/media/pyaas.png',
    accent: '#E8521A',
    targetSection: 'act-work',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  { title: 'AWS Academy Graduate: Cloud Architecting', issuer: 'Amazon Web Services (AWS)', date: 'Nov 2026', category: 'Cloud' },
  { title: 'AWS Academy Graduate: Cloud Foundations', issuer: 'Amazon Web Services (AWS)', date: 'Dec 2025', category: 'Cloud' },
  { title: 'Exploratory Data Analysis (Silver Category)', issuer: 'NASSCOM FutureSkills Prime (MeitY)', date: 'Oct 2026', category: 'Engineering' },
  { title: 'Deloitte Technology Job Simulation', issuer: 'Deloitte (Forage)', date: 'Oct 2026', category: 'Engineering' },
  { title: 'ABTalks ViCoDathon 2026 Finalist', issuer: 'ABTalks Engineering Track', date: 'Aug 2026', category: 'Hackathon' },
  { title: 'Viksit Bharat Young Leaders Dialogue (VBYLD)', issuer: 'Ministry of Youth Affairs, India', date: '2027', category: 'Leadership' },
];

export const TECHNICAL_SKILLS = [
  { group: 'Frontend & 3D', items: ['Next.js 16', 'React 19', 'TypeScript', 'Three.js / R3F', 'GSAP / ScrollTrigger', 'Lenis Smooth Scroll', 'Tailwind CSS v4', 'Expo React Native', 'Electron 35'] },
  { group: 'AI & Computer Vision', items: ['OpenRouter Dual Pool', 'Gemini 30-Key Router', 'InsightFace ArcFace 512-D', 'FAISS Vector Index', 'OpenCV', 'Graphify AST', 'Headroom MCP', 'Obscura Headless'] },
  { group: 'Backend & APIs', items: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'Razorpay Webhooks', 'Hostinger Dual-SMTP', 'PDFKit / XLSX Vault', 'CRON Automations'] },
  { group: 'Cloud, Security & Tools', items: ['Firebase Auth & Firestore', 'Supabase PostgreSQL', 'GitHub Actions (11 x 16GB)', 'AWS Cloud Architecting', 'Docker (PentAGI Lab)', 'Vercel', 'Cloudinary', 'Playwright QA'] },
];

export interface HonorItem {
  title: string;
  role: string;
  detail: string;
  year: string;
  icon: 'cloud' | 'database' | 'trophy' | 'briefcase' | 'shield' | 'sparkles' | 'linkedin';
  href?: string;
  badgeImg?: string;
}

export const HONORS_LEDGER: HonorItem[] = [
  {
    title: 'AWS Academy',
    role: 'Cloud Architecting',
    detail: 'Graduated verified AWS Academy Cloud Architecting architectural track.',
    year: '2026',
    icon: 'cloud',
    href: './assets/certificates/aws-cloud-architecting.pdf',
    badgeImg: './assets/certificates/aws-certificate.png',
  },
  {
    title: 'NASSCOM',
    role: 'Data Engineering (Silver)',
    detail: 'Exploratory Data Analysis Silver Category certified under MeitY FutureSkills Prime.',
    year: '2026',
    icon: 'database',
    href: './assets/certificates/cert-1.pdf',
  },
  {
    title: 'ABTalks',
    role: 'ViCoDathon Finalist',
    detail: 'Selected finalist in ABTalks 2026 competitive engineering hackathon.',
    year: '2026',
    icon: 'trophy',
    href: './assets/certificates/cert-2.pdf',
  },
  {
    title: 'Deloitte',
    role: 'Tech Simulation',
    detail: 'Completed Deloitte Australia & Global Technology enterprise engineering simulation.',
    year: '2026',
    icon: 'briefcase',
    href: './assets/certificates/deloitte-simulation.pdf',
  },
  {
    title: 'AWS Foundations',
    role: 'Cloud Infrastructure',
    detail: 'Verified AWS Academy Cloud Foundations core infrastructure certification.',
    year: '2025',
    icon: 'shield',
    href: './assets/certificates/cert-3.pdf',
  },
  {
    title: 'VBYLD',
    role: 'Young Leaders',
    detail: 'Represented in Viksit Bharat Young Leaders Dialogue (Ministry of Youth Affairs).',
    year: '2027',
    icon: 'sparkles',
    href: 'https://lnkd.in/p/gZ3UGGX8',
  },
  {
    title: 'LinkedIn Highlight',
    role: 'Achievement Post',
    detail: 'Verified engineering milestone & recognition shared on LinkedIn.',
    year: '2026',
    icon: 'linkedin',
    href: 'https://lnkd.in/p/gRJEguZw',
  },
];

// Interleaved for 7-column pinboard (33 photos): no B&W adjacent to B&W, no Mountain adjacent to Mountain
export const PINBOARD_PHOTOS: string[] = [
  './assets/photos/IMG_20260131_174910606.jpg',             // 0: Mountain
  './assets/photos/5.webp',                               // 1: B&W
  './assets/photos/IMG_20260131_141736567.jpg',             // 2: Mountain
  './assets/photos/1000165039_jpg.webp',                  // 3: Urban
  './assets/photos/IMG_20260130_174343405_HDR_AE (1).jpg', // 4: Mountain
  './assets/photos/1000086173.jpg.jpeg',                  // 5: Urban
  './assets/photos/20260330_154104959.webp',              // 6: B&W
  './assets/photos/1000165021_jpg.webp',                  // 7: Urban
  './assets/photos/IMG_20260130_174202243_HDR_AE.jpg',    // 8: Mountain
  './assets/photos/20251206_111444886_2.webp',            // 9: Urban
  './assets/photos/IMG_20260130_171157653.jpg',             // 10: Mountain
  './assets/photos/20251230_121916120_6.webp',            // 11: Urban
  './assets/photos/IMG_20260130_174433512.jpg',             // 12: Mountain
  './assets/photos/20260329_061127620_1.webp',            // 13: Urban
  './assets/photos/20260325_173659294.webp',              // 14: B&W
  './assets/photos/1000165014.jpg.jpeg',                  // 15: Urban
  './assets/photos/IMG_20260131_125743724.jpg',             // 16: Mountain
  './assets/photos/1000165020.jpg.jpeg',                  // 17: Urban
  './assets/photos/IMG_20260131_151851217.jpg',             // 18: Mountain
  './assets/photos/4.jpeg',                               // 19: Urban
  './assets/photos/IMG_20260131_174018546.jpg',             // 20: Mountain
  './assets/photos/IMG_20251210_094951464 (1).jpg',         // 21: Urban
  './assets/photos/20260325_173931176.webp',              // 22: B&W
  './assets/photos/IMG_20251214_102233003 (1).jpg',         // 23: Urban
  './assets/photos/IMG_20260131_175323926 (1).jpg',         // 24: Mountain
  './assets/photos/IMG_20260111_150001299 (1).jpg',         // 25: Urban
  './assets/photos/IMG_20260203_123321156 (2).jpg',         // 26: Mountain
  './assets/photos/IMG_20260113_115008491 (2).jpg',         // 27: Urban
  './assets/photos/IMG_20260118_120955768.jpg',             // 28: Urban
  './assets/photos/IMG_20260306_192604401 (1).jpg',         // 29: Urban
  './assets/photos/20260327_070727328.webp',              // 30: B&W
  './assets/photos/IMG_20260331_184654828.jpg',             // 31: Urban
  './assets/photos/20260327_070927995.webp',              // 32: B&W
];

export async function loadScriptGlobal<T>(src: string, globalKey: string): Promise<T | null> {
  const win = window as unknown as Record<string, unknown>;
  if (win[globalKey]) return win[globalKey] as T;

  return new Promise((resolve) => {
    const existing = document.querySelector(`script[data-src="${src}"]`);
    if (existing) {
      const check = () => resolve((win[globalKey] as T) || null);
      existing.addEventListener('load', check, { once: true });
      existing.addEventListener('error', () => resolve(null), { once: true });
      return;
    }
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.dataset.src = src;
    s.onload = () => resolve((win[globalKey] as T) || null);
    s.onerror = () => resolve(null);
    document.head.appendChild(s);
  });
}
