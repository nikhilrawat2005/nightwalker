import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Briefcase,
  Camera,
  Cloud,
  Database,
  ExternalLink,
  Linkedin,
  ShieldCheck,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  FEATURED_PHOTOS,
  HONORS_LEDGER,
  loadScriptGlobal,
  PINBOARD_PHOTOS,
  PROFILE,
  type HonorItem,
  type PhotoCapture,
} from '../../data/portfolio';

function HonorIcon({ icon }: { icon: HonorItem['icon'] }) {
  const cls = 'w-4 h-4';
  switch (icon) {
    case 'cloud':
      return <Cloud className={cls} />;
    case 'database':
      return <Database className={cls} />;
    case 'trophy':
      return <Trophy className={cls} />;
    case 'briefcase':
      return <Briefcase className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'linkedin':
      return <Linkedin className={cls} />;
    default:
      return <Sparkles className={cls} />;
  }
}

// Subtle organic pinboard tilts without forcing uniform aspect ratios
const PINBOARD_TILTS = [-2.6, 2.1, -1.7, 2.8, -2.2, 1.8, -3.0, 2.4];

export function LensChapter() {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [allPhotosOpen, setAllPhotosOpen] = useState(false);
  const [allPhotos, setAllPhotos] = useState<PhotoCapture[]>(FEATURED_PHOTOS);

  const handleOpenAllPhotos = async () => {
    setAllPhotosOpen(true);
    const loaded = await loadScriptGlobal<{
      items?: Array<{ img: string; title: string; place?: string; date?: string; caption?: string; alt?: string; bw?: boolean }>;
    }>('./js/photos.js', 'GALLERY');
    if (loaded?.items?.length) {
      setAllPhotos(
        loaded.items.map((item, idx) => ({
          id: `full_${idx}`,
          src: item.img.startsWith('./') ? item.img : `./${item.img}`,
          title: item.title,
          place: item.place || 'Archive',
          date: item.date,
          caption: item.caption || '',
          alt: item.alt || item.title,
          bw: item.bw,
        }))
      );
    }
  };

  return (
    <section
      id="act-lens"
      className="relative py-16 lg:py-24 bg-[#080709] border-t border-[#1F121A] overflow-x-clip"
    >
      {/* Part 1: Compact Certificates & Achievements with Icons */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#A69FA4]">
              // 04 // CERTIFICATES &amp; ACHIEVEMENTS
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#F4F3EE] tracking-tight">
              Certificates &amp; Achievements
            </h2>
          </div>
          <span className="font-mono-tech text-xs text-[#5C4B54]">({HONORS_LEDGER.length})</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {HONORS_LEDGER.map((row, idx) => (
            <motion.a
              key={row.title}
              href={row.href || '#'}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className="group cursor-pointer rounded-xl border border-[#2C1824] bg-[#110C10] p-4 flex items-start gap-3.5 hover:border-[#C8E61E]/70 hover:bg-[#170F15] transition-colors"
            >
              {/* Icon or Certificate Badge Thumbnail */}
              <div className="w-10 h-10 rounded-lg bg-[#080709] border border-[#2C1824] flex items-center justify-center text-[#C8E61E] shrink-0 overflow-hidden">
                {row.badgeImg ? (
                  <img
                    src={row.badgeImg}
                    alt={`${row.title} badge`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <HonorIcon icon={row.icon} />
                )}
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display font-bold text-sm text-[#F4F3EE] truncate">
                    {row.title}
                  </h3>
                  <span className="font-mono-tech text-[10px] text-[#A69FA4] shrink-0">
                    {row.year}
                  </span>
                </div>
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#C8E61E] truncate">
                  {row.role}
                </p>
                <p className="text-xs text-[#A69FA4] line-clamp-2">{row.detail}</p>
              </div>

              <ArrowUpRight className="w-3.5 h-3.5 text-[#5C4B54] group-hover:text-[#C8E61E] shrink-0 mt-0.5 transition-colors" />
            </motion.a>
          ))}
        </div>
      </div>

      {/* Smooth Transition Header into Captured Between Code & Dawn */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 mb-10"
      >
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#C8E61E]/50 to-transparent mb-12" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#C8E61E]">
              // 05 // PHOTOGRAPHY
            </span>
            <h3 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl text-[#F4F3EE] tracking-tight leading-[0.95]">
              Captured Between Code &amp;{' '}
              <span className="font-editorial italic font-normal text-[#C8E61E]">Dawn.</span>
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleOpenAllPhotos}
              className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C8E61E] text-[#080709] font-bold text-xs hover:bg-[#d8f536] transition-colors"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Open Full Light Table</span>
            </button>
            <a
              href={PROFILE.links.instaPhoto}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#2C1824] text-xs font-mono-tech text-[#F4F3EE] hover:border-[#C8E61E] transition-colors"
            >
              <span>@nikhil_through_lens</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </motion.div>

      {/* Full-Viewport Natural-Shape Pinboard (Zero Text, Natural Colors, Tight Gaps) */}
      <div className="max-w-[96rem] mx-auto px-3 sm:px-5">
        <div className="relative rounded-2xl border border-[#2C1824] bg-[#080709] p-3 sm:p-5 shadow-2xl overflow-hidden">
          <div className="columns-3 sm:columns-5 lg:columns-7 xl:columns-9 gap-2 sm:gap-2.5 space-y-2 sm:space-y-2.5">
            {PINBOARD_PHOTOS.map((src, idx) => {
              const rot = PINBOARD_TILTS[idx % PINBOARD_TILTS.length];
              return (
                <motion.button
                  key={`${src}_${idx}`}
                  type="button"
                  onClick={() => setLightboxSrc(src)}
                  aria-label={`View pinned photograph ${idx + 1}`}
                  initial={{ opacity: 0, scale: 0.9, rotate: rot * 1.4 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: rot }}
                  whileHover={{ scale: 1.08, rotate: 0, zIndex: 30 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 22,
                    delay: (idx % 6) * 0.02,
                  }}
                  className="cursor-pointer relative block w-full break-inside-avoid p-1 bg-[#F4F3EE] shadow-[0_10px_24px_rgba(0,0,0,0.8)] rounded-[2px]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#5E1A3E] border border-[#F4F3EE]/80 shadow"
                  />
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto block"
                  />
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Photo Lightbox Modal */}
      {lightboxSrc && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxSrc(null)}
          className="fixed inset-0 z-50 bg-[#080709]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full cinema-panel rounded-2xl p-4 sm:p-6 space-y-3"
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setLightboxSrc(null)}
                aria-label="Close photo preview"
                className="cursor-pointer min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg border border-[#2C1824] text-[#F4F3EE] hover:border-[#C8E61E]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-[75dvh] rounded-xl overflow-hidden bg-black flex items-center justify-center">
              <img
                src={lightboxSrc}
                alt="Pinned photograph"
                width={1200}
                height={900}
                className="max-h-[75dvh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* Full Light Table Drawer */}
      {allPhotosOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#080709]/95 backdrop-blur-md overflow-y-auto p-4 sm:p-8"
        >
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2C1824] pb-4">
              <div>
                <span className="font-mono-tech text-xs text-[#C8E61E]">COMPLETE LIGHT TABLE</span>
                <h3 className="font-display font-bold text-2xl text-[#F4F3EE]">
                  All Curated Photographs ({allPhotos.length})
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="./photos.html"
                  className="cursor-pointer px-3.5 py-2 rounded-lg border border-[#2C1824] font-mono-tech text-xs text-[#C8E61E]"
                >
                  Open Classic Light Table
                </a>
                <button
                  type="button"
                  aria-label="Close light table"
                  onClick={() => setAllPhotosOpen(false)}
                  className="cursor-pointer min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg border border-[#2C1824] text-[#F4F3EE]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {allPhotos.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setAllPhotosOpen(false);
                    setLightboxSrc(p.src);
                  }}
                  className="cursor-pointer text-left cinema-panel rounded-xl p-3 space-y-2 hover:border-[#C8E61E]/55"
                >
                  <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#080709]">
                    <img src={p.src} alt={p.alt} width={800} height={600} decoding="async" className="w-full h-full object-cover" />
                  </div>
                  <p className="font-display font-semibold text-sm text-[#F4F3EE]">{p.title}</p>
                  <p className="text-xs text-[#A69FA4] line-clamp-2">{p.caption}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
