const LEFT_R_PATH =
  "M 16 17 H 37 C 45.5 17 50 22.2 50 32.5 C 50 40.8 46.2 46.2 39.8 48 L 51.5 73 H 40.2 L 30.2 49.5 H 26 V 73 H 16 Z " +
  "M 26 26.5 V 40 H 35.5 C 38.8 40 40.5 37.6 40.5 33.2 C 40.5 28.8 38.8 26.5 35.5 26.5 Z";

const RIGHT_R_OUTER =
  "M 48 27 H 69 C 77.5 27 82 32.2 82 42.5 C 82 50.8 78.2 56.2 71.8 58 L 83.5 83 H 72.2 L 62.2 59.5 H 58 V 83 H 48 Z";

const RIGHT_R_PATH =
  RIGHT_R_OUTER +
  " M 58 36.5 V 50 H 67.5 C 70.8 50 72.5 47.6 72.5 43.2 C 72.5 38.8 70.8 36.5 67.5 36.5 Z";

/**
 * Geometric interlocking RR corporate monogram rendered inside a British Racing Green
 * squircle with metallic champagne-gold accent. Coordinates are pre-baked (no transforms)
 * for identical rendering across Next.js Satori (ImageResponse) and standalone SVG.
 */
export function BrandMarkSvg({ size }: { size: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 100 100"
    >
      <defs>
        <linearGradient id="rrBg" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#144332" />
          <stop offset="100%" stopColor="#061812" />
        </linearGradient>
        <linearGradient id="rrGold" x1="48" y1="27" x2="84" y2="83" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EAD7B7" />
          <stop offset="100%" stopColor="#C2955E" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="100" height="100" rx="22" fill="url(#rrBg)" />
      <rect
        x="1.5"
        y="1.5"
        width="97"
        height="97"
        rx="20.5"
        fill="none"
        stroke="#C2955E"
        strokeOpacity="0.48"
        strokeWidth="1.5"
      />

      <path d={LEFT_R_PATH} fill="#FAF6EF" fillRule="evenodd" />
      <path
        d={RIGHT_R_OUTER}
        fill="url(#rrBg)"
        stroke="url(#rrBg)"
        strokeWidth="5.5"
        strokeLinejoin="round"
      />
      <path d={RIGHT_R_PATH} fill="url(#rrGold)" fillRule="evenodd" />
    </svg>
  );
}
