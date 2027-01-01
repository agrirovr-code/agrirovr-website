import { LogoBody } from '@/components/layout/Logo';

/** The brand mark driving through the scroll cue: its teal circle turns as the tyre, and the rest stays level. */
export function RollingLogo() {
  return (
    <span className="rolling-logo" aria-hidden="true">
      <svg viewBox="0 0 1178 860">
        <g className="rolling-logo-body" transform="translate(-50 -70)">
          <LogoBody />
        </g>
        <g className="rolling-logo-tyre">
          <circle cx="303" cy="729" r="129" fill="#7de6eb" />
          {/* Spokes show the turning; they fade out at rest, leaving the plain logo */}
          <path
            className="rolling-logo-spokes"
            d="M303 645V813M219 729H387"
            stroke="#0b4249"
            strokeWidth="34"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </span>
  );
}
