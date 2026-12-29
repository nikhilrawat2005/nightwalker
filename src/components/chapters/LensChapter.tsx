import { useState } from 'react';
import { motion } from 'motion/react';
import { Camera, ExternalLink, Maximize2, X } from 'lucide-react';
import { FEATURED_PHOTOS, HONORS_LEDGER, loadScriptGlobal, PROFILE, type PhotoCapture } from '../../data/portfolio';

const PHOTO_DUMP_TILTS = [-4.2, 3.1, -2.4, 4.4, -3.5, 2.6, -4.6, 3.4];

export function LensChapter() {
  const [lightboxPhoto, setLightboxPhoto] = useState<PhotoCapture | null>(null);
  const [allPhotosOpen, setAllPhotosOpen] = useState(false);
  const [allPhotos, setAllPhotos] = useState<PhotoCapture[]>(FEATURED_PHOTOS);
  const [activeHonor, setActiveHonor] = useState<number>(2);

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
      className="relative py-20 lg:py-28 bg-[#0C0B09] border-t border-[#1C1B14] overflow-x-clip"
    >
      {/* Part 1: High-Contrast Inverted Cream Honors & Credentials Ledger */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-24 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#9A9182]">
              // 04 // CREDENTIALS &amp; RECOGNITION
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#EDEADF] tracking-tight">
              Certifications &amp; Lens Craft
            </h2>
          </div>
          <span className="font-mono-tech text-xs text-[#4A4840]">({HONORS_LEDGER.length})</span>
        </div>

        <div className="border-t border-b border-[#242219] divide-y divide-[#242219]">
          {HONORS_LEDGER.map((row, idx) => {
            const highlighted = activeHonor === idx;
            return (
              <button
                key={row.title}
                type="button"
                onMouseEnter={() => setActiveHonor(idx)}
                onClick={() => setActiveHonor(idx)}
                className={`w-full cursor-pointer text-left px-4 sm:px-6 py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center transition-colors duration-200 ${
                  highlighted ? 'bg-[#EDEADF] text-[#0C0B09]' : 'bg-[#0C0B09] text-[#EDEADF] hover:bg-[#131210]'
                }`}
              >
                <span className="md:col-span-3 font-display font-bold text-xl sm:text-2xl">
                  {row.title}
                </span>
                <span
                  className={`md:col-span-3 font-mono-tech text-xs uppercase tracking-wider ${
                    highlighted ? 'text-[#0C0B09]/75' : 'text-[#9A9182]'
                  }`}
                >
                  {row.role}
                </span>
                <span
                  className={`md:col-span-5 text-xs sm:text-sm ${
                    highlighted ? 'text-[#0C0B09]/85' : 'text-[#9A9182]'
                  }`}
                >
                  {row.detail}
                </span>
                <span
                  className={`md:col-span-1 md:text-right font-mono-tech text-xs ${
                    highlighted ? 'text-[#E8521A] font-bold' : 'text-[#9A9182]'
                  }`}
                >
                  {row.year}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Smooth Transition Divider & Header into Captured Between Code & Dawn */}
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
            <p className="text-sm sm:text-base text-[#9A9182]">
              Original Himalayan ridgelines from Ranikhet and monochrome Delhi street frames.
            </p>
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

      {/* Black Cardboard Photo Dump */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div
          className="relative rounded-3xl border border-[#242219] bg-[#080706] p-6 sm:p-10 lg:p-12 shadow-2xl overflow-hidden"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(232, 82, 26, 0.06), transparent 45%), radial-gradient(circle at 80% 80%, rgba(237, 234, 223, 0.04), transparent 50%)',
          }}
        >
          {/* Cardboard Corner Labels */}
          <div className="flex items-center justify-between gap-2 pb-6 mb-6 border-b border-[#1E1C17] font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#6D6659]">
            <span>BOARD // DARKROOM PHOTO DUMP</span>
            <span>{FEATURED_PHOTOS.length} PINNED PRINTS</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 items-start">
            {FEATURED_PHOTOS.map((photo, idx) => {
              const tilt = PHOTO_DUMP_TILTS[idx % PHOTO_DUMP_TILTS.length];
              return (
                <motion.button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  initial={{ opacity: 0, y: 40, scale: 0.92, rotate: tilt * 1.4 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1, rotate: tilt }}
                  whileHover={{ y: -8, scale: 1.03, rotate: 0, zIndex: 20 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    type: 'spring',
                    stiffness: 220,
                    damping: 20,
                    delay: (idx % 4) * 0.07,
                  }}
                  className="cursor-pointer text-left group relative rounded-xl bg-[#141310] border border-[#2B2820] p-3 pb-4 shadow-[0_18px_40px_rgba(0,0,0,0.75)] hover:border-[#E8521A]/70 transition-colors"
                >
                  {/* Masking tape accent */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-3.5 rounded-sm bg-[#EDEADF]/15 border border-[#EDEADF]/10 backdrop-blur-sm"
                  />

                  <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#0C0B09]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={800}
                      height={600}
                      decoding="async"
                      className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                        photo.bw ? 'grayscale' : ''
                      }`}
                    />
                    <span className="absolute top-2 right-2 p-1.5 rounded-lg bg-[#0C0B09]/80 border border-[#242219] text-[#EDEADF] opacity-75 group-hover:opacity-100">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="pt-3 space-y-1">
                    <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px] text-[#E8521A]">
                      <span className="truncate">{photo.place}</span>
                      {photo.date && <span className="text-[#9A9182] shrink-0">{photo.date}</span>}
                    </div>
                    <h4 className="font-display font-bold text-sm sm:text-base text-[#EDEADF]">
                      {photo.title}
                    </h4>
                    <p className="text-xs text-[#9A9182] line-clamp-2">{photo.caption}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Photo Lightbox Modal */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 bg-[#0C0B09]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full cinema-panel rounded-2xl p-4 sm:p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-mono-tech text-xs text-[#E8521A]">{lightboxPhoto.place}</p>
                <h3 className="font-display font-bold text-xl text-[#EDEADF]">{lightboxPhoto.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close photo preview"
                className="cursor-pointer min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg border border-[#242219] text-[#EDEADF] hover:border-[#E8521A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-[70dvh] rounded-xl overflow-hidden bg-black flex items-center justify-center">
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                width={1200}
                height={900}
                className="max-h-[70dvh] w-auto object-contain"
              />
            </div>
            <p className="text-sm text-[#9A9182]">{lightboxPhoto.caption}</p>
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
                    setLightboxPhoto(p);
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
