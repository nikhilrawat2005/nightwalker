/**
 * Wishwa-style staggered character-by-character vertical slot-machine flip on hover.
 */
export function SplitHoverText({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`group/flip relative inline-flex overflow-hidden leading-none ${className}`}>
      {Array.from(text).map((char, idx) => {
        const displayChar = char === ' ' ? '\u00A0' : char;
        return (
          <span
            key={idx}
            className="relative inline-block overflow-hidden"
            style={{ lineHeight: 1.08 }}
          >
            <span
              className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/flip:-translate-y-full"
              style={{ transitionDelay: `${idx * 18}ms` }}
            >
              {displayChar}
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-0 inline-block translate-y-full text-[#E8521A] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/flip:translate-y-0"
              style={{ transitionDelay: `${idx * 18}ms` }}
            >
              {displayChar}
            </span>
          </span>
        );
      })}
    </span>
  );
}
