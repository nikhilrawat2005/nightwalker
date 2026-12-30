import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface LaptopPreloaderProps {
  onComplete: () => void;
  preloadUrls?: string[];
}

interface TerminalLine {
  id: number;
  text: string;
  tone?: 'prompt' | 'cmd' | 'muted' | 'accent' | 'success';
}

const KEY_ROWS: string[][] = [
  ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'DEL'],
  ['TAB', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\'],
  ['CAPS', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", 'ENTER'],
  ['SHIFT', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', 'SHIFT'],
  ['FN', 'CTRL', 'OPT', 'CMD', 'SPACE', 'CMD', 'OPT', '◄', '▲▼', '►'],
];

const KEY_WIDTHS: Record<string, number> = {
  DEL: 1.65,
  TAB: 1.5,
  '\\': 1.15,
  CAPS: 1.75,
  ENTER: 1.9,
  SHIFT: 2.3,
  CMD: 1.3,
  SPACE: 5.2,
};

function charToKeyLabel(ch: string): string {
  if (ch === ' ') return 'SPACE';
  if (ch === '\n') return 'ENTER';
  if (ch === '"') return "'";
  if (ch === ':') return ';';
  return ch.toUpperCase();
}

export function LaptopPreloader({ onComplete, preloadUrls = [] }: LaptopPreloaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const terminalScrollRef = useRef<HTMLDivElement>(null);

  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [typingCmd, setTypingCmd] = useState('');
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [isPullingUp, setIsPullingUp] = useState(false);

  const preloadList = useMemo(() => preloadUrls, [preloadUrls]);

  // Subtle white/cream (#EDEADF) twinkling starfield behind the laptop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };
    resize();
    window.addEventListener('resize', resize);

    const starCount = window.innerWidth < 640 ? 65 : 110;
    const stars = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: i % 9 === 0 ? 1.55 : i % 3 === 0 ? 1.05 : 0.7,
      baseAlpha: 0.22 + Math.random() * 0.55,
      speed: 0.6 + Math.random() * 1.6,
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

  // Lock page scroll while preloader is active
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Auto-scroll terminal output to bottom as lines stream in
  useEffect(() => {
    const el = terminalScrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [lines, typingCmd]);

  // Main ~8s git sequence + concurrent asset & 3D chunk preloading
  useEffect(() => {
    let cancelled = false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lineId = 1;
    const pushLine = (text: string, tone: TerminalLine['tone'] = 'muted') => {
      if (cancelled) return;
      setLines((prev) => [...prev, { id: lineId++, text, tone }]);
    };

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(resolve, Math.round(ms * 0.37));
        if (cancelled) window.clearTimeout(id);
      });

    const typeCommand = async (cmd: string, charDelayMs: number) => {
      setTypingCmd('');
      for (let i = 0; i < cmd.length; i++) {
        if (cancelled) return;
        const ch = cmd[i];
        setTypingCmd((prev) => prev + ch);
        setActiveKey(charToKeyLabel(ch));
        await wait(charDelayMs + (ch === ' ' ? 24 : Math.random() * 26));
      }
      setActiveKey('ENTER');
      await wait(190);
      setActiveKey(null);
      pushLine(`nikhil@dev:~/nikhil-portfolio$ ${cmd}`, 'cmd');
      setTypingCmd('');
      await wait(260);
    };

    // Background preload promise (3D stage chunk + fonts + critical WebP images)
    const assetsReadyPromise = (async () => {
      const tasks: Promise<unknown>[] = [
        document.fonts?.ready ?? Promise.resolve(),
        import('../three/CinemaStage3D').catch(() => null),
        ...preloadList.map(
          (url) =>
            new Promise<void>((resolve) => {
              const img = new Image();
              img.onload = () => resolve();
              img.onerror = () => resolve();
              img.src = url;
            })
        ),
      ];
      await Promise.race([
        Promise.all(tasks),
        new Promise<void>((resolve) => window.setTimeout(resolve, 7500)),
      ]);
    })();

    const runSequence = async () => {
      if (reduced) {
        pushLine('nikhil@dev:~/nikhil-portfolio$ git push origin main', 'cmd');
        pushLine('✓ Portfolio ready.', 'success');
        setProgress(100);
        await assetsReadyPromise;
        await wait(450);
        if (!cancelled) setIsPullingUp(true);
        return;
      }

      // 0.0s - 1.5s: Boot prompt
      pushLine('Nikhil Rawat — Portfolio Runtime v2.0', 'muted');
      setProgress(6);
      await wait(950);
      pushLine('workspace: ~/nikhil-portfolio  |  branch: main', 'muted');
      await wait(650);

      // 1.6s - 4.0s: git add .
      await typeCommand('git add .', 95);
      setProgress(18);
      pushLine('staged: AI systems, freelance productions & street photography', 'muted');
      await wait(700);

      // 4.7s - 10.6s: git commit
      await typeCommand(
        'git commit -m "feat: ship AI platforms, client products & 3D portfolio"',
        68
      );
      setProgress(42);

      const commitStream: Array<{ text: string; tone: TerminalLine['tone']; delay: number }> = [
        { text: '[main 8f4a21c] feat: ship AI platforms, client products & 3D portfolio', tone: 'accent', delay: 420 },
        { text: ' + flagship/   BoB AI OS · Find Me (ArcFace) · Bloom', tone: 'muted', delay: 380 },
        { text: ' + freelance/  Yagya Foods · The Falcon Tour · Abracore Global', tone: 'muted', delay: 380 },
        { text: ' + ventures/   Pookie Wishes · Street Photography Archive', tone: 'muted', delay: 360 },
        { text: ' + engine/     React 19 · Three.js Cinema Stage · GSAP Motion', tone: 'muted', delay: 360 },
        { text: ' + media/      79 frames optimized to fast WebP stream', tone: 'muted', delay: 420 },
      ];

      for (const item of commitStream) {
        if (cancelled) return;
        pushLine(item.text, item.tone);
        await wait(item.delay);
      }

      setProgress(58);
      await wait(500);

      // ~13.8s - 16.5s: git push origin main
      await typeCommand('git push origin main', 88);
      setProgress(70);

      const pushStream: Array<{ text: string; tone: TerminalLine['tone']; delay: number; pct: number }> = [
        { text: 'Enumerating & compressing production modules... done.', tone: 'muted', delay: 480, pct: 75 },
        { text: '✓ BoB AI OS & Find Me Vision Pipeline        [verified]', tone: 'muted', delay: 460, pct: 80 },
        { text: '✓ Yagya Foods · Falcon Tour · Abracore       [verified]', tone: 'muted', delay: 460, pct: 85 },
        { text: '✓ Pookie Wishes & Photography Archive        [verified]', tone: 'muted', delay: 460, pct: 90 },
        { text: 'Hydrating 3D Cinema Stage & WebP gallery...  [████████████] 100%', tone: 'accent', delay: 560, pct: 95 },
        { text: 'To github.com:nikhilrawat2005/nikhil-portfolio.git', tone: 'muted', delay: 420, pct: 98 },
        { text: '   main -> main  (production live)', tone: 'accent', delay: 460, pct: 100 },
      ];

      for (const item of pushStream) {
        if (cancelled) return;
        pushLine(item.text, item.tone);
        setProgress(item.pct);
        await wait(item.delay);
      }

      await assetsReadyPromise;
      pushLine('✓ Ready. Welcome to Nikhil Rawat — Portfolio.', 'success');
      await wait(700);

      if (!cancelled) {
        setIsPullingUp(true);
      }
    };

    runSequence();

    return () => {
      cancelled = true;
    };
  }, [preloadList]);

  return (
    <motion.div
      aria-label="Loading Nikhil Rawat Portfolio"
      role="status"
      initial={{ y: 0 }}
      animate={isPullingUp ? { y: '-100%' } : { y: 0 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => {
        if (isPullingUp) onComplete();
      }}
      className="fixed inset-0 z-[100] bg-[#0C0B09] flex flex-col items-center justify-center overflow-hidden overscroll-none touch-none px-4 sm:px-6 select-none"
    >
      {/* White/cream little twinkling stars behind the laptop */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
      />

      {/* Subtle ambient glow behind the laptop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[min(85vw,760px)] h-[min(55vh,440px)] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(237, 234, 223, 0.14), rgba(232, 82, 26, 0.08) 45%, transparent 72%)',
        }}
      />

      {/* Precision Curved Laptop Assembly */}
      <div className="relative z-10 w-full max-w-[780px] flex flex-col items-center">
        {/* === TOP LID / DISPLAY === */}
        <div
          className="relative w-[92%] sm:w-[86%] rounded-t-[20px] rounded-b-[8px] p-[9px] sm:p-[12px] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
          style={{
            background: 'linear-gradient(160deg, #2A271E 0%, #151410 38%, #0E0D0B 100%)',
            border: '1px solid rgba(237, 234, 223, 0.14)',
          }}
        >
          {/* Inner dark bezel */}
          <div className="relative rounded-[12px] bg-[#080706] border border-[#242219] overflow-hidden">
            {/* Centered webcam dot */}
            <div className="flex justify-center pt-1.5 pb-1 bg-[#0A0908]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#242219] ring-1 ring-[#EDEADF]/15" />
            </div>

            {/* Clean Screen Glass with Subtle Anti-Reflective Sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20"
              style={{
                background:
                  'linear-gradient(122deg, rgba(237, 234, 223, 0.045) 0%, rgba(237, 234, 223, 0.01) 36%, transparent 54%)',
              }}
            />

            {/* Terminal Window Header */}
            <div className="flex items-center justify-between px-3.5 py-2 border-b border-[#1C1B14] bg-[#0E0D0B]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E8521A]/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#9A9182]/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#4A4840]/80" />
              </div>
              <span className="font-mono-tech text-[10px] sm:text-[11px] text-[#9A9182] tracking-wider">
                nikhil-portfolio — zsh — deploy
              </span>
              <span className="font-mono-tech text-[10px] text-[#E8521A]">
                {progress}%
              </span>
            </div>

            {/* Terminal Output Viewport */}
            <div
              ref={terminalScrollRef}
              className="h-[185px] sm:h-[255px] overflow-hidden px-3 sm:px-5 py-2.5 sm:py-3 font-mono-tech text-[10px] sm:text-[12.5px] leading-[1.6] sm:leading-[1.65] bg-[#080706]"
            >
              <div className="space-y-1">
                {lines.map((line) => (
                  <div
                    key={line.id}
                    className={
                      line.tone === 'cmd'
                        ? 'text-[#EDEADF] font-medium'
                        : line.tone === 'accent'
                          ? 'text-[#E8521A]'
                          : line.tone === 'success'
                            ? 'text-[#EDEADF] font-semibold'
                            : 'text-[#9A9182]'
                    }
                  >
                    {line.text}
                  </div>
                ))}

                {/* Active typing prompt */}
                <div className="text-[#EDEADF] flex items-center flex-wrap">
                  <span className="text-[#E8521A] mr-2">nikhil@dev:~/nikhil-portfolio$</span>
                  <span>{typingCmd}</span>
                  <span className="inline-block w-[7px] h-[14px] ml-0.5 bg-[#EDEADF] animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* === SCULPTED HINGE === */}
        <div
          aria-hidden="true"
          className="w-[74%] h-[7px] rounded-b-sm"
          style={{
            background: 'linear-gradient(180deg, #090807 0%, #2B281F 55%, #12110E 100%)',
            boxShadow: 'inset 0 1px 0 rgba(237,234,223,0.1)',
          }}
        />

        {/* === CURVED UNIBODY KEYBOARD DECK (3D Perspective) === */}
        <div className="w-full flex justify-center" style={{ perspective: '950px' }}>
          <div
            className="w-full rounded-t-[10px] rounded-b-[22px] px-3 sm:px-5 pt-2.5 pb-3.5 shadow-[0_28px_60px_rgba(0,0,0,0.9)]"
            style={{
              transform: 'rotateX(24deg)',
              transformOrigin: 'top center',
              background: 'linear-gradient(180deg, #1E1C16 0%, #151410 68%, #0E0D0A 100%)',
              border: '1px solid rgba(237, 234, 223, 0.14)',
              borderTopColor: 'rgba(237, 234, 223, 0.22)',
            }}
          >
            {/* Recessed Keyboard Well with Light (#EDEADF) Keys */}
            <div className="rounded-[8px] bg-[#0B0A08] border border-[#242219] p-1.5 sm:p-2 space-y-1">
              {KEY_ROWS.map((row, rIdx) => (
                <div key={rIdx} className="flex gap-[3px] sm:gap-[4px]">
                  {row.map((keyLabel, kIdx) => {
                    const isPressed = activeKey === keyLabel;
                    const flexGrow = KEY_WIDTHS[keyLabel] ?? 1;
                    return (
                      <div
                        key={`${rIdx}-${kIdx}`}
                        style={{ flex: `${flexGrow} 1 0%` }}
                        className={`h-[14px] sm:h-[21px] rounded-[2.5px] sm:rounded-[3px] flex items-center justify-center font-mono-tech text-[5.5px] sm:text-[7.5px] font-medium tracking-tight transition-all duration-75 ${
                          isPressed
                            ? 'bg-[#E8521A] text-[#0C0B09] translate-y-[1px] shadow-[0_0_10px_rgba(232,82,26,0.75)]'
                            : 'bg-[#EDEADF] text-[#131210] shadow-[0_1.5px_0_#9A9182]'
                        }`}
                      >
                        {keyLabel === 'SPACE' ? '' : keyLabel}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Chamfered Glass Trackpad */}
            <div className="mt-2 flex justify-center">
              <div
                className="w-[30%] h-[34px] sm:h-[44px] rounded-[7px] border border-[#2A271E]"
                style={{
                  background: 'linear-gradient(180deg, #161511 0%, #11100D 100%)',
                  boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.6)',
                }}
              />
            </div>

            {/* Front Lip & Thumb-Scoop Notch */}
            <div className="mt-2 flex justify-center">
              <div className="w-[14%] h-[4px] rounded-full bg-[#090807] border-b border-[#EDEADF]/15" />
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Progress Strip */}
      <div className="relative z-10 mt-4 flex items-center gap-3 font-mono-tech text-[11px] text-[#9A9182] tracking-widest uppercase">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#E8521A] animate-pulse" />
        <span>Loading Nikhil Rawat Portfolio</span>
        <span className="text-[#EDEADF]">{progress}%</span>
      </div>
    </motion.div>
  );
}
