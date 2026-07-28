import { MapPin } from "./icons";
import { ShippingRoutes } from "./illustrations";

const regions = [
  "South Asia",
  "Middle East",
  "North Africa",
  "Southeast Asia",
  "Latin America",
];

export function GlobalReach() {
  return (
    <section id="reach" className="bg-ocean-50">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid gap-16 md:grid-cols-5">
          <div className="md:col-span-2">
            <ShippingRoutes className="mb-6 h-36 w-full text-ocean-600 sm:h-40" />
            <p className="text-sm font-semibold uppercase tracking-wider text-sun-600">
              Global Reach
            </p>
            <h2 className="font-display mt-3 text-3xl font-medium text-ocean-900 md:text-4xl">
              Shipped from the Pacific, grown on the prairies.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/70">
              Every shipment starts on a Saskatchewan farm and leaves from
              Vancouver — one of North America&apos;s largest bulk and
              container ports on the Pacific.
            </p>

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-sun-200 bg-white/60 p-5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ocean-600" />
              <div>
                <p className="text-sm font-semibold text-ocean-800">
                  Port of Vancouver — our home port
                </p>
                <p className="mt-1 text-sm text-ink/60">
                  Our main and primary port, and the shortest sailing
                  distance from North America to Asia-Pacific markets.
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-sun-100 bg-white/40 p-5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ocean-500/70" />
              <div>
                <p className="text-sm font-semibold text-ocean-800">
                  Also shipping through
                </p>
                <p className="mt-1 text-sm text-ink/60">
                  Prince Rupert, BC &middot; Montreal, QC &middot; Halifax,
                  NS — for buyers who need routing beyond our Vancouver home
                  port.
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-semibold uppercase tracking-wide text-ocean-700">
              Markets we serve
            </p>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {regions.map((region) => (
                <div
                  key={region}
                  className="rounded-xl bg-white/70 px-4 py-5 text-center shadow-sm ring-1 ring-sun-100"
                >
                  <span className="text-sm font-semibold text-ocean-800">
                    {region}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-ink/55">
              Don&apos;t see your region? We&apos;re actively growing our
              buyer network — get in touch and let&apos;s talk volumes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
