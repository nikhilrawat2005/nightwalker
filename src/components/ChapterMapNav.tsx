import { useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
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

export function ChapterMapNav({
  activeChapter,
  onOpenResume,
}: {
  activeChapter: string;
  onOpenResume: () => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleJump = (id: string) => {
    setMobileOpen(false);
    jumpToSection(id);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 h-14 border-b border-[#242219] bg-[#0C0B09]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <nav aria-label="Primary chapters" className="hidden lg:flex items-center gap-5">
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

          <a
            href="#act-prologue"
            onClick={(e) => {
              e.preventDefault();
              handleJump('act-prologue');
            }}
            className="cursor-pointer flex items-center gap-2.5 group shrink-0 lg:mx-auto"
          >
            <span className="w-7 h-7 rounded bg-[#E8521A] text-[#0C0B09] font-display font-extrabold text-xs flex items-center justify-center tracking-tight">
              NR
            </span>
            <span className="font-display font-extrabold text-sm tracking-[0.12em] text-[#EDEADF] group-hover:text-[#E8521A] transition-colors uppercase whitespace-nowrap">
              NIKHIL RAWAT
            </span>
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenResume}
              className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E8521A]/45 bg-[#E8521A]/10 text-[#EDEADF] hover:bg-[#E8521A] hover:text-[#0C0B09] font-mono-tech text-[11px] uppercase tracking-wider font-medium transition-colors whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5 text-[#E8521A] group-hover:text-current" />
              <span>Resume PDF</span>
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

      {/* Right-Edge Fixed Chapter Spine Indicator (Desktop) */}
      <aside
        aria-label="Section scroll spine"
        className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5"
      >
        {CHAPTER_MARKS.map((mark) => {
          const active = activeChapter === mark.id;
          return (
            <button
              key={mark.id}
              type="button"
              onClick={() => handleJump(mark.id)}
              title={`${mark.code} ${mark.label}`}
              aria-label={`Jump to ${mark.label}`}
              className="cursor-pointer group flex items-center gap-2 py-0.5"
            >
              <span
                className={`font-mono-tech text-[9px] uppercase tracking-widest transition-opacity ${
                  active ? 'opacity-100 text-[#E8521A]' : 'opacity-0 group-hover:opacity-80 text-[#9A9182]'
                }`}
              >
                {mark.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active ? 'w-1 h-7 bg-[#E8521A]' : 'w-0.5 h-5 bg-[#242219] group-hover:bg-[#9A9182]'
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
