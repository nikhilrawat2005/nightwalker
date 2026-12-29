import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SHOWCASE_ARTIFACTS_3D } from '../../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-driven train + center circle orbit:
 * 1. Cards enter from the right end like a spaced-out train.
 * 2. Each card orbits a full circle around the center sentence ("That's not all I have done.").
 * 3. As cards enter the center orbit, the sentence reveals and stays in the center.
 * 4. Cards exit smoothly toward the left end with a subtle Burgundy/Chartreuse glow.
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
        gsap.set(el, { x: 900, y: 0, scale: 0.72, opacity: 0, rotateY: -25 });
      });

      if (centerLineRef.current) {
        gsap.set(centerLineRef.current, { opacity: 0, scale: 0.9, y: 16 });
      }

      ScrollTrigger.create({
        trigger: stage,
        start: 'top top+=36',
        end: '+=2800',
        pin: true,
        scrub: 0.85,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress; // 0 -> 1
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const radiusX = Math.min(vw * 0.34, 420);
          const radiusY = Math.min(vh * 0.27, 210);
          const edgeX = vw * 0.68;

          // Center line reveals when first cards enter the orbit and stays visible
          if (centerLineRef.current) {
            const lineAlpha = gsap.utils.clamp(0, 1, (p - 0.1) / 0.14);
            gsap.set(centerLineRef.current, {
              opacity: lineAlpha,
              scale: 0.92 + lineAlpha * 0.08,
              y: (1 - lineAlpha) * 18,
            });
          }

          // Space cards cleanly along the scroll timeline so there's clear gap between them
          const trainWindow = 0.56; // how much of scroll is spent on individual card journeys
          const cardSpan = 0.44;    // duration of each card's full entry -> orbit -> exit

          cardsRef.current.forEach((el, idx) => {
            if (!el) return;
            const startAt = (idx / Math.max(1, count - 1)) * trainWindow;
            const t = gsap.utils.clamp(0, 1, (p - startAt) / cardSpan);

            if (t <= 0.005 || t >= 0.995) {
              gsap.set(el, { opacity: 0, x: t < 0.5 ? edgeX : -edgeX });
              return;
            }

            let x = 0;
            let y = 0;
            let scale = 0.85;
            let rotateY = 0;
            let rotateZ = 0;
            let opacity = 1;
            let zIndex = 10;

            if (t < 0.22) {
              // Phase 1: Train entry from right edge to orbit start (radiusX, 0)
              const k = t / 0.22;
              const easeK = 1 - Math.pow(1 - k, 2);
              x = gsap.utils.interpolate(edgeX, radiusX, easeK);
              y = gsap.utils.interpolate(30, 0, easeK);
              scale = gsap.utils.interpolate(0.72, 0.88, easeK);
              rotateY = gsap.utils.interpolate(-24, -12, easeK);
              opacity = gsap.utils.clamp(0, 1, k * 2.2);
              zIndex = 15;
            } else if (t <= 0.78) {
              // Phase 2: Full 360-degree smooth circular orbit around the center sentence
              const k = (t - 0.22) / 0.56; // 0 -> 1
              const angle = k * Math.PI * 2; // 0 -> 2π (starts at right, loops around top/left/bottom, back to right/left)
              x = Math.cos(angle) * radiusX;
              y = Math.sin(angle) * radiusY;
              // Depth feel: bottom/front is slightly larger, top/back is slightly smaller
              const depth = Math.sin(angle); // -1 (top/back) to +1 (bottom/front)
              scale = 0.88 + depth * 0.14;
              rotateY = -Math.sin(angle) * 20;
              rotateZ = Math.cos(angle) * 4;
              zIndex = Math.round(20 + depth * 12);
            } else {
              // Phase 3: Smooth train exit from (radiusX, 0) to left edge (-edgeX)
              const k = (t - 0.78) / 0.22;
              const easeK = k * k;
              x = gsap.utils.interpolate(radiusX, -edgeX, easeK);
              y = gsap.utils.interpolate(0, -30, easeK);
              scale = gsap.utils.interpolate(0.88, 0.7, easeK);
              rotateY = gsap.utils.interpolate(-12, 26, easeK);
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
      {/* Subtle Burgundy Orbit Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(100, 219, 232, 0.22), transparent 65%)',
        }}
      />

      {/* Persistent Center Line inside the Orbit */}
      <div
        ref={centerLineRef}
        className="relative z-25 text-center max-w-md sm:max-w-xl mx-auto px-6 py-4 rounded-2xl bg-[#04141E]/60 backdrop-blur-sm border border-[#64DBE8]/30 space-y-1.5 will-change-transform pointer-events-none"
      >
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#FF6D04]">
          // BEYOND THE FLAGSHIPS
        </span>
        <h3 className="font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl tracking-tight text-[#F4F3EE]">
          That&apos;s not all{' '}
          <span className="font-editorial italic font-normal text-[#FF6D04]">I have done.</span>
        </h3>
      </div>

      {/* Orbiting Train Cards */}
      {projects.map((item, idx) => (
        <div
          key={item.id}
          ref={(el) => {
            cardsRef.current[idx] = el;
          }}
          className="absolute w-[170px] sm:w-[225px] aspect-[16/10] rounded-xl overflow-hidden border border-[#64DBE8]/70 bg-[#04141E] will-change-transform"
          style={{
            boxShadow:
              '0 0 22px rgba(100, 219, 232, 0.55), 0 0 8px rgba(255, 109, 4, 0.14)',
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
