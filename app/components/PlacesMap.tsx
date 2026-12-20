import mapData from "../lib/map-data.json";

/** Must match PIN_RADIUS in scripts/build-maps.mjs, which spaces the pins for this size. */
const PIN_RADIUS = 15;

type Pin = {
  /** Unset for the planned move, which carries movingIn instead. */
  n?: number;
  movingIn?: number;
  city: string;
  region: string;
  x: number;
  y: number;
  px: number;
  py: number;
};
type Label = { text: string; x: number; y: number; anchor: "start" | "middle" | "end" };
type RegionMap = {
  id: string;
  title: string;
  viewBox: string;
  layers: { land: string; nation?: string; borders: string };
  pins: Pin[];
  labels: Label[];
};

const maps = mapData.maps as RegionMap[];

/** How a planned move reads in the key and to screen readers, e.g. "Next: Metro Jacksonville (2027)". */
export const nextLabel = (pin: { city: string; movingIn?: number }) => `Next: ${pin.city} (${pin.movingIn})`;

function RegionMapFigure({ map }: { map: RegionMap }) {
  const lived = map.pins.filter((p) => p.movingIn === undefined);
  const upcoming = map.pins.filter((p) => p.movingIn !== undefined);
  const label = `${map.title} map, with pins for ${map.pins
    .map((p) => (p.movingIn === undefined ? `${p.city}, ${p.region} (${p.n})` : `${p.region}: ${nextLabel(p)}`))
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
            fontSize={16}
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
          // Draw a leader line only when the pin was moved far enough off its place to show one.
          const offset = Math.hypot(pin.px - pin.x, pin.py - pin.y) > PIN_RADIUS;
          if (pin.movingIn !== undefined) {
            // The planned move: an open, dashed pin with no number, so it reads as not lived yet.
            return (
              <circle
                key={pin.city}
                cx={pin.px}
                cy={pin.py}
                r={PIN_RADIUS - 2}
                strokeWidth={3}
                strokeDasharray="5 4"
                className="fill-tan-50 stroke-racing-800 dark:fill-racing-950 dark:stroke-tan-400"
              />
            );
          }
          return (
            <g key={pin.city}>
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
      <figcaption className="px-4 py-2.5 border-t border-tan-200/90 dark:border-tan-400/20">
        <span className="block text-xs font-semibold tracking-[0.18em] uppercase text-tan-700 dark:text-tan-300">
          {map.title}
        </span>
        {/* On phones the maps stack above both card lists, so each map carries its own key. The
            cards below serve the same purpose side by side on wider screens. */}
        <ol className="md:hidden mt-2.5 grid gap-1.5 text-sm text-tan-900/85 dark:text-tan-100/85">
          {lived.map((pin) => (
            // value: numbers follow the order lived, so one map's pins can skip (1, 2, 3, 5, 6).
            <li key={pin.city} value={pin.n} className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="w-5 h-5 shrink-0 rounded-full flex items-center justify-center text-[11px] font-bold tabular-nums bg-racing-800 text-tan-50 dark:bg-tan-400 dark:text-racing-950"
              >
                {pin.n}
              </span>
              <span>
                <span className="font-semibold text-racing-900 dark:text-white">{pin.city}</span>, {pin.region}
              </span>
            </li>
          ))}
        </ol>
        {upcoming.map((pin) => (
          <p
            key={pin.city}
            className="md:hidden mt-1.5 flex items-center gap-2.5 text-sm text-tan-900/85 dark:text-tan-100/85"
          >
            <span
              aria-hidden="true"
              className="w-5 h-5 shrink-0 rounded-full border-2 border-dashed border-racing-800 dark:border-tan-400"
            />
            <span>
              <span className="font-semibold text-racing-900 dark:text-white">{nextLabel(pin)}</span>, {pin.region}
            </span>
          </p>
        ))}
      </figcaption>
    </figure>
  );
}

/** Pre-rendered regional maps (see scripts/build-maps.mjs) with a numbered pin per place. */
export default function PlacesMap() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
      {maps.map((map) => (
        <RegionMapFigure key={map.id} map={map} />
      ))}
    </div>
  );
}
