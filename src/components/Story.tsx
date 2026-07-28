import { MapPin } from "./icons";
import { FarmToPortScene } from "./illustrations";

export function Story() {
  return (
    <section id="story" className="bg-ocean-50">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center md:py-32">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-sun-600">
            Our Story
          </p>
          <h2 className="font-display mt-3 text-3xl font-medium text-ocean-900 md:text-4xl">
            From working through brokers, to opening our own door.
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/75 md:text-lg">
            <p>
              For years, WestTerraSun&apos;s product moved to the world
              through other traders&apos; hands. We knew the crops, the
              growers, and the quality better than anyone — but the
              relationship with the end buyer always belonged to someone
              else.
            </p>
            <p>
              So we opened our own office, on the water in Vancouver, to
              trade directly. Same Saskatchewan lentils, peas, and pulse
              crops — grown under the same big prairie sky — now shipped
              under our own name, with a direct line between our farms and
              your port.
            </p>
          </div>
          <div className="mt-8 flex items-center gap-3 text-sm font-medium text-ocean-700">
            <MapPin className="h-5 w-5 text-sun-600" />
            Head office in Vancouver, BC &middot; Sourcing across
            Saskatchewan
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-xl">
            <FarmToPortScene className="h-full w-full" />
            <div className="grain-overlay" />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-sand-50 px-6 py-4 shadow-lg ring-1 ring-sun-100 sm:block">
            <p className="font-display text-2xl font-semibold text-ocean-800">
              Farm → Port
            </p>
            <p className="text-xs font-medium uppercase tracking-wide text-ink/50">
              Direct, no middleman
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
