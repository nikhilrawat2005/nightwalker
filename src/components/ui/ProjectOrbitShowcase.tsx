import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SHOWCASE_ARTIFACTS_3D } from '../../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

/**
 * Wishwa-style diagonal train + 3D elliptical 1.5-circle (3π) orbit:
 * Cards enter one-by-one from bottom-right, curve around a 3D dashed orbit
 * with foreshortened back-arc depth, and exit one-by-one toward top-left.
 */
export function ProjectOrbitShowcase() {
  const projects = SHOWCASE_ARTIFACTS_3D.filter((item) => item.id !== 'portrait');
  const stageRef = useRef<HTMLDivElement>(null);
  const starsCanvasRef = useRef<HTMLCanvasElement>(null);
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);
  const centerLineRef = useRef<HTMLDivElement>(null);

  // Subtle white/cream (#EDEADF) twinkling starfield on deep black background
  useEffect(() => {
    const canvas = starsCanvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
    };
    resize();
    window.addEventListener('resize', resize);

    const starCount = window.innerWidth < 640 ? 55 : 95;
    const stars = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: i % 8 === 0 ? 1.35 : i % 3 === 0 ? 0.95 : 0.65,
      baseAlpha: 0.14 + Math.random() * 0.42,
      speed: 0.5 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
    }));

    const render = (now: number) => {
      const t = now * 0.001;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        const twinkle = 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
        const alpha = s.baseAlpha * twinkle;
        ctx.fillStyle = `rgba(237, 234, 223, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stage = stageRef.current;
    if (!stage || reduced) return;

    const ctx = gsap.context(() => {
      const count = projects.length;

      cardsRef.current.forEach((el) => {
        if (!el) return;
        gsap.set(el, { x: 900, y: 200, scale: 0.65, opacity: 0, rotateY: -28 });
      });

      if (centerLineRef.current) {
        gsap.set(centerLineRef.current, { opacity: 0, scale: 0.94, y: 12 });
      }

      ScrollTrigger.create({
        trigger: stage,
        start: 'top top+=36',
        end: '+=3200',
        pin: true,
        scrub: 1.05,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress; // 0 -> 1
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const isMobile = vw < 640;
          const radiusX = isMobile ? vw * 0.36 : Math.min(vw * 0.4, 490);
          const radiusY = isMobile ? Math.min(vh * 0.22, 160) : Math.min(vh * 0.21, 165);
          const edgeX = vw * (isMobile ? 0.78 : 0.68);
          const diagSlope = isMobile ? 0.16 : 0.2;

          if (centerLineRef.current) {
            const lineAlpha = gsap.utils.clamp(0, 1, (p - 0.06) / 0.12);
            gsap.set(centerLineRef.current, {
              opacity: lineAlpha,
              scale: 0.94 + lineAlpha * 0.06,
              y: (1 - lineAlpha) * 12,
            });
          }

          // Keep total angular spread across all cards < 360° (86% of 2π) so no two cards ever overlap on the 3π orbit
          const phase2Ratio = 0.72;
          const totalRevs = 1.5; // 3π
          const stepInPhase2 = 0.86 / (totalRevs * Math.max(1, count - 1));
          const staggerStep =
            (stepInPhase2 * phase2Ratio) /
            (1 + stepInPhase2 * phase2Ratio * Math.max(1, count - 1));
          const cardSpan = 1 - staggerStep * Math.max(1, count - 1);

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
            let scale = 0.85;
            let rotateY = 0;
            let rotateZ = -3;
            let opacity = 1;
            let zIndex = 15;

            if (t < 0.14) {
              // Phase 1: Train entry from bottom-right -> ellipse right edge (angle = 0)
              const k = t / 0.14;
              const smoothK = k * k * (3 - 2 * k);
              x = gsap.utils.interpolate(edgeX, radiusX, smoothK);
              y = x * diagSlope;
              scale = gsap.utils.interpolate(0.68, 0.78, smoothK);
              rotateY = gsap.utils.interpolate(46, 38, smoothK);
              rotateZ = -3;
              opacity = gsap.utils.clamp(0, 1, k * 2.5);
              zIndex = 20;
            } else if (t <= 0.86) {
              // Phase 2: 1.5 circles (3π) around the dashed 3D ellipse
              const k = (t - 0.14) / 0.72; // 0 -> 1
              const angle = k * Math.PI * 3; // 0 -> 3π
              x = Math.cos(angle) * radiusX;
              y = Math.sin(angle) * radiusY + x * diagSlope;
              const depth = Math.sin(angle); // +1 front-bottom, -1 back-top
              scale = 0.78 + depth * 0.24; // 0.54 (back) -> 1.02 (front)
              rotateY = Math.cos(angle) * 38; // sideways curve at left/right edges
              rotateZ = -3 + Math.cos(angle) * 2.5;
              opacity = 0.7 + depth * 0.3;
              zIndex = Math.round(25 + depth * 15); // front=40 above text(25), back=10 behind
            } else {
              // Phase 3: Train exit from ellipse left edge (angle = 3π) -> top-left
              const k = (t - 0.86) / 0.14;
              const smoothK = k * k * (3 - 2 * k);
              x = gsap.utils.interpolate(-radiusX, -edgeX, smoothK);
              y = x * diagSlope;
              scale = gsap.utils.interpolate(0.78, 0.65, smoothK);
              rotateY = gsap.utils.interpolate(-38, -46, smoothK);
              rotateZ = -3;
              opacity = gsap.utils.clamp(0, 1, (1 - k) * 2.5);
              zIndex = 20;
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
      className="relative h-[92dvh] min-h-[580px] flex items-center justify-center overflow-hidden select-none bg-[#060504]"
      style={{ perspective: '1200px' }}
    >
      {/* Subtle White Twinkling Starfield */}
      <canvas
        ref={starsCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
      />

      {/* Very Faint Center Glow (barely-there ambient warmth) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(232, 82, 26, 0.055), transparent 56%)',
        }}
      />

      {/* Subtle Dashed 3D Orbit Track matching the ellipse */}
      <svg
        aria-hidden="true"
        viewBox="-520 -220 1040 440"
        className="pointer-events-none absolute w-[min(86vw,1040px)] h-auto opacity-40"
        style={{ transform: 'rotate(11deg)' }}
      >
        <ellipse
          cx="0"
          cy="0"
          rx="490"
          ry="165"
          fill="none"
          stroke="rgba(232, 82, 26, 0.35)"
          strokeWidth="1.2"
          strokeDasharray="4 9"
        />
      </svg>

      {/* Persistent Center Line inside the Orbit */}
      <div
        ref={centerLineRef}
        className="relative z-25 text-center max-w-md sm:max-w-xl mx-auto px-4 space-y-1.5 will-change-transform pointer-events-none"
      >
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#E8521A]">
          // BEYOND THE FLAGSHIPS
        </span>
        <h3 className="font-display font-extrabold text-xl sm:text-4xl lg:text-5xl tracking-tight text-[#EDEADF]">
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
          className="absolute w-[98px] sm:w-[165px] md:w-[185px] aspect-[16/10] rounded-lg sm:rounded-xl overflow-hidden border border-[#E8521A]/45 bg-[#0C0B09] will-change-transform"
          style={{
            boxShadow:
              '0 12px 32px rgba(0, 0, 0, 0.75), 0 0 12px rgba(232, 82, 26, 0.16)',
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
