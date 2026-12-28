import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Camera, ExternalLink, Film, Maximize2, X } from 'lucide-react';
import { FEATURED_PHOTOS, HONORS_LEDGER, loadScriptGlobal, PROFILE, type PhotoCapture } from '../../data/portfolio';
import { PhotoCarousel3D } from '../three/PhotoCarousel3D';

gsap.registerPlugin(ScrollTrigger);

export function LensChapter() {
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<PhotoCapture | null>(null);
  const [allPhotosOpen, setAllPhotosOpen] = useState(false);
  const [allPhotos, setAllPhotos] = useState<PhotoCapture[]>(FEATURED_PHOTOS);
  const [activeHonor, setActiveHonor] = useState<number>(2);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (reducedMotion || !isDesktop) return;

    const pinWrap = pinWrapRef.current;
    const track = trackRef.current;
    if (!pinWrap || !track) return;

    const ctx = gsap.context(() => {
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 140);
      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinWrap,
          start: 'top top+=72',
          end: () => `+=${Math.max(400, getScrollAmount())}`,
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
        },
      });
    }, pinWrapRef);

    return () => ctx.revert();
  }, []);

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
      {/* Part 1: Wishwa-style High-Contrast Inverted Cream Honors & Credentials Ledger */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-20 space-y-6">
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

      {/* Part 2: Photography & Film Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#E8521A]">
            // 05 // PHOTOGRAPHY &amp; FILM REELS
          </span>
          <h3 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#EDEADF] tracking-tight">
            Captured Between Code &amp;{' '}
            <span className="font-editorial italic font-normal text-[#E8521A]">Dawn.</span>
          </h3>
          <p className="text-sm sm:text-base text-[#9A9182]">
            Original Himalayan ridgelines from Ranikhet, monochrome Delhi streets, and real Hyperframes film reels.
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

      {/* Interactive 3D Spatial Exhibition */}
      <PhotoCarousel3D onInspectPhoto={setLightboxPhoto} />

      {/* Horizontal Scroll Track on Desktop / Clean Responsive Grid on Mobile */}
      <div ref={pinWrapRef} className="overflow-hidden py-4">
        <div
          ref={trackRef}
          className="px-4 sm:px-6 lg:pl-16 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-nowrap gap-5 lg:w-max"
        >
          {/* Hyperframes Film Reel */}
          <article className="cinema-panel-accent rounded-2xl p-4 w-full lg:w-[440px] shrink-0 flex flex-col justify-between gap-3">
            <div className="aspect-video rounded-xl overflow-hidden bg-[#0C0B09] border border-[#242219]">
              <video
                src="./assets/media/abes-campus.mp4"
                poster="./assets/photos/IMG_20260131_174910606.jpg"
                controls
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[#E8521A] uppercase tracking-wider">
                <Film className="w-3.5 h-3.5" />
                HYPERFRAMES MOTION REEL
              </span>
              <h4 className="font-display font-bold text-lg text-[#EDEADF]">ABESEC Launch &amp; Motion Cut</h4>
              <p className="text-xs text-[#9A9182]">
                Programmatically choreographed HTML-to-MP4 film built using Hyperframes &amp; BoB Brag Studio.
              </p>
            </div>
          </article>

          {/* Real Photographs */}
          {FEATURED_PHOTOS.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxPhoto(photo)}
              className="cursor-pointer text-left group cinema-panel rounded-2xl p-3.5 w-full lg:w-[370px] shrink-0 flex flex-col justify-between gap-3 hover:border-[#E8521A]/55 transition-colors"
            >
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#0C0B09]">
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
                <span className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-[#0C0B09]/80 border border-[#242219] text-[#EDEADF] opacity-80 group-hover:opacity-100">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px] text-[#E8521A]">
                  <span>{photo.place}</span>
                  {photo.date && <span className="text-[#9A9182]">{photo.date}</span>}
                </div>
                <h4 className="font-display font-bold text-base text-[#EDEADF]">{photo.title}</h4>
                <p className="text-xs text-[#9A9182] line-clamp-2">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#0C0B09]/95 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
        >
          <button
            type="button"
            aria-label="Close photo backdrop"
            className="fixed inset-0 w-full h-full bg-transparent cursor-default"
            onClick={() => setLightboxPhoto(null)}
          />
          <div className="relative z-10 max-w-4xl w-full cinema-panel-accent rounded-2xl p-4 sm:p-6 space-y-4">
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
