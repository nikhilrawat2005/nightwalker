import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SHOWCASE_ARTIFACTS_3D } from '../../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-driven connected train + center circle orbit:
 * Cards flow like one continuous spaced line from the right edge,
 * loop smoothly in a tight non-overlapping circle around "That's not all I have done.",
 * and glide out smoothly to the left edge.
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
        gsap.set(el, { x: 900, y: 0, scale: 0.72, opacity: 0, rotateY: -22 });
      });

      if (centerLineRef.current) {
        gsap.set(centerLineRef.current, { opacity: 0, scale: 0.92, y: 14 });
      }

      ScrollTrigger.create({
        trigger: stage,
        start: 'top top+=36',
        end: '+=2600',
        pin: true,
        scrub: 1.1,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress; // 0 -> 1
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const radiusX = Math.min(vw * 0.34, 400);
          const radiusY = Math.min(vh * 0.27, 200);
          const edgeX = vw * 0.66;

          // Center line appears as the train enters the orbit and stays visible
          if (centerLineRef.current) {
            const lineAlpha = gsap.utils.clamp(0, 1, (p - 0.08) / 0.14);
            gsap.set(centerLineRef.current, {
              opacity: lineAlpha,
              scale: 0.92 + lineAlpha * 0.08,
              y: (1 - lineAlpha) * 14,
            });
          }

          // Tightly connected train spacing (~52 deg apart on orbit, zero overlap)
          const staggerStep = 0.06;
          const cardSpan = 1 - staggerStep * Math.max(1, count - 1); // 0.64 for 7 cards

          cardsRef.current.forEach((el, idx) => {
            if (!el) return;
            const startAt = idx * staggerStep;
            const t = gsap.utils.clamp(0, 1, (p - startAt) / cardSpan);

            if (t <= 0.004 || t >= 0.996) {
              gsap.set(el, { opacity: 0, x: t < 0.5 ? edgeX : -edgeX });
              return;
            }

            let x = 0;
            let y = 0;
            let scale = 0.86;
            let rotateY = 0;
            let rotateZ = 0;
            let opacity = 1;
            let zIndex = 10;

            if (t < 0.18) {
              // Phase 1: Smooth train entry from right edge into orbit tangent (radiusX, 0)
              const k = t / 0.18;
              const smoothK = k * k * (3 - 2 * k);
              x = gsap.utils.interpolate(edgeX, radiusX, smoothK);
              y = gsap.utils.interpolate(24, 0, smoothK);
              scale = gsap.utils.interpolate(0.74, 0.86, smoothK);
              rotateY = gsap.utils.interpolate(-22, -10, smoothK);
              opacity = gsap.utils.clamp(0, 1, k * 2.5);
              zIndex = 15;
            } else if (t <= 0.82) {
              // Phase 2: Smooth 360-degree circular orbit around center sentence
              const k = (t - 0.18) / 0.64; // 0 -> 1
              const angle = k * Math.PI * 2;
              x = Math.cos(angle) * radiusX;
              y = Math.sin(angle) * radiusY;
              const depth = Math.sin(angle);
              scale = 0.86 + depth * 0.12;
              rotateY = -Math.sin(angle) * 18;
              rotateZ = Math.cos(angle) * 3.5;
              zIndex = Math.round(20 + depth * 12);
            } else {
              // Phase 3: Smooth train exit from (radiusX, 0) to left edge
              const k = (t - 0.82) / 0.18;
              const smoothK = k * k * (3 - 2 * k);
              x = gsap.utils.interpolate(radiusX, -edgeX, smoothK);
              y = gsap.utils.interpolate(0, -24, smoothK);
              scale = gsap.utils.interpolate(0.86, 0.72, smoothK);
              rotateY = gsap.utils.interpolate(-10, 24, smoothK);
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

      {/* Connected Orbiting Train Cards */}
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
