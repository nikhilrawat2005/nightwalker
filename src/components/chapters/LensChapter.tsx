import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Briefcase,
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

// Deterministic organic scatter on a 7x5 table grid so all 35 photos fit in one screen
// with realistic overlaps and no adjacent B&W or Mountain clusters
function getScatteredSpot(idx: number) {
  const col = idx % 7;
  const row = Math.floor(idx / 7);
  const hashA = Math.sin(idx * 12.9898) * 43758.5453;
  const hashB = Math.sin(idx * 78.233) * 43758.5453;
  const hashC = Math.sin(idx * 39.425) * 43758.5453;
  const r1 = hashA - Math.floor(hashA);
  const r2 = hashB - Math.floor(hashB);
  const r3 = hashC - Math.floor(hashC);

  const leftPct = 2.5 + col * 13.6 + (r1 - 0.5) * 2.2;
  const topPct = 3 + row * 17.5 + (r2 - 0.5) * 3.0;
  const rot = (r3 - 0.5) * 18; // -9deg to +9deg
  const zIndex = 5 + ((idx * 7) % 12);

  return { leftPct, topPct, rot, zIndex };
}

export function LensChapter() {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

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

      {/* Single-Screen Randomly Dropped Table Scatter (All 35 Photos Visible in One Viewport) */}
      <div className="max-w-[96rem] mx-auto px-3 sm:px-6">
        <div
          className="relative h-[74dvh] min-h-[520px] max-h-[780px] w-full rounded-2xl border border-[#242219] bg-[#080706] shadow-2xl overflow-hidden"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 45%, rgba(232, 82, 26, 0.06), transparent 65%)',
          }}
        >
          {PINBOARD_PHOTOS.map((src, idx) => {
            const spot = getScatteredSpot(idx);
            return (
              <motion.button
                key={`${src}_${idx}`}
                type="button"
                onClick={() => setLightboxSrc(src)}
                aria-label={`View photograph ${idx + 1}`}
                initial={{ opacity: 0, scale: 0.75, y: -30, rotate: spot.rot * 1.6 }}
                whileInView={{ opacity: 1, scale: 1, y: 0, rotate: spot.rot }}
                whileHover={{ scale: 1.18, rotate: 0, zIndex: 80 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{
                  type: 'spring',
                  stiffness: 240,
                  damping: 20,
                  delay: (idx % 10) * 0.025,
                }}
                style={{
                  left: `${spot.leftPct}%`,
                  top: `${spot.topPct}%`,
                  zIndex: spot.zIndex,
                }}
                className="cursor-pointer absolute w-[19vw] sm:w-[12.5vw] lg:w-[9.5vw] max-w-[148px] p-1 bg-[#EDEADF] shadow-[0_12px_26px_rgba(0,0,0,0.85)] rounded-[2px] will-change-transform"
              >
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
    </section>
  );
}
