import mapData from "../lib/map-data.json";

/** Must match PIN_RADIUS in scripts/build-maps.mjs, which spaces the pins for this size. */
const PIN_RADIUS = 15;

type Pin = { n: number; city: string; x: number; y: number; px: number; py: number };
type RegionMap = {
  id: string;
  title: string;
  viewBox: string;
  layers: { land: string; nation?: string; borders: string };
  pins: Pin[];
};

const maps = mapData.maps as RegionMap[];

function RegionMapFigure({ map }: { map: RegionMap }) {
  const label = `${map.title} map, with pins for ${map.pins.map((p) => `${p.city} (${p.n})`).join(", ")}.`;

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

        {map.pins.map((pin) => {
          // Draw a leader line only when the pin was moved far enough off its place to show one.
          const offset = Math.hypot(pin.px - pin.x, pin.py - pin.y) > PIN_RADIUS;
          return (
            <g key={pin.n}>
              {offset && (
                <>
                  <line
                    x1={pin.x}
                    y1={pin.y}
                    x2={pin.px}
                    y2={pin.py}
                    strokeWidth={1.5}
                    className="stroke-racing-800 dark:stroke-tan-400"
                  />
                  <circle cx={pin.x} cy={pin.y} r={2.5} className="fill-racing-800 dark:fill-tan-400" />
                </>
              )}
              <circle
                cx={pin.px}
                cy={pin.py}
                r={PIN_RADIUS}
                strokeWidth={2}
                className="fill-racing-800 stroke-tan-50 dark:fill-tan-400 dark:stroke-racing-950"
              />
              <text
                x={pin.px}
                y={pin.py}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={16}
                fontWeight={700}
                className="fill-tan-50 dark:fill-racing-950"
              >
                {pin.n}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="px-4 py-2.5 text-xs font-semibold tracking-[0.18em] uppercase text-tan-700 dark:text-tan-300 border-t border-tan-200/90 dark:border-tan-400/20">
        {map.title}
      </figcaption>
    </figure>
  );
}

/** Two pre-rendered regional maps (see scripts/build-maps.mjs) with a numbered pin per place. */
export default function PlacesMap() {
  return (
    <div className="grid md:grid-cols-2 gap-5 mb-10">
      {maps.map((map) => (
        <RegionMapFigure key={map.id} map={map} />
      ))}
    </div>
  );
}
