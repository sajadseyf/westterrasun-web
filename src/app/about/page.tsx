import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MapPin } from "@/components/icons";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us | WestTerraSun",
  description:
    "WestTerraSun grows, sources, and exports premium Saskatchewan lentils and pulse crops direct to global buyers from our Vancouver office.",
};

const values = [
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
];

export default async function AboutPage() {
  const { story } = await getContent();

  return (
    <>
      <Header />
      <main className="flex-1 bg-sand-50">
        <section className="bg-ocean-50">
          <div className="mx-auto max-w-4xl px-6 py-20 md:py-28">
            <p className="text-sm font-semibold uppercase tracking-wider text-sun-600">
              About Us
            </p>
            <h1 className="font-display mt-3 text-4xl font-medium text-ocean-900 md:text-5xl">
              {story.heading}
            </h1>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/75 md:text-lg">
              <p>{story.paragraph1}</p>
              <p>{story.paragraph2}</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-6 py-16 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-sun-600">
            What Guides Us
          </p>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {values.map((v) => (
              <div key={v.title}>
                <h3 className="font-display text-lg font-medium text-ocean-900">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-ocean-900 text-sand-50">
          <div className="mx-auto flex max-w-4xl flex-col items-start gap-4 px-6 py-14 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <MapPin className="h-6 w-6 shrink-0 text-sun-400" />
              <p className="text-sm">
                Head office in Vancouver, BC &middot; Sourcing across
                Saskatchewan
              </p>
            </div>
            <a
              href="/inquiry"
              className="rounded-full bg-sun-400 px-6 py-3 text-sm font-semibold text-ocean-900 transition-colors hover:bg-sun-300"
            >
              Talk to Our Team
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
