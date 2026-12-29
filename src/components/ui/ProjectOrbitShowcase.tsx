import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SHOWCASE_ARTIFACTS_3D } from '../../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-driven diagonal train + 1.5-circle (3π) center orbit:
 * Cards enter diagonally from bottom-right, complete 1.5 smooth circles
 * around "That's not all I have done.", and exit cleanly toward top-left.
 */
export function ProjectOrbitShowcase() {
  const projects = SHOWCASE_ARTIFACTS_3D.filter((item) => item.id !== 'portrait');
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);
  const centerLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stage = stageRef.current;
    if (!stage || reduced) return;

    const ctx = gsap.context(() => {
      const count = projects.length;

      cardsRef.current.forEach((el) => {
        if (!el) return;
        gsap.set(el, { x: 900, y: 220, scale: 0.72, opacity: 0, rotateY: -22 });
      });

      if (centerLineRef.current) {
        gsap.set(centerLineRef.current, { opacity: 0, scale: 0.92, y: 14 });
      }

      ScrollTrigger.create({
        trigger: stage,
        start: 'top top+=36',
        end: '+=3000',
        pin: true,
        scrub: 1.15,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress; // 0 -> 1
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const radiusX = Math.min(vw * 0.33, 390);
          const radiusY = Math.min(vh * 0.25, 185);
          const edgeX = vw * 0.66;
          const diagSlope = 0.24; // positive x -> lower (bottom-right), negative x -> higher (top-left)

          // Center line appears as cards enter the orbit and remains visible
          if (centerLineRef.current) {
            const lineAlpha = gsap.utils.clamp(0, 1, (p - 0.07) / 0.13);
            gsap.set(centerLineRef.current, {
              opacity: lineAlpha,
              scale: 0.92 + lineAlpha * 0.08,
              y: (1 - lineAlpha) * 14,
            });
          }

          const staggerStep = 0.056;
          const cardSpan = 1 - staggerStep * Math.max(1, count - 1); // ~0.664 for 7 cards

          cardsRef.current.forEach((el, idx) => {
            if (!el) return;
            const startAt = idx * staggerStep;
            const t = gsap.utils.clamp(0, 1, (p - startAt) / cardSpan);

            if (t <= 0.004 || t >= 0.996) {
              const ex = t < 0.5 ? edgeX : -edgeX;
              gsap.set(el, { opacity: 0, x: ex, y: ex * diagSlope });
              return;
            }

            let x = 0;
            let y = 0;
            let scale = 0.86;
            let rotateY = 0;
            let rotateZ = -6;
            let opacity = 1;
            let zIndex = 10;

            if (t < 0.16) {
              // Phase 1: Diagonal train entry from bottom-right -> (radiusX, radiusX * diagSlope)
              const k = t / 0.16;
              const smoothK = k * k * (3 - 2 * k);
              x = gsap.utils.interpolate(edgeX, radiusX, smoothK);
              y = x * diagSlope;
              scale = gsap.utils.interpolate(0.74, 0.88, smoothK);
              rotateY = gsap.utils.interpolate(-22, -10, smoothK);
              rotateZ = -6;
              opacity = gsap.utils.clamp(0, 1, k * 2.5);
              zIndex = 15;
            } else if (t <= 0.84) {
              // Phase 2: 1.5 circles (3π) around the center sentence on a diagonal plane
              const k = (t - 0.16) / 0.68; // 0 -> 1
              const angle = k * Math.PI * 3; // 0 -> 3π (starts right, ends left)
              x = Math.cos(angle) * radiusX;
              y = Math.sin(angle) * radiusY + x * diagSlope;
              const depth = Math.sin(angle);
              scale = 0.88 + depth * 0.12;
              rotateY = -Math.sin(angle) * 18;
              rotateZ = -6 + Math.cos(angle) * 4;
              zIndex = Math.round(20 + depth * 12);
            } else {
              // Phase 3: Diagonal train exit from (-radiusX, -radiusX * diagSlope) -> top-left
              const k = (t - 0.84) / 0.16;
              const smoothK = k * k * (3 - 2 * k);
              x = gsap.utils.interpolate(-radiusX, -edgeX, smoothK);
              y = x * diagSlope;
              scale = gsap.utils.interpolate(0.88, 0.72, smoothK);
              rotateY = gsap.utils.interpolate(10, 24, smoothK);
              rotateZ = -6;
              opacity = gsap.utils.clamp(0, 1, (1 - k) * 2.5);
              zIndex = 15;
            }

            gsap.set(el, {
              x,
              y,
              scale,
              rotateY,
              rotateZ,
              opacity,
              zIndex,
            });
          });
        },
      });
    }, stageRef);

    return () => ctx.revert();
  }, [projects.length]);

  return (
    <div
      ref={stageRef}
      className="relative h-[92dvh] min-h-[580px] flex items-center justify-center overflow-hidden select-none"
      style={{ perspective: '1300px' }}
    >
      {/* Subtle Turquoise Orbit Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(100, 219, 232, 0.16), transparent 65%)',
        }}
      />

      {/* Persistent Center Line inside the Orbit */}
      <div
        ref={centerLineRef}
        className="relative z-25 text-center max-w-md sm:max-w-xl mx-auto px-6 py-4 rounded-2xl bg-[#04141E]/65 backdrop-blur-sm border border-[#64DBE8]/25 space-y-1.5 will-change-transform pointer-events-none"
      >
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#FF6D04]">
          // BEYOND THE FLAGSHIPS
        </span>
        <h3 className="font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl tracking-tight text-[#F4F3EE]">
          That&apos;s not all{' '}
          <span className="font-editorial italic font-normal text-[#FF6D04]">I have done.</span>
        </h3>
      </div>

      {/* Connected Diagonal Orbiting Train Cards */}
      {projects.map((item, idx) => (
        <div
          key={item.id}
          ref={(el) => {
            cardsRef.current[idx] = el;
          }}
          className="absolute w-[150px] sm:w-[195px] aspect-[16/10] rounded-xl overflow-hidden border border-[#64DBE8]/55 bg-[#04141E] will-change-transform"
          style={{
            boxShadow:
              '0 0 18px rgba(100, 219, 232, 0.32), 0 0 7px rgba(255, 109, 4, 0.14)',
          }}
        >
          <img
            src={item.texture}
            alt={item.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain p-1"
          />
          <div className="absolute inset-x-0 bottom-0 px-2.5 py-1 bg-gradient-to-t from-[#04141E] via-[#04141E]/80 to-transparent flex items-center justify-between">
            <span className="font-mono-tech text-[9px] uppercase tracking-wider text-[#F4F3EE] truncate">
              {item.label}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6D04] shrink-0" />
          </div>
        </div>
      ))}
    </div>
  );
}
