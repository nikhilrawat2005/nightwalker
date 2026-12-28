import { Printer, X } from 'lucide-react';
import { CREDENTIALS, FLAGSHIP_PROJECTS, PROFILE, TECHNICAL_SKILLS, VENTURES_AND_FREELANCE } from '../data/portfolio';

export function ResumeSpecModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Nikhil Rawat Printable Resume"
      className="fixed inset-0 z-50 bg-[#0A0B0D]/90 backdrop-blur-md overflow-y-auto p-3 sm:p-6"
    >
      <button
        type="button"
        aria-label="Close resume backdrop"
        className="fixed inset-0 w-full h-full bg-transparent cursor-default print:hidden"
        onClick={onClose}
      />
      <div
        className="relative z-10 max-w-4xl mx-auto bg-white text-[#111317] rounded-2xl p-6 sm:p-10 shadow-2xl space-y-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gray-200 pb-4 print:hidden">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-wider text-amber-700 font-bold">
              ATS 1-Page Specification
            </span>
            <h2 className="font-display font-bold text-2xl text-[#111317]">{PROFILE.name}</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#111317] text-white text-xs font-semibold hover:bg-black"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="cursor-pointer p-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Resume Body */}
        <div className="space-y-5 text-xs sm:text-sm leading-relaxed">
          <div className="text-center border-b border-gray-300 pb-3">
            <h1 className="font-display font-bold text-2xl text-gray-900">{PROFILE.name}</h1>
            <p className="text-gray-600 mt-1">
              {PROFILE.email} · {PROFILE.phone} · {PROFILE.location}
            </p>
            <p className="text-gray-500 text-xs mt-0.5">
              GitHub: nikhilrawat2005 · LinkedIn: nikhilrawat-dev · LeetCode: nikhilrawat_dev
            </p>
          </div>

          <div>
            <h3 className="font-bold uppercase tracking-wider text-xs text-gray-800 border-b border-gray-200 pb-1 mb-2">
              Summary
            </h3>
            <p className="text-gray-700">
              Full-Stack and AI Software Developer pursuing B.Tech in Computer Science, skilled in Python, TypeScript, Next.js, Node.js, FastAPI, and Three.js. Proven track record engineering high-availability LLM orchestration engines, ArcFace computer vision pipelines, and revenue-generating production web platforms.
            </p>
          </div>

          <div>
            <h3 className="font-bold uppercase tracking-wider text-xs text-gray-800 border-b border-gray-200 pb-1 mb-2">
              Key Engineering Projects
            </h3>
            <div className="space-y-3">
              {FLAGSHIP_PROJECTS.map((p) => (
                <div key={p.id}>
                  <div className="flex flex-wrap justify-between font-semibold text-gray-900">
                    <span>{p.name}</span>
                    <span className="text-gray-500 font-normal">{p.period}</span>
                  </div>
                  <p className="text-[11px] text-gray-500 mb-1">{p.stack.join(' · ')}</p>
                  <ul className="list-disc pl-5 space-y-0.5 text-gray-700 text-xs">
                    {p.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold uppercase tracking-wider text-xs text-gray-800 border-b border-gray-200 pb-1 mb-2">
              Ventures &amp; Freelance Experience
            </h3>
            <div className="space-y-2.5">
              {VENTURES_AND_FREELANCE.map((v) => (
                <div key={v.id}>
                  <div className="flex flex-wrap justify-between font-semibold text-gray-900">
                    <span>{v.name} ({v.category})</span>
                    <span className="text-gray-500 font-normal">{v.period}</span>
                  </div>
                  <p className="text-xs text-gray-700">{v.summary} ({v.impact})</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <h3 className="font-bold uppercase tracking-wider text-xs text-gray-800 border-b border-gray-200 pb-1 mb-2">
                Technical Skills
              </h3>
              <div className="space-y-1 text-xs text-gray-700">
                {TECHNICAL_SKILLS.map((g) => (
                  <p key={g.group}>
                    <strong className="text-gray-900">{g.group}:</strong> {g.items.join(', ')}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold uppercase tracking-wider text-xs text-gray-800 border-b border-gray-200 pb-1 mb-2">
                Education &amp; Certifications
              </h3>
              <p className="text-xs font-semibold text-gray-900">{PROFILE.education.degree}</p>
              <p className="text-xs text-gray-600 mb-2">{PROFILE.education.institution} ({PROFILE.education.period})</p>
              <ul className="list-disc pl-4 space-y-0.5 text-xs text-gray-700">
                {CREDENTIALS.slice(0, 4).map((c) => (
                  <li key={c.title}>{c.title} ({c.date})</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
