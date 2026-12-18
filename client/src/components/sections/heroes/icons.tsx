/*
 * Small custom icon set for the hero, drawn to match the studio style
 * (geometric, 1.75px strokes, rounded joins, one solid accent) instead of
 * generic stock icons.
 */

type P = { className?: string };

/** Prompt glyph for the brief bar: a cobalt key with a ">" chevron and cursor. */
export function PromptGlyph({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="1" y="1" width="22" height="22" rx="7" fill="#2F5BEA" />
      <path d="M7.5 8.5 11 12l-3.5 3.5" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 15.5h3.5" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** Website: browser frame with an address pill. */
export function IconWeb({ className = "" }: P) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
      <rect x="1.5" y="2.5" width="13" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M1.5 6h13" stroke="currentColor" strokeWidth="1.5" />
      <rect x="3.5" y="3.6" width="5" height="1.2" rx="0.6" fill="currentColor" />
    </svg>
  );
}

/** Mobile app: phone with a notch and a home bar. */
export function IconApp({ className = "" }: P) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
      <rect x="4" y="1.5" width="8" height="13" rx="2.2" stroke="currentColor" strokeWidth="1.5" />
      <rect x="6.6" y="3" width="2.8" height="1" rx="0.5" fill="currentColor" />
      <path d="M6.8 12.2h2.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** AI agent: a friendly rounded head with two eye pills and an antenna dot. */
export function IconAgent({ className = "" }: P) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
      <rect x="2" y="4.5" width="12" height="9.5" rx="3.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="5.2" y="7.6" width="1.6" height="3" rx="0.8" fill="currentColor" />
      <rect x="9.2" y="7.6" width="1.6" height="3" rx="0.8" fill="currentColor" />
      <path d="M8 4.5V2.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="2" r="1" fill="currentColor" />
    </svg>
  );
}

/** Larger agent face whose eyes blink now and then (CSS, no JS). */
export function AgentFace({ className = "" }: P) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <rect x="6" y="12" width="36" height="28" rx="11" fill="#F6F8FC" stroke="#16181D" strokeWidth="2" />
      <g className="agent-eyes">
        <rect x="15.5" y="21" width="5" height="9" rx="2.5" fill="#16181D" />
        <rect x="27.5" y="21" width="5" height="9" rx="2.5" fill="#16181D" />
      </g>
      <path d="M24 12V7" stroke="#16181D" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="5" r="2.5" fill="#2F5BEA" />
    </svg>
  );
}

/** Notification bell, geometric. */
export function IconBell({ className = "" }: P) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
      <path d="M4 11V7.5a4 4 0 0 1 8 0V11l1 1.5H3L4 11Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M6.6 14h2.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Soft cobalt tick badge, for trust points and "done" states. */
export function TickBadge({ className = "" }: P) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <circle cx="8" cy="8" r="7.5" fill="#E9EEFC" />
      <path d="m4.8 8.2 2.1 2.1 4.3-4.5" fill="none" stroke="#2F5BEA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
