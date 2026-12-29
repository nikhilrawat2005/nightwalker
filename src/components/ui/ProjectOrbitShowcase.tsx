import { useEffect, useRef, useState } from 'react';
import { SHOWCASE_ARTIFACTS_3D } from '../../data/portfolio';

/**
 * Smooth Wishwa-style 3D rotating ring of shipped project screenshots
 * centered around the editorial statement "That's not all I have done."
 */
export function ProjectOrbitShowcase() {
  const projects = SHOWCASE_ARTIFACTS_3D.filter((item) => item.id !== 'portrait');
  const [paused, setPaused] = useState(false);
  const angleRef = useRef(0);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!paused) {
        angleRef.current = (angleRef.current + dt * 14) % 360;
      } else {
        angleRef.current = (angleRef.current + dt * 3) % 360;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `rotateX(-6deg) rotateY(${angleRef.current}deg)`;
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [paused]);

  const count = projects.length;

  return (
    <div
      className="relative py-16 sm:py-24 overflow-hidden select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* 3D Perspective Orbit Ring */}
      <div
        className="relative h-[240px] sm:h-[300px] flex items-center justify-center"
        style={{ perspective: '1300px' }}
      >
        <div
          ref={ringRef}
          className="relative w-[220px] sm:w-[270px] h-[140px] sm:h-[170px]"
          style={{
            transformStyle: 'preserve-3d',
            transform: 'rotateX(-6deg) rotateY(0deg)',
          }}
        >
          {projects.map((item, idx) => {
            const deg = (360 / count) * idx;
            return (
              <div
                key={item.id}
                className="absolute inset-0 rounded-xl overflow-hidden border border-[#242219] bg-[#0B0A08] shadow-2xl"
                style={{
                  transform: `rotateY(${deg}deg) translateZ(340px)`,
                  backfaceVisibility: 'hidden',
                }}
              >
                <img
                  src={item.texture}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain p-1.5"
                />
                <div className="absolute inset-x-0 bottom-0 px-2.5 py-1.5 bg-gradient-to-t from-[#0C0B09] via-[#0C0B09]/80 to-transparent flex items-center justify-between">
                  <span className="font-mono-tech text-[9px] uppercase tracking-wider text-[#EDEADF] truncate">
                    {item.label}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E8521A] shrink-0" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Soft edge vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, transparent 30%, rgba(12, 11, 9, 0.85) 85%)',
          }}
        />
      </div>

      {/* Center Editorial Line */}
      <div className="relative z-10 text-center max-w-3xl mx-auto px-4 pt-6 space-y-2">
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#E8521A]">
          // BEYOND THE FLAGSHIPS
        </span>
        <h3 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight text-[#EDEADF]">
          That&apos;s not all{' '}
          <span className="font-editorial italic font-normal text-[#E8521A]">I have done.</span>
        </h3>
      </div>
    </div>
  );
}
