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
      className="relative py-16 lg:py-24 bg-[#0C0B09] border-t border-[#1C1B14] overflow-x-clip"
    >
      {/* Part 1: Compact Certificates & Achievements with Icons */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#9A9182]">
              // 04 // CERTIFICATES &amp; ACHIEVEMENTS
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#EDEADF] tracking-tight">
              Certificates &amp; Achievements
            </h2>
          </div>
          <span className="font-mono-tech text-xs text-[#4A4840]">({HONORS_LEDGER.length})</span>
        </div>

        <div className="border-t border-b border-[#242219] divide-y divide-[#242219]">
          {HONORS_LEDGER.map((row, idx) => (
            <motion.a
              key={row.title}
              href={row.href || '#'}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.03 }}
              className="group relative overflow-hidden cursor-pointer px-3 sm:px-5 py-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-5 items-center bg-[#0C0B09]"
            >
              {/* Wishwa-style horizontal scale-x inverted cream sweep overlay */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#EDEADF] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] z-0"
              />

              <div className="relative z-10 md:col-span-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#131210] border border-[#242219] flex items-center justify-center text-[#E8521A] shrink-0 overflow-hidden">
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
                <span className="font-display font-bold text-lg sm:text-xl text-[#EDEADF] group-hover:text-[#0C0B09] transition-colors">
                  {row.title}
                </span>
              </div>

              <span className="relative z-10 md:col-span-3 font-mono-tech text-xs uppercase tracking-wider text-[#E8521A] group-hover:text-[#0C0B09]/80 transition-colors">
                {row.role}
              </span>

              <span className="relative z-10 md:col-span-4 text-xs sm:text-sm text-[#9A9182] group-hover:text-[#0C0B09]/85 transition-colors line-clamp-1">
                {row.detail}
              </span>

              <div className="relative z-10 md:col-span-1 flex items-center md:justify-end gap-2">
                <span className="font-mono-tech text-xs text-[#9A9182] group-hover:text-[#E8521A] group-hover:font-bold transition-colors">
                  {row.year}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#4A4840] group-hover:text-[#0C0B09] transition-colors" />
              </div>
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
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#E8521A]/50 to-transparent mb-12" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#E8521A]">
              // 05 // PHOTOGRAPHY
            </span>
            <h3 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl text-[#EDEADF] tracking-tight leading-[0.95]">
              Captured Between Code &amp;{' '}
              <span className="font-editorial italic font-normal text-[#E8521A]">Dawn.</span>
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleOpenAllPhotos}
              className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E8521A] text-[#0C0B09] font-bold text-xs hover:bg-[#ff6d38] transition-colors"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Open Full Light Table</span>
            </button>
            <a
              href={PROFILE.links.instaPhoto}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#242219] text-xs font-mono-tech text-[#EDEADF] hover:border-[#E8521A] transition-colors"
            >
              <span>@nikhil_through_lens</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </motion.div>

      {/* Full-Viewport Natural-Shape Pinboard (Zero Text, Natural Colors, Tight Gaps) */}
      <div className="max-w-[96rem] mx-auto px-3 sm:px-5">
        <div className="relative rounded-2xl border border-[#242219] bg-[#0C0B09] p-3 sm:p-5 shadow-2xl overflow-hidden">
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
                  className="cursor-pointer relative block w-full break-inside-avoid p-1 bg-[#EDEADF] shadow-[0_10px_24px_rgba(0,0,0,0.8)] rounded-[2px]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#E8521A] border border-[#EDEADF]/80 shadow"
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
          className="fixed inset-0 z-50 bg-[#0C0B09]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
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
                className="cursor-pointer min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg border border-[#242219] text-[#EDEADF] hover:border-[#E8521A]"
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
          className="fixed inset-0 z-50 bg-[#0C0B09]/95 backdrop-blur-md overflow-y-auto p-4 sm:p-8"
        >
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#242219] pb-4">
              <div>
                <span className="font-mono-tech text-xs text-[#E8521A]">COMPLETE LIGHT TABLE</span>
                <h3 className="font-display font-bold text-2xl text-[#EDEADF]">
                  All Curated Photographs ({allPhotos.length})
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="./photos.html"
                  className="cursor-pointer px-3.5 py-2 rounded-lg border border-[#242219] font-mono-tech text-xs text-[#E8521A]"
                >
                  Open Classic Light Table
                </a>
                <button
                  type="button"
                  aria-label="Close light table"
                  onClick={() => setAllPhotosOpen(false)}
                  className="cursor-pointer min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg border border-[#242219] text-[#EDEADF]"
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
                  className="cursor-pointer text-left cinema-panel rounded-xl p-3 space-y-2 hover:border-[#E8521A]/55"
                >
                  <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#0C0B09]">
                    <img src={p.src} alt={p.alt} width={800} height={600} decoding="async" className="w-full h-full object-cover" />
                  </div>
                  <p className="font-display font-semibold text-sm text-[#EDEADF]">{p.title}</p>
                  <p className="text-xs text-[#9A9182] line-clamp-2">{p.caption}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
