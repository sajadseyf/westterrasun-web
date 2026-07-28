import { WaveAccent } from "./illustrations";

const points = [
  {
    title: "Direct from the field",
    desc: "We work straight with Saskatchewan growers, so quality and traceability start at the farm gate — not somewhere down a chain of brokers.",
  },
  {
    title: "Our own port office",
    desc: "Being based in Vancouver puts us on one of the busiest export gateways on the Pacific, close to shipping lines and container capacity.",
  },
  {
    title: "Consistent quality control",
    desc: "Cleaning, grading, and moisture testing to export spec, on every lot, before it ever reaches a container.",
  },
  {
    title: "One relationship, not three",
    desc: "No dealer in the middle. You deal with the same team from contract to bill of lading.",
  },
  {
    title: "One crop, one country, one name",
    desc: "We don't juggle multiple origins or private-label brands. Every bag ships as WestTerraSun, sourced from the same Saskatchewan growers, season after season.",
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="relative overflow-hidden bg-ocean-900 text-sand-50">
      <WaveAccent className="pointer-events-none absolute -right-8 -top-8 h-72 w-72 text-sand-50 md:h-96 md:w-96" />
      <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-sun-400">
            Why WestTerraSun
          </p>
          <h2 className="font-display mt-3 text-3xl font-medium md:text-4xl">
            Cut out the middle, keep the quality.
          </h2>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {points.map((point, i) => (
            <div key={point.title} className="flex gap-5">
              <span className="font-display text-3xl font-medium text-sun-400/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-sand-50">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-sand-50/70">
                  {point.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
