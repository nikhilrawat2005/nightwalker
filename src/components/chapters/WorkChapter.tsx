import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { ArrowUpRight, Cpu, Github, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { FLAGSHIP_PROJECTS, PROFILE, VENTURES_AND_FREELANCE } from '../../data/portfolio';
import { BobTelemetryStage } from '../stageshow/BobTelemetryStage';
import { PerspectiveCard3D } from '../ui/PerspectiveCard3D';

gsap.registerPlugin(ScrollTrigger);

interface UnifiedWorkItem {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  summary: string;
  impact: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  imageSrc: string;
  videoSrc?: string;
}

function WorkMediaFrame({ item }: { item: UnifiedWorkItem }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <PerspectiveCard3D intensity={7}>
      <div className="relative rounded-2xl overflow-hidden border border-[#242219] bg-[#131210] shadow-2xl group">
        <div className="aspect-video w-full overflow-hidden bg-[#0C0B09]">
          {item.videoSrc ? (
            <video
              ref={videoRef}
              src={item.videoSrc}
              poster={item.imageSrc}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
          ) : (
            <img
              src={item.imageSrc}
              alt={`${item.title} interface preview`}
              width={1280}
              height={720}
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
          )}
        </div>

        {item.videoSrc && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? `Pause ${item.title} video` : `Play ${item.title} video`}
              className="cursor-pointer p-2.5 rounded-lg bg-[#0C0B09]/85 border border-[#242219] text-[#EDEADF] hover:border-[#E8521A]"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? `Unmute ${item.title} video` : `Mute ${item.title} video`}
              className="cursor-pointer p-2.5 rounded-lg bg-[#0C0B09]/85 border border-[#242219] text-[#EDEADF] hover:border-[#E8521A]"
            >
              {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        )}
      </div>
    </PerspectiveCard3D>
  );
}

export function WorkChapter() {
  const zigZagRef = useRef<HTMLDivElement>(null);
  const svgGlowPathRef = useRef<SVGPathElement>(null);
  const svgCorePathRef = useRef<SVGPathElement>(null);
  const [telemetryOpen, setTelemetryOpen] = useState(true);
  const [telemetryTab, setTelemetryTab] = useState<'bob' | 'findme' | 'bloom'>('bob');

  const items: UnifiedWorkItem[] = useMemo(() => {
    const mappedFlagships: UnifiedWorkItem[] = FLAGSHIP_PROJECTS.map((p) => ({
      id: p.id,
      index: p.index,
      eyebrow: `SYSTEM // ${p.period}`,
      title: p.name,
      summary: p.bullets[0] || p.tagline,
      impact: p.metrics.map((m) => `${m.value} ${m.label}`).join(' · '),
      stack: p.stack.slice(0, 6),
      repoUrl: p.repoUrl,
      liveUrl: p.liveUrl,
      imageSrc: p.previewImage,
    }));

    const mappedVentures: UnifiedWorkItem[] = VENTURES_AND_FREELANCE.map((v, i) => ({
      id: v.id,
      index: `0${i + 4}`,
      eyebrow: `${v.badge} // ${v.period}`,
      title: v.name,
      summary: v.summary,
      impact: v.impact,
      stack: v.stack.slice(0, 6),
      liveUrl: v.liveUrl,
      imageSrc: v.posterPhoto || './assets/media/pookie-hero.webp',
      videoSrc: v.videoSrc,
    }));

    return [...mappedFlagships, ...mappedVentures];
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const core = svgCorePathRef.current;
    const glow = svgGlowPathRef.current;
    const zigZag = zigZagRef.current;
    if (!core || !glow || !zigZag || reduced) return;

    const length = core.getTotalLength();
    gsap.set([core, glow], { strokeDasharray: length, strokeDashoffset: length });

    const ctx = gsap.context(() => {
      gsap.to([core, glow], {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: zigZag,
          start: 'top center+=120',
          end: 'bottom center',
          scrub: 0.9,
        },
      });
    }, zigZagRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="act-work"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#0C0B09] border-t border-[#1C1B14] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto space-y-16 sm:space-y-24 relative z-10">
        {/* Selected Work Header matching wishwa-work-top */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#242219] pb-8">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#9A9182]">
              // 02 // SELECTED WORK
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight text-[#EDEADF]">
              Projects that{' '}
              <span className="font-editorial italic font-normal text-[#E8521A] block sm:inline">
                ship.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#9A9182]">
              Curated systems, computer vision engines, automated digital business, and shipped client productions.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setTelemetryOpen((v) => !v)}
            className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#242219] bg-[#131210] text-xs font-mono-tech uppercase tracking-wider text-[#EDEADF] hover:border-[#E8521A] transition-colors self-start"
          >
            <Cpu className="w-4 h-4 text-[#E8521A]" />
            <span>{telemetryOpen ? 'Hide Pipeline Stageshow' : 'Open Pipeline Stageshow'}</span>
          </button>
        </div>

        {/* Collapsible Live Stageshow Architecture Walkthrough */}
        {telemetryOpen && (
          <div className="max-w-4xl">
            <BobTelemetryStage activeTab={telemetryTab} onSelectTab={setTelemetryTab} />
          </div>
        )}

        {/* Alternating Asymmetric Zig-Zag Rows with Scroll-Drawn Vermilion Ribbon */}
        <div ref={zigZagRef} className="relative space-y-20 sm:space-y-28">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 3200"
            preserveAspectRatio="none"
            className="pointer-events-none hidden lg:block absolute inset-0 w-full h-full z-0 opacity-75"
          >
            <defs>
              <filter id="vermilion-glow" x="-20%" y="-5%" width="140%" height="110%">
                <feGaussianBlur stdDeviation="12" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              ref={svgGlowPathRef}
              d="M 320 80 C 960 320, 960 560, 320 820 C -160 1040, 960 1260, 880 1560 C 800 1860, 180 2040, 260 2340 C 340 2640, 960 2800, 580 3140"
              fill="none"
              stroke="#E8521A"
              strokeOpacity="0.34"
              strokeWidth="22"
              strokeLinecap="round"
              filter="url(#vermilion-glow)"
            />
            <path
              ref={svgCorePathRef}
              d="M 320 80 C 960 320, 960 560, 320 820 C -160 1040, 960 1260, 880 1560 C 800 1860, 180 2040, 260 2340 C 340 2640, 960 2800, 580 3140"
              fill="none"
              stroke="#E8521A"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </svg>
          <div className="relative z-10 space-y-20 sm:space-y-28">
          {items.map((item, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`md:col-span-1 lg:col-span-6 ${
                    reversed ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  <WorkMediaFrame item={item} />
                </div>

                <div
                  className={`md:col-span-1 lg:col-span-6 space-y-4 ${
                    reversed ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <div className="flex items-center gap-2.5 font-mono-tech text-xs">
                    <span className="text-[#E8521A] font-bold">// {item.index}</span>
                    <span className="text-[#4A4840]">·</span>
                    <span className="text-[#9A9182] uppercase tracking-wider">{item.eyebrow}</span>
                  </div>

                  <h3 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#EDEADF] tracking-tight">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#9A9182] leading-relaxed">
                    {item.summary}
                  </p>

                  <div className="rounded-xl bg-[#131210]/90 border border-[#242219] px-3.5 py-2.5 font-mono-tech text-[11px] text-[#E8521A]">
                    {item.impact}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1 font-mono-tech text-[11px] uppercase tracking-wider text-[#EDEADF]/80">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#18170F] border border-[#242219]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    {item.repoUrl && (
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-pointer inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#EDEADF] hover:text-[#E8521A] transition-colors py-1.5"
                      >
                        <Github className="w-4 h-4" />
                        <span>Source Code</span>
                      </a>
                    )}
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-pointer inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#E8521A] hover:text-[#EDEADF] transition-colors py-1.5"
                      >
                        <span>Live Production</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
          </div>
        </div>

        {/* Bottom Editorial Statement matching wishwa-work footer */}
        <div className="pt-8 border-t border-[#242219] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <p className="font-display font-semibold text-xl sm:text-2xl text-[#9A9182] max-w-xl leading-snug">
            Every system is built to bridge real distributed engineering, sharp 3D motion, and production reliability.
          </p>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#EDEADF] hover:text-[#E8521A] transition-colors py-2 shrink-0"
          >
            <span>View All on GitHub</span>
            <ArrowUpRight className="w-4 h-4 text-[#E8521A]" />
          </a>
        </div>
      </div>
    </section>
  );
}
