interface LogoProps {
  variant?: 'header' | 'footer';
  className?: string;
  /** Light version for dark backgrounds. */
  onDark?: boolean;
}

const Y = '#2F5BEA';
const HEAVY = "'Russo One', 'Arial Black', sans-serif";
const ITALIC = "'Exo 2', 'Arial', sans-serif";

/**
 * Web Nova Crew Technologies logo, recreated from the brand logo in the site colours:
 * heavy "WEB NOVA", a "CREW" pill with lines on both sides, and italic "Technologies".
 * Drawn as SVG so it stays sharp at every size.
 */
export function Logo({ variant = 'header', className = '', onDark = false }: LogoProps) {
  const dark = onDark;
  const ink = dark ? '#ffffff' : '#16181D';
  const nova = dark ? '#ffffff' : Y;
  const line = dark ? '#ffffff' : '#16181D';
  const height = variant === 'footer' ? 84 : 56;

  return (
    <svg
      viewBox="0 0 300 150"
      height={height}
      className={`w-auto ${className}`}
      role="img"
      aria-label="Web Nova Crew Technologies"
    >
      {/* WEB NOVA */}
      <text x="150" y="52" textAnchor="middle" fontFamily={HEAVY} fontSize="52" textLength="284" lengthAdjust="spacingAndGlyphs">
        <tspan fill={ink}>WEB </tspan>
        <tspan fill={nova}>NOVA</tspan>
      </text>

      {/* CREW pill with side lines */}
      <rect x="8" y="78.5" width="54" height="5" rx="2.5" fill={line} />
      <rect x="238" y="78.5" width="54" height="5" rx="2.5" fill={line} />
      <rect x="72" y="63" width="156" height="36" rx="18" fill={Y} stroke={Y} strokeWidth="2.5" />
      <text
        x="150"
        y="91"
        textAnchor="middle"
        fontFamily={HEAVY}
        fontSize="28"
        fill="#ffffff"
        textLength="104"
        lengthAdjust="spacingAndGlyphs"
        transform="skewX(-12) translate(19 0)"
      >
        CREW
      </text>

      {/* Technologies */}
      <text
        x="150"
        y="138"
        textAnchor="middle"
        fontFamily={ITALIC}
        fontWeight="700"
        fontSize="34"
        fill={ink}
        textLength="262"
        lengthAdjust="spacingAndGlyphs"
        transform="skewX(-10) translate(24 0)"
      >
        Technologies
      </text>
    </svg>
  );
}
