export function SplitHoverText({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`group/split inline-flex overflow-hidden relative leading-none ${className}`}>
      <span className="inline-flex transition-transform duration-300 ease-out group-hover/split:-translate-y-full">
        {text.split('').map((ch, idx) => (
          <span key={`a-${idx}`} className="inline-block">
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </span>
      <span
        aria-hidden="true"
        className="inline-flex absolute inset-0 text-[#FF6D04] translate-y-full transition-transform duration-300 ease-out group-hover/split:translate-y-0"
      >
        {text.split('').map((ch, idx) => (
          <span key={`b-${idx}`} className="inline-block">
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </span>
    </span>
  );
}
