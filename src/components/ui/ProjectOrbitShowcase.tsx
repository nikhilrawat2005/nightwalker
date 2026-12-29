import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SHOWCASE_ARTIFACTS_3D } from '../../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-driven train showcase: cards enter from one end one behind another,
 * rotate through a smooth 3D arc at the center while revealing "That's not all I have done.",
 * and exit smoothly toward the opposite end.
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
      const totalSpan = 1.65; // normalized scroll window across all cards

      // Set initial positions off-screen right
      cardsRef.current.forEach((el) => {
        if (!el) return;
        gsap.set(el, {
          xPercent: 260,
          y: 70,
          rotateY: -36,
          rotateZ: 7,
          scale: 0.78,
          opacity: 0,
        });
      });

      if (centerLineRef.current) {
        gsap.set(centerLineRef.current, { opacity: 0, y: 24, scale: 0.94 });
      }

      ScrollTrigger.create({
        trigger: stage,
        start: 'top top+=40',
        end: '+=2200',
        pin: true,
        scrub: 0.75,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress; // 0 -> 1

          // Reveal center line as first cards reach center, then keep it visible
          if (centerLineRef.current) {
            const lineAlpha = gsap.utils.clamp(0, 1, (p - 0.14) / 0.18);
            gsap.set(centerLineRef.current, {
              opacity: lineAlpha,
              y: (1 - lineAlpha) * 24,
              scale: 0.94 + lineAlpha * 0.06,
            });
          }

          // Animate each card like a train car passing through a center rotation arc
          cardsRef.current.forEach((el, idx) => {
            if (!el) return;
            const stagger = (idx / Math.max(1, count - 1)) * 0.58;
            // Local progress t in [0, 1] for this card's journey across screen
            const t = gsap.utils.clamp(0, 1, (p * totalSpan - stagger) / 0.92);

            // Horizontal train travel: right (+260%) -> center (0%) -> left (-260%)
            const xPercent = gsap.utils.interpolate(260, -260, t);

            // Smooth parabolic arc: peaks at center (t = 0.5)
            const distFromCenter = Math.abs(t - 0.5) * 2; // 0 at center, 1 at ends
            const arcLift = (1 - distFromCenter * distFromCenter) * -54;
            const scale = 0.76 + (1 - distFromCenter * distFromCenter) * 0.3;

            // Smooth 3D rotation through the center
            const rotateY = gsap.utils.interpolate(-38, 38, t);
            const rotateZ = gsap.utils.interpolate(8, -8, t);

            // Fade in at entry, fade out at exit
            const opacity =
              t <= 0.02 || t >= 0.98
                ? 0
                : t < 0.15
                  ? t / 0.15
                  : t > 0.85
                    ? (1 - t) / 0.15
                    : 1;

            gsap.set(el, {
              xPercent,
              y: 40 + arcLift,
              scale,
              rotateY,
              rotateZ,
              opacity,
              zIndex: Math.round((1 - distFromCenter) * 30),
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
      className="relative h-[86dvh] min-h-[540px] flex flex-col items-center justify-center overflow-hidden select-none"
      style={{ perspective: '1300px' }}
    >
      {/* Subtle track glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 50% 45%, rgba(94, 26, 62, 0.11), transparent 70%)',
        }}
      />

      {/* Train Track Container */}
      <div className="relative w-full h-[230px] sm:h-[280px] flex items-center justify-center">
        {projects.map((item, idx) => (
          <div
            key={item.id}
            ref={(el) => {
              cardsRef.current[idx] = el;
            }}
            className="absolute w-[240px] sm:w-[320px] aspect-[16/10] rounded-xl overflow-hidden border border-[#2C1824] bg-[#0B0A08] shadow-[0_24px_60px_rgba(0,0,0,0.85)] will-change-transform"
          >
            <img
              src={item.texture}
              alt={item.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain p-1.5"
            />
            <div className="absolute inset-x-0 bottom-0 px-3 py-1.5 bg-gradient-to-t from-[#080709] via-[#080709]/80 to-transparent flex items-center justify-between">
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F4F3EE] truncate">
                {item.label}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8E61E] shrink-0" />
            </div>
          </div>
        ))}
      </div>

      {/* Persistent Center Line revealed during center rotation */}
      <div
        ref={centerLineRef}
        className="relative z-40 text-center max-w-3xl mx-auto px-4 pt-6 space-y-2 will-change-transform"
      >
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#C8E61E]">
          // SCROLL TO CONTINUE
        </span>
        <h3 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight text-[#F4F3EE]">
          That&apos;s not all{' '}
          <span className="font-editorial italic font-normal text-[#C8E61E]">I have done.</span>
        </h3>
      </div>
    </div>
  );
}
