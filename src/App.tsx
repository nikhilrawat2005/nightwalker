import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ChapterMapNav } from './components/ChapterMapNav';
import { SmoothScroll } from './components/SmoothScroll';
import { PrologueHero } from './components/chapters/PrologueHero';
import { AboutChapter } from './components/chapters/AboutChapter';
import { WorkChapter } from './components/chapters/WorkChapter';
import { SkillsChapter } from './components/chapters/SkillsChapter';
import { LensChapter } from './components/chapters/LensChapter';
import { ContactFooterChapter } from './components/chapters/ContactFooterChapter';
import { EditorialCursor } from './components/ui/EditorialCursor';
import { LaptopPreloader } from './components/ui/LaptopPreloader';
import { PINBOARD_PHOTOS } from './data/portfolio';

const CinemaStage3D = lazy(() =>
  import('./components/three/CinemaStage3D').then((m) => ({ default: m.CinemaStage3D }))
);

const CHAPTER_IDS = ['act-prologue', 'act-about', 'act-work', 'act-skills', 'act-lens', 'act-contact'];
const PRELOAD_ASSETS = [
  './assets/media/nikhil-mountain-hero.webp',
  './assets/media/bob.webp',
  './assets/media/findme-live.webp',
  './assets/media/nexora.webp',
  './assets/media/pookiewishes.webp',
  './assets/media/aether.webp',
  './assets/media/nikhil-footer-bg.webp',
  './assets/media/nikhil-footer-horizon.webp',
  ...PINBOARD_PHOTOS,
];

export function App() {
  const scrollProgressRef = useRef(0);
  const [activeChapter, setActiveChapter] = useState('act-prologue');
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const sections = CHAPTER_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveChapter(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.65] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <SmoothScroll scrollProgressRef={scrollProgressRef} enabled={introDone}>
      {!introDone && (
        <LaptopPreloader
          preloadUrls={PRELOAD_ASSETS}
          onComplete={() => setIntroDone(true)}
        />
      )}
      <div className="relative min-h-screen text-[#EDEADF]">
        <div className="cinema-grain" aria-hidden="true" />
        <EditorialCursor />

        <Suspense fallback={null}>
          <CinemaStage3D scrollProgressRef={scrollProgressRef} />
        </Suspense>

        <ChapterMapNav activeChapter={activeChapter} />

        <main className="relative z-10">
          <PrologueHero />
          <AboutChapter />
          <WorkChapter />
          <SkillsChapter />
          <LensChapter />
          <ContactFooterChapter />
        </main>
      </div>
    </SmoothScroll>
  );
}

export default App;
