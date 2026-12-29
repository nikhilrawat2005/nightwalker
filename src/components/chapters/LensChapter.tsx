import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Cloud,
  Database,
  ExternalLink,
  Linkedin,
  Maximize2,
  ShieldCheck,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  HONORS_LEDGER,
  PINBOARD_PHOTOS,
  PROFILE,
  type HonorItem,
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

export function LensChapter() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  const total = PINBOARD_PHOTOS.length;
  const activeSrc = PINBOARD_PHOTOS[activeIdx];
  const prevSrc = PINBOARD_PHOTOS[(activeIdx - 1 + total) % total];
  const nextSrc = PINBOARD_PHOTOS[(activeIdx + 1) % total];
  const next2Src = PINBOARD_PHOTOS[(activeIdx + 2) % total];

  const stepStack = (dir: -1 | 1) => {
    setActiveIdx((i) => (i + dir + total) % total);
  };

  return (
    <section
      id="act-lens"
      className="relative py-16 lg:py-24 bg-[#0C0B09] border-t border-[#1C1B14] overflow-x-clip"
    >
      {/* Part 1: Compact Certificates & Achievements with Wishwa-style horizontal sweep */}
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
        className="max-w-7xl mx-auto px-4 sm:px-6 mb-8"
      >
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#E8521A]/50 to-transparent mb-10" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#E8521A]">
              // 05 // PHOTOGRAPHY
            </span>
            <h3 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl text-[#EDEADF] tracking-tight leading-[0.95]">
              Captured Between Code &amp;{' '}
              <span className="font-editorial italic font-normal text-[#E8521A]">Dawn.</span>
            </h3>
          </div>

          <a
            href={PROFILE.links.instaPhoto}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#242219] text-xs font-mono-tech text-[#EDEADF] hover:border-[#E8521A] transition-colors self-start md:self-auto"
          >
            <span>@nikhil_through_lens</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </motion.div>

      {/* Option 1: Interactive Print Stack + Compact 33-Frame Contact Sheet (Fits 1 Screen) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl border border-[#242219] bg-[#131210]/70 p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Tactile Print Stack */}
          <div className="lg:col-span-6 flex flex-col items-center space-y-5">
            <div className="relative w-full max-w-[400px] h-[320px] sm:h-[370px] flex items-center justify-center">
              {/* Background peeking prints */}
              <img
                src={next2Src}
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute max-h-[82%] max-w-[82%] w-auto object-contain p-1.5 bg-[#EDEADF]/85 rounded-[2px] shadow-xl -rotate-6 -translate-x-4 translate-y-2 opacity-55"
              />
              <img
                src={prevSrc}
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute max-h-[84%] max-w-[84%] w-auto object-contain p-1.5 bg-[#EDEADF]/90 rounded-[2px] shadow-xl rotate-6 translate-x-4 translate-y-1 opacity-70"
              />
              <img
                src={nextSrc}
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute max-h-[86%] max-w-[86%] w-auto object-contain p-1.5 bg-[#EDEADF]/95 rounded-[2px] shadow-xl -rotate-2 translate-x-2 opacity-85"
              />

              {/* Active Top Print */}
              <AnimatePresence mode="popLayout">
                <motion.button
                  key={activeSrc}
                  type="button"
                  onClick={() => setLightboxSrc(activeSrc)}
                  initial={{ opacity: 0, scale: 0.92, rotate: -4, y: 12 }}
                  animate={{ opacity: 1, scale: 1, rotate: -1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, rotate: 5, x: -30 }}
                  whileHover={{ scale: 1.03, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  aria-label={`Inspect photograph ${activeIdx + 1}`}
                  className="cursor-pointer group relative z-20 p-1.5 sm:p-2 bg-[#EDEADF] rounded-[2px] shadow-[0_22px_50px_rgba(0,0,0,0.85)] max-h-[92%] max-w-[92%] flex items-center justify-center"
                >
                  <img
                    src={activeSrc}
                    alt={`Photograph ${activeIdx + 1}`}
                    className="max-h-[290px] sm:max-h-[340px] w-auto object-contain block"
                  />
                  <span className="absolute bottom-3 right-3 p-1.5 rounded-md bg-[#0C0B09]/80 text-[#EDEADF] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </motion.button>
              </AnimatePresence>
            </div>

            {/* Stack Controls */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => stepStack(-1)}
                aria-label="Previous photograph"
                className="cursor-pointer p-2.5 rounded-lg border border-[#242219] bg-[#0C0B09] text-[#EDEADF] hover:border-[#E8521A] hover:text-[#E8521A] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <span className="font-mono-tech text-xs tracking-widest text-[#9A9182]">
                <span className="text-[#E8521A] font-semibold">
                  {String(activeIdx + 1).padStart(2, '0')}
                </span>{' '}
                / {String(total).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => stepStack(1)}
                aria-label="Next photograph"
                className="cursor-pointer p-2.5 rounded-lg border border-[#242219] bg-[#0C0B09] text-[#EDEADF] hover:border-[#E8521A] hover:text-[#E8521A] transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: Compact 33-Frame Contact Sheet (Zero Overlap, All 33 Visible) */}
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A9182]">
              <span>35MM CONTACT SHEET</span>
              <span>CLICK TO FOCUS · CLICK PRINT TO ZOOM</span>
            </div>

            <div className="grid grid-cols-6 sm:grid-cols-11 lg:grid-cols-6 gap-1.5 sm:gap-2">
              {PINBOARD_PHOTOS.map((src, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={`${src}_${idx}`}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Select frame ${idx + 1}`}
                    className={`cursor-pointer group relative aspect-square overflow-hidden rounded-[3px] border transition-all duration-200 ${
                      isActive
                        ? 'border-[#E8521A] ring-2 ring-[#E8521A]/50 scale-105 z-10'
                        : 'border-[#242219] opacity-75 hover:opacity-100 hover:border-[#EDEADF]/50'
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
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
                alt="Selected photograph"
                width={1200}
                height={900}
                className="max-h-[75dvh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
