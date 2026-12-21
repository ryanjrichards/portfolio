import Image from "next/image";
import Link from "next/link";
import FadeIn from "./FadeIn";
import PlacesMap from "./PlacesMap";
import SectionLink from "./SectionLink";
import VehiclePhotoCarousel from "./VehiclePhotoCarousel";
import { ABOUT_ARC, ABOUT_HEADLINE, ABOUT_INTRO, ABOUT_PRINCIPLES } from "../lib/about";
import { communityRoles, countryCount, placeCount, vehicleGroups } from "../lib/interests";
import { HEADSHOT } from "../lib/press";

const VEHICLE_IMAGE_SIZES = "(min-width: 1152px) 355px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

const sectionTitle = "font-display text-2xl sm:text-3xl font-semibold tracking-tight text-racing-900 dark:text-white";
const inlineLink =
  "font-semibold text-racing-700 underline decoration-tan-400/70 underline-offset-4 hover:text-racing-900 dark:text-tan-300 dark:hover:text-white";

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

export default function AboutContent() {
  return (
    <section aria-labelledby="about-title" className="pt-28 pb-20 min-h-dvh bg-white dark:bg-racing-900">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="grid md:grid-cols-[1fr_auto] gap-10 items-center">
            <div>
              <Eyebrow>ABOUT</Eyebrow>
              <h1 id="about-title" className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-racing-900 dark:text-white">
                {ABOUT_HEADLINE}
              </h1>
              <div className="mt-5 max-w-2xl space-y-3 text-base sm:text-[17px] text-tan-900/85 dark:text-tan-100/85 leading-[1.75]">
                {ABOUT_INTRO.map((sentence) => (
                  <p key={sentence}>{sentence}</p>
                ))}
              </div>
            </div>
            <Image
              src={HEADSHOT.src}
              alt="Ryan J. Richards"
              width={HEADSHOT.width}
              height={HEADSHOT.height}
              sizes="(min-width: 768px) 224px, 176px"
              loading="eager"
              fetchPriority="high"
              className="order-first md:order-none h-44 w-44 md:h-56 md:w-56 rounded-full object-cover border-4 border-tan-100 dark:border-racing-800 shadow-sm"
            />
          </div>
        </FadeIn>

        <FadeIn delay={40}>
          <section id="the-short-version" aria-labelledby="arc-title" className="scroll-mt-20 mt-14 pt-10 border-t border-tan-200/85 dark:border-tan-400/20">
            <div className="group flex items-baseline gap-1">
              <h2 id="arc-title" className={sectionTitle}>
                The short version
              </h2>
              <SectionLink id="the-short-version" label="The short version" />
            </div>
            <p className="mt-4 max-w-3xl text-base sm:text-[17px] text-tan-900/85 dark:text-tan-100/85 leading-[1.75]">
              {ABOUT_ARC}
            </p>
          </section>
        </FadeIn>

        <FadeIn delay={50}>
          <section id="how-i-work" aria-labelledby="principles-title" className="scroll-mt-20 mt-14 pt-10 border-t border-tan-200/85 dark:border-tan-400/20">
            <div className="group flex items-baseline gap-1 mb-8">
              <h2 id="principles-title" className={sectionTitle}>
                How I work
              </h2>
              <SectionLink id="how-i-work" label="How I work" />
            </div>
            <ul className="grid md:grid-cols-3 gap-5">
              {ABOUT_PRINCIPLES.map((principle) => (
                <li
                  key={principle.title}
                  className="flex flex-col rounded-xl border border-tan-200/90 dark:border-tan-400/20 bg-tan-50/60 dark:bg-racing-950/60 p-5"
                >
                  <h3 className="font-semibold text-racing-900 dark:text-white">{principle.title}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-tan-900/85 dark:text-tan-100/80">{principle.body}</p>
                  <Link href={principle.link.href} className={`mt-4 text-sm ${inlineLink}`}>
                    {principle.link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </FadeIn>

        {/* Places */}
        <FadeIn delay={60}>
          <section id="places" aria-labelledby="places-title" className="scroll-mt-20 mt-14 pt-10 border-t border-tan-200/85 dark:border-tan-400/20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div className="group flex items-baseline gap-1">
                <h2
                  id="places-title"
                  className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-racing-900 dark:text-white"
                >
                  Places I&apos;ve called home
                </h2>
                <SectionLink id="places" label="Places I've called home" />
              </div>
              <p className="text-sm font-medium text-tan-700 dark:text-tan-300 tabular-nums">
                {placeCount} places · {countryCount} countries
              </p>
            </div>

            <PlacesMap />

            {/* The maps label every place, so there is no separate list. */}
            <p className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-tan-800/85 dark:text-tan-200/80">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-3 w-3 rounded-full bg-racing-800 dark:bg-tan-400" />
                Lived
              </span>
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-3 w-3 rounded-full border-2 border-dashed border-racing-800 dark:border-tan-400"
                />
                Next move
              </span>
            </p>
          </section>
        </FadeIn>

        <FadeIn>
          <section id="community" aria-labelledby="community-title" className="scroll-mt-20 mt-16 pt-10 border-t border-tan-200/85 dark:border-tan-400/20">
            <div className="group flex items-baseline gap-1 mb-8">
              <h2 id="community-title" className={sectionTitle}>
                Community
              </h2>
              <SectionLink id="community" label="Community" />
            </div>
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

        {/* Cars & motorcycles */}
        <FadeIn delay={60}>
          <section id="cars-and-motorcycles" aria-labelledby="garage-title" className="scroll-mt-20 mt-16 pt-10 border-t border-tan-200/85 dark:border-tan-400/20">
            <div className="group flex items-baseline gap-1 mb-8">
              <h2 id="garage-title" className={sectionTitle}>
                Cars &amp; motorcycles
              </h2>
              <SectionLink id="cars-and-motorcycles" label="Cars & motorcycles" />
            </div>

            <div className="space-y-10">
              {vehicleGroups.map((group) => (
                <div key={group.id}>
                  <h3
                    id={`garage-${group.id}`}
                    className="text-xs font-semibold tracking-[0.18em] uppercase text-tan-700 dark:text-tan-300 mb-4"
                  >
                    {group.label}
                  </h3>
                  <ul aria-labelledby={`garage-${group.id}`} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {group.vehicles.map((vehicle) => {
                      const displayName = [vehicle.name, vehicle.trim].filter(Boolean).join(" ");
                      const primaryPhoto = vehicle.photos[0];
                      return (
                        <li
                          key={vehicle.name}
                          className="overflow-hidden rounded-2xl border border-tan-200/90 dark:border-tan-400/20 bg-white dark:bg-racing-950/60"
                        >
                          <figure>
                            {vehicle.photos.length > 1 ? (
                              <VehiclePhotoCarousel
                                vehicleName={displayName}
                                photos={vehicle.photos}
                                sizes={VEHICLE_IMAGE_SIZES}
                              />
                            ) : (
                              <div className="relative aspect-[4/3] bg-tan-100 dark:bg-racing-950">
                                <Image
                                  src={primaryPhoto.src}
                                  alt={primaryPhoto.alt}
                                  fill
                                  sizes={VEHICLE_IMAGE_SIZES}
                                  className="object-cover"
                                  style={primaryPhoto.position ? { objectPosition: primaryPhoto.position } : undefined}
                                />
                              </div>
                            )}
                            {/* Same three lines on every card, so the names line up across a row. */}
                            <figcaption className="px-4 py-3.5">
                              <span className="block text-xs font-medium tabular-nums text-tan-700 dark:text-tan-300">
                                {[vehicle.year, vehicle.note].filter(Boolean).join(" · ")}
                              </span>
                              <span className="block font-semibold text-racing-900 dark:text-white">
                                {vehicle.name}
                                {vehicle.trim && <> {vehicle.trim}</>}
                              </span>
                              <span className="mt-1 block text-sm text-tan-800/85 dark:text-tan-200/80">
                                {vehicle.spec}
                              </span>
                            </figcaption>
                          </figure>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </FadeIn>

        <section aria-labelledby="next-step-title" className="mt-16 pt-10 border-t border-tan-200/85 dark:border-tan-400/20">
          <h2 id="next-step-title" className={sectionTitle}>
            Working on legacy code or AI coding at scale?
          </h2>
          <p className="mt-3 max-w-2xl text-base sm:text-[17px] text-tan-900/85 dark:text-tan-100/85 leading-[1.75]">
            I&apos;m glad to compare notes, whether or not CoreStory is the right fit.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/contact"
              data-rum-action="about_cta_contact"
              className="inline-flex items-center rounded-full bg-racing-800 px-6 py-3 text-[15px] font-semibold text-tan-50 hover:bg-racing-900 dark:bg-tan-300 dark:text-racing-950 dark:hover:bg-tan-200 transition-colors"
            >
              Start a conversation
            </Link>
            <Link href="/writing" data-rum-action="about_cta_writing" className={`text-[15px] ${inlineLink}`}>
              Or read my writing first
            </Link>
          </div>
          <p className="mt-6 text-sm text-tan-800/85 dark:text-tan-200/80">
            Need a bio or headshot for a podcast or event?{" "}
            <Link href="/contact#press-kit" className={inlineLink}>
              Use the press kit
            </Link>
            .
          </p>
        </section>
      </div>
    </section>
  );
}
