import Image from "next/image";
import Link from "next/link";
import FadeIn from "./FadeIn";
import PlacesMap, { nextLabel } from "./PlacesMap";
import { communityRoles, countryCount, placeCount, placeGroups, vehicleGroups } from "../lib/interests";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
      <p className="text-xs font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
        {children}
      </p>
    </div>
  );
}

export default function BeyondWork() {
  return (
    <section aria-labelledby="beyond-work-title" className="pt-28 pb-20 min-h-dvh bg-white dark:bg-racing-900">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <Eyebrow>BEYOND WORK</Eyebrow>
          <h1
            id="beyond-work-title"
            className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-racing-900 dark:text-white"
          >
            Places &amp; <span className="text-racing-700 dark:text-tan-300">interests</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-[17px] text-tan-900/85 dark:text-tan-100/85 leading-[1.75]">
            Outside of work, I&apos;ve lived in {placeCount} places across {countryCount} countries,
            and I&apos;m into cars and motorcycles.
          </p>
        </FadeIn>

        {/* Places */}
        <FadeIn delay={60}>
          <section aria-labelledby="places-title" className="mt-14 pt-10 border-t border-tan-200/85 dark:border-tan-400/20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <h2
                id="places-title"
                className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-racing-900 dark:text-white"
              >
                Places I&apos;ve called home
              </h2>
              <p className="text-sm font-medium text-tan-700 dark:text-tan-300 tabular-nums">
                {placeCount} places · {countryCount} countries
              </p>
            </div>

            <PlacesMap />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {placeGroups.map((group) => (
                <div key={group.label}>
                  <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-tan-700 dark:text-tan-300 mb-4">
                    {group.label}
                  </h3>
                  <ul className="grid grid-cols-2 gap-3">
                    {group.places.map((place) =>
                      place.movingIn === undefined ? (
                      <li
                        key={place.city}
                        className="flex items-start gap-3 rounded-xl border border-tan-200/90 dark:border-tan-400/20 bg-tan-50/60 dark:bg-racing-950/60 px-3.5 py-3"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-racing-800 text-xs font-bold text-tan-50 tabular-nums dark:bg-tan-400 dark:text-racing-950"
                        >
                          {place.n}
                        </span>
                        <div className="min-w-0">
                          <p className="font-semibold text-racing-900 dark:text-white">{place.city}</p>
                          <p className="text-sm text-tan-800/85 dark:text-tan-200/80">{place.region}</p>
                        </div>
                      </li>
                      ) : (
                      // The planned move: a dashed card and open pin, so it isn't mistaken for a place lived.
                      <li
                        key={place.city}
                        className="flex items-start gap-3 rounded-xl border border-dashed border-tan-300 dark:border-tan-400/35 px-3.5 py-3"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 h-6 w-6 shrink-0 rounded-full border-2 border-dashed border-racing-800 dark:border-tan-400"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-racing-900 dark:text-white">{nextLabel(place)}</p>
                          <p className="text-sm text-tan-800/85 dark:text-tan-200/80">{place.region}</p>
                        </div>
                      </li>
                      )
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </FadeIn>

        {/* Cars & motorcycles */}
        <FadeIn delay={100}>
          <section aria-labelledby="garage-title" className="mt-16 pt-10 border-t border-tan-200/85 dark:border-tan-400/20">
            <h2
              id="garage-title"
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-racing-900 dark:text-white mb-8"
            >
              Cars &amp; motorcycles
            </h2>

            <div className="grid lg:grid-cols-2 gap-x-5 gap-y-10">
              {vehicleGroups.map((group) => (
                <div key={group.id}>
                  <h3
                    id={`garage-${group.id}`}
                    className="text-xs font-semibold tracking-[0.18em] uppercase text-tan-700 dark:text-tan-300 mb-4"
                  >
                    {group.label}
                  </h3>
                  <ul aria-labelledby={`garage-${group.id}`} className="grid sm:grid-cols-2 gap-5">
                    {group.vehicles.map((vehicle) => (
                      <li
                        key={vehicle.name}
                        className="overflow-hidden rounded-2xl border border-tan-200/90 dark:border-tan-400/20 bg-white dark:bg-racing-950/60"
                      >
                        <figure>
                          <div className="relative aspect-[4/3] bg-tan-100 dark:bg-racing-950">
                            <Image
                              src={vehicle.image}
                              alt={vehicle.alt}
                              fill
                              sizes="(min-width: 1152px) 276px, (min-width: 1024px) 24vw, (min-width: 640px) 50vw, 100vw"
                              className="object-cover"
                            />
                          </div>
                          <figcaption className="px-4 py-3.5">
                            {vehicle.year && (
                              <span className="block text-xs font-medium tabular-nums text-tan-700 dark:text-tan-300">
                                {vehicle.year}
                              </span>
                            )}
                            <span className="block font-semibold text-racing-900 dark:text-white">
                              {vehicle.name}
                              {vehicle.trim && <> {vehicle.trim}</>}
                            </span>
                            <span className="mt-1 block text-sm text-tan-800/85 dark:text-tan-200/80">
                              {vehicle.spec}
                            </span>
                            {vehicle.note && (
                              <span className="mt-2 block text-xs font-medium uppercase tracking-[0.12em] text-tan-700 dark:text-tan-300">
                                {vehicle.note}
                              </span>
                            )}
                          </figcaption>
                        </figure>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </FadeIn>

        <FadeIn>
          <section aria-labelledby="community-title" className="mt-16 pt-10 border-t border-tan-200/85 dark:border-tan-400/20">
            <h2
              id="community-title"
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-racing-900 dark:text-white mb-8"
            >
              Community
            </h2>
            <ul className="grid md:grid-cols-2 gap-5">
              {communityRoles.map((item) => (
                <li
                  key={item.organization}
                  className="rounded-xl border border-tan-200/90 dark:border-tan-400/20 bg-tan-50/60 dark:bg-racing-950/60 p-5"
                >
                  <p className="text-xs font-semibold tracking-[0.16em] uppercase text-tan-700 dark:text-tan-300">
                    {item.period}
                  </p>
                  <h3 className="mt-1.5 font-semibold text-racing-900 dark:text-white">
                    {item.role}, {item.organization}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-tan-900/85 dark:text-tan-100/80">{item.detail}</p>
                </li>
              ))}
            </ul>
          </section>
        </FadeIn>

        <section
          aria-labelledby="back-to-work-title"
          className="mt-16 pt-10 border-t border-tan-200/85 dark:border-tan-400/20"
        >
          <h2
            id="back-to-work-title"
            className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-racing-900 dark:text-white"
          >
            Back to work
          </h2>
          <p className="mt-3 max-w-2xl text-base sm:text-[17px] text-tan-900/85 dark:text-tan-100/85 leading-[1.75]">
            That&apos;s the off-hours side. For the work side, read my{" "}
            <Link
              href="/writing"
              className="font-semibold text-racing-700 underline decoration-tan-400/70 underline-offset-4 hover:text-racing-900 dark:text-tan-300 dark:hover:text-white"
            >
              writing on code intelligence and enterprise AI
            </Link>{" "}
            or{" "}
            <Link
              href="/contact"
              className="font-semibold text-racing-700 underline decoration-tan-400/70 underline-offset-4 hover:text-racing-900 dark:text-tan-300 dark:hover:text-white"
            >
              get in touch
            </Link>
            .
          </p>
        </section>
      </div>
    </section>
  );
}
