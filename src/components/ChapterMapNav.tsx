import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SplitHoverText } from './ui/SplitHoverText';

interface ChapterMark {
  id: string;
  code: string;
  label: string;
}

const CHAPTER_MARKS: ChapterMark[] = [
  { id: 'act-prologue', code: '00', label: 'Hero' },
  { id: 'act-about', code: '01', label: 'About' },
  { id: 'act-work', code: '02', label: 'Work' },
  { id: 'act-skills', code: '03', label: 'Skills' },
  { id: 'act-lens', code: '04', label: 'Gallery' },
  { id: 'act-contact', code: '05', label: 'Contact' },
];

export function jumpToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const win = window as unknown as {
    __lenis?: { scrollTo: (target: HTMLElement | number, opts?: Record<string, unknown>) => void };
  };
  if (win.__lenis) {
    win.__lenis.scrollTo(el, { offset: -56, duration: 1.05 });
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function ChapterMapNav({ activeChapter }: { activeChapter: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleJump = (id: string) => {
    setMobileOpen(false);
    jumpToSection(id);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 h-16 bg-gradient-to-b from-[#0C0B09]/85 to-transparent backdrop-blur-sm">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <a
            href="#act-prologue"
            onClick={(e) => {
              e.preventDefault();
              handleJump('act-prologue');
            }}
            className="cursor-pointer font-display font-extrabold text-sm tracking-[0.14em] text-[#EDEADF] hover:text-[#E8521A] transition-colors uppercase whitespace-nowrap"
          >
            NIKHIL RAWAT
          </a>

          <nav aria-label="Primary chapters" className="hidden lg:flex items-center gap-7">
            {CHAPTER_MARKS.slice(1).map((mark) => {
              const isActive = activeChapter === mark.id;
              return (
                <button
                  key={mark.id}
                  type="button"
                  onClick={() => handleJump(mark.id)}
                  className={`cursor-pointer font-mono-tech text-[11px] uppercase tracking-[0.18em] transition-colors whitespace-nowrap py-2 ${
                    isActive ? 'text-[#E8521A] font-semibold' : 'text-[#9A9182] hover:text-[#EDEADF]'
                  }`}
                >
                  <SplitHoverText text={mark.label} />
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleJump('act-contact')}
              className="hidden sm:inline-flex cursor-pointer font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#EDEADF] hover:text-[#E8521A] transition-colors py-2"
            >
              <SplitHoverText text="Get in touch" />
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden cursor-pointer p-2.5 rounded-lg border border-[#242219] text-[#EDEADF] hover:border-[#E8521A]"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-[#0C0B09]/95 backdrop-blur-lg border-b border-[#242219] px-4 py-4 space-y-2">
            {CHAPTER_MARKS.map((mark) => (
              <button
                key={mark.id}
                type="button"
                onClick={() => handleJump(mark.id)}
                className="w-full cursor-pointer flex items-center justify-between px-3 py-3 rounded-lg bg-[#131210] border border-[#242219] text-left font-mono-tech text-xs text-[#EDEADF] uppercase tracking-wider"
              >
                <span>
                  <span className="text-[#E8521A] mr-2">// {mark.code}</span>
                  {mark.label}
                </span>
                <span className="text-[#9A9182]">Jump</span>
              </button>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
