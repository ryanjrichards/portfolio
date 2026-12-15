const LEFT_R_PATH =
  "M 13 23 H 33.5 C 42 23 46.5 28 46.5 38 C 46.5 45.5 43 50.6 37 52.4 L 47.5 77 H 36.8 L 27.4 54 H 23 V 77 H 13 Z " +
  "M 23 32 V 45 H 32 C 35.4 45 37.2 42.6 37.2 38.4 C 37.2 34.2 35.4 32 32 32 Z";

const RIGHT_R_PATH =
  "M 53 23 H 73.5 C 82 23 86.5 28 86.5 38 C 86.5 45.5 83 50.6 77 52.4 L 87.5 77 H 76.8 L 67.4 54 H 63 V 77 H 53 Z " +
  "M 63 32 V 45 H 72 C 75.4 45 77.2 42.6 77.2 38.4 C 77.2 34.2 75.4 32 72 32 Z";

/**
 * Clean flat geometric RR wordmark on solid British Racing Green, sized for legible
 * recognition down to 16x16 browser tabs.
 */
export function BrandMarkSvg({ size }: { size: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 100 100"
    >
      <rect x="0" y="0" width="100" height="100" rx="20" fill="#0E3225" />
      <path d={LEFT_R_PATH} fill="#FFFFFF" fillRule="evenodd" />
      <path d={RIGHT_R_PATH} fill="#FFFFFF" fillRule="evenodd" />
    </svg>
  );
}
