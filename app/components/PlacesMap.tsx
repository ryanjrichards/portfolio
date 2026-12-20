import mapData from "../lib/map-data.json";

/** Must match PIN_RADIUS in scripts/build-maps.mjs, which spaces the pins for this size. */
const PIN_RADIUS = 6;

type Pin = {
  /** Set only for the planned move, drawn as an open pin. */
  movingIn?: number;
  city: string;
  region: string;
  /** The label shown beside the pin (a shorter form of city where needed). */
  name: string;
  x: number;
  y: number;
  lx: number;
  ly: number;
  anchor: "start" | "middle" | "end";
};
type Label = { text: string; x: number; y: number; anchor: "start" | "middle" | "end"; size?: number };
type RegionMap = {
  id: string;
  title: string;
  viewBox: string;
  layers: { land: string; nation?: string; borders: string };
  pins: Pin[];
  labels: Label[];
};

const maps = mapData.maps as RegionMap[];

/** How a planned move reads on its card and to screen readers, e.g. "Next: Metro Jacksonville (2027)". */
export const nextLabel = (pin: { city: string; movingIn?: number }) => `Next: ${pin.city} (${pin.movingIn})`;

function RegionMapFigure({ map }: { map: RegionMap }) {
  const label = `${map.title} map, with pins for ${map.pins
    .map((p) => (p.movingIn === undefined ? `${p.city}, ${p.region}` : `${p.region}: ${nextLabel(p)}`))
    .join("; ")}.`;

  return (
    <figure className="overflow-hidden rounded-2xl border border-tan-200/90 dark:border-tan-400/20">
      <svg viewBox={map.viewBox} role="img" aria-label={label} className="block w-full h-auto">
        <rect width="100%" height="100%" className="fill-tan-50 dark:fill-racing-950" />
        {map.layers.nation ? (
          <>
            {/* Neighbouring countries, drawn faintly behind the US. */}
            <path d={map.layers.land} className="fill-tan-100 dark:fill-racing-900" />
            <path d={map.layers.nation} className="fill-tan-200/80 dark:fill-racing-800" />
          </>
        ) : (
          <path d={map.layers.land} className="fill-tan-200/80 dark:fill-racing-800" />
        )}
        <path
          d={map.layers.borders}
          fill="none"
          strokeWidth={1}
          strokeLinejoin="round"
          className="stroke-tan-50 dark:stroke-racing-950"
        />

        {/* State and country names. The halo (a stroke in the background colour, painted under
            the fill) keeps them readable over borders and coastlines. */}
        {map.labels.map((l) => (
          <text
            key={l.text}
            x={l.x}
            y={l.y}
            textAnchor={l.anchor}
            dominantBaseline="central"
            fontSize={l.size ?? 16}
            fontWeight={600}
            letterSpacing="0.06em"
            strokeWidth={5}
            strokeLinejoin="round"
            paintOrder="stroke"
            className="uppercase fill-tan-800 stroke-tan-50 dark:fill-tan-200 dark:stroke-racing-950"
          >
            {l.text}
          </text>
        ))}

        {map.pins.map((pin) => {
          const planned = pin.movingIn !== undefined;
          return (
            <g key={pin.city}>
              {planned ? (
                // The planned move: an open, dashed pin, so it reads as not lived yet.
                <circle
                  cx={pin.x}
                  cy={pin.y}
                  r={PIN_RADIUS}
                  strokeWidth={2.5}
                  strokeDasharray="3 2.5"
                  className="fill-tan-50 stroke-racing-800 dark:fill-racing-950 dark:stroke-tan-400"
                />
              ) : (
                <circle
                  cx={pin.x}
                  cy={pin.y}
                  r={PIN_RADIUS}
                  strokeWidth={2}
                  className="fill-racing-800 stroke-tan-50 dark:fill-tan-400 dark:stroke-racing-950"
                />
              )}
              <text
                x={pin.lx}
                y={pin.ly}
                textAnchor={pin.anchor}
                dominantBaseline="central"
                fontSize={17}
                fontWeight={700}
                strokeWidth={5}
                strokeLinejoin="round"
                paintOrder="stroke"
                className={
                  planned
                    ? "italic fill-racing-800 stroke-tan-50 dark:fill-tan-300 dark:stroke-racing-950"
                    : "fill-racing-900 stroke-tan-50 dark:fill-white dark:stroke-racing-950"
                }
              >
                {planned ? `${pin.name} (${pin.movingIn})` : pin.name}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="px-4 py-2.5 border-t border-tan-200/90 dark:border-tan-400/20">
        <span className="block text-xs font-semibold tracking-[0.18em] uppercase text-tan-700 dark:text-tan-300">
          {map.title}
        </span>
      </figcaption>
    </figure>
  );
}

/** Pre-rendered regional maps (see scripts/build-maps.mjs) with a labelled pin per place. */
export default function PlacesMap() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-4">
      {maps.map((map) => (
        <RegionMapFigure key={map.id} map={map} />
      ))}
    </div>
  );
}
