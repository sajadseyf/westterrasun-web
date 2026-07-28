import { LentilPod, WheatStalk } from "./icons";

const redLentils = [
  {
    name: "Whole Red (Crimson)",
    tag: "Canada No. 1",
    desc: "Large, uniform whole red lentils — the classic 'football' size buyers ask for by name. Our top export grade, sized and color-sorted before every container.",
    swatch: "bg-[#c0532f]",
  },
  {
    name: "Split Red Lentils",
    tag: "Canada No. 1 / No. 2",
    desc: "Dehulled and split for the fastest cook time — our highest-volume export, milled to order and available in both premium and value grades.",
    swatch: "bg-[#d9764a]",
  },
  {
    name: "Small Red (Local Red)",
    tag: "Canada No. 2",
    desc: "A smaller-seeded red variety favored in regional South Asian and Middle Eastern markets that prefer a quicker-cooking, budget-tier red.",
    swatch: "bg-[#e08a63]",
  },
];

const greenLentils = [
  {
    name: "Laird (Large Green)",
    tag: "Canada No. 1",
    desc: "Saskatchewan's signature variety — large, bold, and known worldwide by name. Graded for size and color uniformity, our benchmark green lentil.",
    swatch: "bg-[#7a8a4f]",
  },
  {
    name: "Richlea / Eston (Small Green)",
    tag: "Canada No. 1 / No. 2",
    desc: "A smaller-seeded green lentil grown across the same prairie belt, offering buyers a lower-cost alternative to Laird without sacrificing quality.",
    swatch: "bg-[#95a25f]",
  },
  {
    name: "French Green (Puy-style)",
    tag: "Specialty grade",
    desc: "A dark, marbled green lentil that holds its shape after cooking — a smaller-volume specialty line for retail and gourmet food buyers.",
    swatch: "bg-[#4f5c39]",
  },
];

const otherCrops = [
  {
    name: "Yellow & Green Peas",
    tag: "Pulse crop",
    desc: "Field peas for food, feed, and protein-fractionation markets, sourced from long-standing grower partners.",
    swatch: "bg-[#d8b84a]",
  },
  {
    name: "Durum Wheat",
    tag: "Prairie grain",
    desc: "High-protein durum for pasta and semolina milling, grown under the same wide Saskatchewan sun.",
    swatch: "bg-[#e3c27a]",
  },
  {
    name: "Canola",
    tag: "Oilseed",
    desc: "Non-GMO and conventional canola seed, supporting both edible oil and crush markets.",
    swatch: "bg-[#c9a227]",
  },
  {
    name: "Oats",
    tag: "Specialty grain",
    desc: "Milling-quality oats grown in rotation across our partner farms, food-grade and clean.",
    swatch: "bg-[#e8dcbc]",
  },
];

function ProductCard({
  name,
  tag,
  desc,
  swatch,
  icon,
}: {
  name: string;
  tag: string;
  desc: string;
  swatch: string;
  icon: "lentil" | "wheat";
}) {
  return (
    <div className="group rounded-2xl border border-sun-100 bg-white/60 p-7 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className={`h-3 w-3 rounded-full ${swatch}`} />
        {icon === "lentil" ? (
          <LentilPod className="h-8 w-8 text-sun-500/70" />
        ) : (
          <WheatStalk className="h-10 w-8 text-sun-600/70" />
        )}
      </div>
      <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-ocean-500">
        {tag}
      </p>
      <h3 className="font-display mt-1 text-xl font-medium text-ocean-900">
        {name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/65">{desc}</p>
    </div>
  );
}

export function Products() {
  return (
    <section id="products" className="bg-sand-50">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-sun-600">
            Products
          </p>
          <h2 className="font-display mt-3 text-3xl font-medium text-ocean-900 md:text-4xl">
            Lentils first — and the best of Saskatchewan alongside them.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink/70 md:text-lg">
            Our focus is lentils, grown in the heart of Saskatchewan&apos;s
            pulse country, sorted and graded to export standard across
            multiple varieties and grades. We also supply the province&apos;s
            other signature crops for buyers who want one trusted source.
          </p>
        </div>

        <div className="mt-16">
          <h3 className="font-display text-2xl font-medium text-ocean-900">
            Red Lentils
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/60">
            From whole to split, premium to value grade — our red lentil
            program covers the full range export buyers ask for.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {redLentils.map((p) => (
              <ProductCard key={p.name} {...p} icon="lentil" />
            ))}
          </div>
        </div>

        <div className="mt-16">
          <h3 className="font-display text-2xl font-medium text-ocean-900">
            Green Lentils
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/60">
            Led by Laird, Saskatchewan&apos;s signature variety, alongside
            smaller-seeded and specialty green lentils.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {greenLentils.map((p) => (
              <ProductCard key={p.name} {...p} icon="lentil" />
            ))}
          </div>
        </div>

        <div className="mt-16">
          <h3 className="font-display text-2xl font-medium text-ocean-900">
            Also From Our Fields
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/60">
            The rest of Saskatchewan&apos;s pulse and grain belt, sourced
            through the same grower network.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {otherCrops.map((p, i) => (
              <ProductCard
                key={p.name}
                {...p}
                icon={i % 2 === 0 ? "wheat" : "lentil"}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
