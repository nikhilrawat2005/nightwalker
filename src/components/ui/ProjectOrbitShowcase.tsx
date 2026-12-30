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
          const radiusX = Math.min(vw * 0.34, 385);
          const radiusY = Math.min(vh * 0.26, 195);
          const edgeX = vw * 0.66;
          const diagSlope = 0.22; // positive x -> lower (bottom-right), negative x -> higher (top-left)

          // Center line appears as cards enter the orbit and remains visible
          if (centerLineRef.current) {
            const lineAlpha = gsap.utils.clamp(0, 1, (p - 0.07) / 0.13);
            gsap.set(centerLineRef.current, {
              opacity: lineAlpha,
              scale: 0.92 + lineAlpha * 0.08,
              y: (1 - lineAlpha) * 14,
            });
          }

          cardsRef.current.forEach((el, idx) => {
            if (!el) return;

            // Every card owns an exact 36° slot on the ring so all 10 stay evenly spaced
            const slotAngle = (idx / count) * Math.PI * 2;
            const ringX = Math.cos(slotAngle) * radiusX;
            const ringY = Math.sin(slotAngle) * radiusY + ringX * diagSlope;

            let x = 0;
            let y = 0;
            let scale = 0.84;
            let rotateY = 0;
            let rotateZ = -5;
            let opacity = 1;
            let zIndex = 10;

            if (p < 0.18) {
              // Phase 1: All 10 cards ripple smoothly from bottom-right into their exact circle slots
              const microDelay = (idx / count) * 0.06;
              const k = gsap.utils.clamp(0, 1, (p - microDelay) / (0.18 - microDelay));
              const smoothK = k * k * (3 - 2 * k);
              const startX = edgeX + idx * 45;
              const startY = startX * diagSlope;
              x = gsap.utils.interpolate(startX, ringX, smoothK);
              y = gsap.utils.interpolate(startY, ringY, smoothK);
              const depth = Math.sin(slotAngle);
              scale = gsap.utils.interpolate(0.7, 0.84 + depth * 0.1, smoothK);
              rotateY = gsap.utils.interpolate(-22, -depth * 16, smoothK);
              rotateZ = -5 + Math.cos(slotAngle) * 3.5 * smoothK;
              opacity = gsap.utils.clamp(0, 1, k * 2.2);
              zIndex = Math.round(20 + depth * 12);
            } else if (p <= 0.82) {
              // Phase 2: All 10 cards stay visible together and complete 1.5 circles (3π)
              const k = (p - 0.18) / 0.64; // 0 -> 1
              const angle = slotAngle + k * Math.PI * 3; // +3π (1.5 full circles)
              x = Math.cos(angle) * radiusX;
              y = Math.sin(angle) * radiusY + x * diagSlope;
              const depth = Math.sin(angle);
              scale = 0.84 + depth * 0.1;
              rotateY = -depth * 16;
              rotateZ = -5 + Math.cos(angle) * 3.5;
              opacity = 1;
              zIndex = Math.round(20 + depth * 12);
            } else {
              // Phase 3: After 1.5 circles, all 10 cards exit together toward top-left
              const endAngle = slotAngle + Math.PI * 3;
              const endX = Math.cos(endAngle) * radiusX;
              const endY = Math.sin(endAngle) * radiusY + endX * diagSlope;
              const microDelay = (idx / count) * 0.05;
              const k = gsap.utils.clamp(0, 1, (p - 0.82 - microDelay) / (0.18 - microDelay));
              const smoothK = k * k * (3 - 2 * k);
              const exitX = -edgeX - idx * 45;
              const exitY = exitX * diagSlope;
              x = gsap.utils.interpolate(endX, exitX, smoothK);
              y = gsap.utils.interpolate(endY, exitY, smoothK);
              const depth = Math.sin(endAngle);
              scale = gsap.utils.interpolate(0.84 + depth * 0.1, 0.7, smoothK);
              rotateY = gsap.utils.interpolate(-depth * 16, 24, smoothK);
              rotateZ = -5;
              opacity = gsap.utils.clamp(0, 1, (1 - k) * 2.2);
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
            'radial-gradient(circle at 50% 50%, rgba(232, 82, 26, 0.16), transparent 65%)',
        }}
      />

      {/* Persistent Center Line inside the Orbit (No Box) */}
      <div
        ref={centerLineRef}
        className="relative z-25 text-center max-w-md sm:max-w-xl mx-auto px-4 space-y-1.5 will-change-transform pointer-events-none"
      >
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#E8521A]">
          // BEYOND THE FLAGSHIPS
        </span>
        <h3 className="font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl tracking-tight text-[#EDEADF]">
          That&apos;s not all{' '}
          <span className="font-editorial italic font-normal text-[#E8521A]">I have done.</span>
        </h3>
      </div>

      {/* Connected Diagonal Orbiting Train Cards */}
      {projects.map((item, idx) => (
        <div
          key={item.id}
          ref={(el) => {
            cardsRef.current[idx] = el;
          }}
          className="absolute w-[118px] sm:w-[152px] md:w-[162px] aspect-[16/10] rounded-xl overflow-hidden border border-[#E8521A]/55 bg-[#0C0B09] will-change-transform"
          style={{
            boxShadow:
              '0 0 18px rgba(232, 82, 26, 0.32), 0 0 7px rgba(232, 82, 26, 0.14)',
          }}
        >
          <img
            src={item.texture}
            alt={item.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain p-1"
          />
          <div className="absolute inset-x-0 bottom-0 px-2.5 py-1 bg-gradient-to-t from-[#0C0B09] via-[#0C0B09]/80 to-transparent flex items-center justify-between">
            <span className="font-mono-tech text-[9px] uppercase tracking-wider text-[#EDEADF] truncate">
              {item.label}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8521A] shrink-0" />
          </div>
        </div>
      ))}
    </div>
  );
}
