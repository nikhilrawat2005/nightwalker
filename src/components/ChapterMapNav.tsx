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
      <header className="fixed top-0 inset-x-0 z-50 h-14 border-b border-[#2C1824] bg-[#080709]/85 backdrop-blur-md">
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
                    isActive ? 'text-[#C8E61E] font-semibold' : 'text-[#A69FA4] hover:text-[#F4F3EE]'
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
            <span className="w-7 h-7 rounded bg-[#C8E61E] text-[#080709] font-display font-extrabold text-xs flex items-center justify-center tracking-tight">
              NR
            </span>
            <span className="font-display font-extrabold text-sm tracking-[0.12em] text-[#F4F3EE] group-hover:text-[#C8E61E] transition-colors uppercase whitespace-nowrap">
              NIKHIL RAWAT
            </span>
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenResume}
              className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#C8E61E]/45 bg-[#C8E61E]/10 text-[#F4F3EE] hover:bg-[#C8E61E] hover:text-[#080709] font-mono-tech text-[11px] uppercase tracking-wider font-medium transition-colors whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5 text-[#C8E61E] group-hover:text-current" />
              <span>Resume PDF</span>
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden cursor-pointer p-2.5 rounded-lg border border-[#2C1824] text-[#F4F3EE] hover:border-[#C8E61E]"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-[#080709]/95 backdrop-blur-lg border-b border-[#2C1824] px-4 py-4 space-y-2">
            {CHAPTER_MARKS.map((mark) => (
              <button
                key={mark.id}
                type="button"
                onClick={() => handleJump(mark.id)}
                className="w-full cursor-pointer flex items-center justify-between px-3 py-3 rounded-lg bg-[#110C10] border border-[#2C1824] text-left font-mono-tech text-xs text-[#F4F3EE] uppercase tracking-wider"
              >
                <span>
                  <span className="text-[#C8E61E] mr-2">// {mark.code}</span>
                  {mark.label}
                </span>
                <span className="text-[#A69FA4]">Jump</span>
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
                  active ? 'opacity-100 text-[#C8E61E]' : 'opacity-0 group-hover:opacity-80 text-[#A69FA4]'
                }`}
              >
                {mark.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active ? 'w-1 h-7 bg-[#C8E61E]' : 'w-0.5 h-5 bg-[#2C1824] group-hover:bg-[#A69FA4]'
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
