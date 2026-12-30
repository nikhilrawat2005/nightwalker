import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { PROFILE } from '../../data/portfolio';

/**
 * Interactive GitHub Octocat motion stage with smooth cursor-tracking eyes & head tilt.
 */
export function GitHubOctocatStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [isTracking, setIsTracking] = useState(false);

  const rawEyeX = useMotionValue(0);
  const rawEyeY = useMotionValue(0);
  const rawHeadX = useMotionValue(0);
  const rawHeadY = useMotionValue(0);

  const eyeX = useSpring(rawEyeX, { stiffness: 280, damping: 24, mass: 0.4 });
  const eyeY = useSpring(rawEyeY, { stiffness: 280, damping: 24, mass: 0.4 });
  const headX = useSpring(rawHeadX, { stiffness: 180, damping: 22, mass: 0.6 });
  const headY = useSpring(rawHeadY, { stiffness: 180, damping: 22, mass: 0.6 });

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const onPointerMove = (e: PointerEvent) => {
      const box = stageRef.current?.getBoundingClientRect();
      if (!box) return;

      const cx = box.left + box.width * 0.5;
      const cy = box.top + box.height * 0.42;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;

      // Smooth saturation curve so nearby & far cursor positions both feel natural
      const strength = Math.min(1, dist / 260);
      const nx = (dx / dist) * strength;
      const ny = (dy / dist) * strength;

      rawEyeX.set(nx * 4.4);
      rawEyeY.set(ny * 2.8);
      rawHeadX.set(nx * 2.4);
      rawHeadY.set(ny * 1.6);
      setIsTracking(true);
    };

    const onPointerLeave = () => {
      rawEyeX.set(0);
      rawEyeY.set(0);
      rawHeadX.set(0);
      rawHeadY.set(0);
      setIsTracking(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [rawEyeX, rawEyeY, rawHeadX, rawHeadY]);

  return (
    <a
      href={PROFILE.links.github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit Nikhil Rawat on GitHub"
      className="group relative block rounded-2xl overflow-hidden border border-[#242219] bg-[#0C0B09] p-5 sm:p-7 hover:border-[#E8521A]/60 transition-colors duration-300"
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle at 22% 50%, rgba(232, 82, 26, 0.16), transparent 60%)',
        }}
      />

      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left: Interactive Cursor-Tracking Octocat Stage */}
        <div
          ref={stageRef}
          className="relative w-40 h-40 sm:w-44 sm:h-44 shrink-0 flex items-center justify-center rounded-2xl bg-[#131210] border border-[#242219] group-hover:border-[#E8521A]/40 transition-colors duration-300 overflow-hidden"
        >
          {/* Subtle grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'linear-gradient(to right, #242219 1px, transparent 1px), linear-gradient(to bottom, #242219 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          />

          {/* Radar / stage corner telemetry */}
          <span className="absolute top-2.5 left-3 font-mono-tech text-[8.5px] tracking-wider text-[#E8521A] uppercase">
            {isTracking ? 'TRACK // LOCKED' : 'IDLE // SCAN'}
          </span>
          <motion.span
            animate={{ y: [-4, 6, -4], opacity: [0.25, 0.85, 0.25] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
            className="absolute bottom-2.5 right-3 font-mono-tech text-[9px] text-[#EDEADF]/70"
          >
            &lt;/&gt;
          </motion.span>

          {/* Animated Cat Silhouette */}
          <motion.svg
            viewBox="0 0 120 120"
            className="w-32 h-32 relative z-10"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Subtle Stage Shadow */}
            <ellipse cx="60" cy="102" rx="24" ry="4" fill="#090807" opacity="0.7" />

            {/* Wagging Tail */}
            <motion.path
              d="M 35 88 C 14 88, 10 66, 22 58 C 28 54, 30 62, 24 67 C 19 72, 24 81, 36 81"
              fill="none"
              stroke="#E8521A"
              strokeWidth="4.5"
              strokeLinecap="round"
              style={{ transformOrigin: '36px 84px' }}
              animate={{ rotate: [-10, 14, -10] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Body */}
            <path
              d="M 38 99 C 38 74, 46 66, 60 66 C 74 66, 82 74, 82 99 Z"
              fill="#EDEADF"
            />
            {/* Subtle Chest Badge */}
            <path
              d="M 55 77 L 60 72 L 65 77 L 60 82 Z"
              fill="#E8521A"
              opacity="0.85"
            />

            {/* Head + Ears (Follows cursor subtly) */}
            <motion.g style={{ x: headX, y: headY }}>
              {/* Left Ear */}
              <path d="M 36 40 L 33 19 L 50 31 Z" fill="#EDEADF" />
              {/* Right Ear */}
              <path d="M 84 40 L 87 19 L 70 31 Z" fill="#EDEADF" />
              {/* Inner Ears */}
              <path d="M 38 37 L 36.5 24 L 47 32 Z" fill="#E8521A" />
              <path d="M 82 37 L 83.5 24 L 73 32 Z" fill="#E8521A" />

              {/* Head Silhouette */}
              <ellipse cx="60" cy="48" rx="26.5" ry="21.5" fill="#EDEADF" />

              {/* Whiskers */}
              <g stroke="#242219" strokeWidth="1.2" strokeLinecap="round" opacity="0.55">
                <line x1="27" y1="48" x2="36" y2="49" />
                <line x1="26" y1="53" x2="36" y2="52" />
                <line x1="84" y1="49" x2="93" y2="48" />
                <line x1="84" y1="52" x2="94" y2="53" />
              </g>

              {/* Face Visor */}
              <rect
                x="38"
                y="38"
                width="44"
                height="19"
                rx="9.5"
                fill="#131210"
                stroke="#242219"
                strokeWidth="1"
              />

              {/* Subtle Visor Glass Sheen */}
              <path
                d="M 44 40.5 L 55 40.5 L 48 54 L 42 54 Z"
                fill="#EDEADF"
                opacity="0.06"
              />

              {/* Cursor-Tracking Eyes (with natural blink) */}
              <motion.g
                style={{ x: eyeX, y: eyeY }}
              >
                {/* Left Eye */}
                <motion.g
                  style={{ transformOrigin: '50px 47.5px' }}
                  animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
                  transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.9, 0.93, 0.96, 1] }}
                >
                  <circle cx="50" cy="47.5" r="4.2" fill="#E8521A" />
                  <circle cx="51.2" cy="46.2" r="1.3" fill="#EDEADF" />
                </motion.g>

                {/* Right Eye */}
                <motion.g
                  style={{ transformOrigin: '70px 47.5px' }}
                  animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
                  transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.9, 0.93, 0.96, 1] }}
                >
                  <circle cx="70" cy="47.5" r="4.2" fill="#E8521A" />
                  <circle cx="71.2" cy="46.2" r="1.3" fill="#EDEADF" />
                </motion.g>
              </motion.g>

              {/* Tiny Nose */}
              <path d="M 58.5 59.5 L 61.5 59.5 L 60 61.5 Z" fill="#131210" opacity="0.65" />
            </motion.g>
          </motion.svg>
        </div>

        {/* Right: Editorial Copy & Link */}
        <div className="flex-1 space-y-3 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#131210] border border-[#242219] font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#E8521A]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8521A] motion-safe:animate-pulse" />
            <span>OPEN SOURCE // GITHUB</span>
          </div>
          <p className="font-display font-semibold text-xl sm:text-2xl text-[#EDEADF] leading-snug">
            Every system is built to bridge real distributed engineering, sharp motion, and production reliability.
          </p>
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E8521A] group-hover:text-[#EDEADF] transition-colors pt-1">
            <span>View All Repositories on GitHub</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </div>
    </a>
  );
}
