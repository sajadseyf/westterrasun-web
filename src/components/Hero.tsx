import { LentilPod, SunMark, WaveDivider } from "./icons";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-sun-100 via-sun-50 to-ocean-50"
    >
      <div className="grain-overlay" />

      {/* sun */}
      <SunMark className="pointer-events-none absolute -right-10 top-10 h-56 w-56 text-sun-400/50 md:h-72 md:w-72" />

      {/* drifting field rows */}
      <div className="pointer-events-none absolute inset-x-0 bottom-24 h-24 opacity-40">
        <div className="flex h-full w-[200%] wave-drift text-sun-300">
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={i}
              className="mx-2 h-full w-px bg-current"
              style={{ opacity: 0.5 + (i % 5) * 0.08 }}
            />
          ))}
        </div>
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-start px-6 pb-28 pt-20 md:pt-28">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sun-400/40 bg-sand-50/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-ocean-700">
          <LentilPod className="h-4 w-4 text-sun-600" />
          Saskatchewan Grown &middot; Vancouver Shipped
        </div>

        <h1 className="font-display max-w-3xl text-5xl font-medium leading-[1.08] tracking-tight text-ocean-900 md:text-7xl">
          Where prairie sun meets the{" "}
          <span className="italic text-ocean-600">Pacific</span> coast.
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75 md:text-xl">
          WestTerraSun grows and sources premium lentils and pulse crops
          across Saskatchewan, and exports them to the world directly from
          our own office on the coast in Vancouver.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#products"
            className="rounded-full bg-ocean-600 px-7 py-3.5 text-sm font-semibold text-sand-50 shadow-md shadow-ocean-900/10 transition-colors hover:bg-ocean-700"
          >
            Explore Our Products
          </a>
          <a
            href="#story"
            className="rounded-full border border-ocean-600/30 px-7 py-3.5 text-sm font-semibold text-ocean-700 transition-colors hover:bg-ocean-50"
          >
            Our Story →
          </a>
        </div>
      </div>

      <WaveDivider className="relative block h-16 w-full text-ocean-50 md:h-20" />
    </section>
  );
}
