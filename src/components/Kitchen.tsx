import { LentilPod } from "./icons";

const uses = [
  {
    lentil: "Split Red",
    dish: "Dal & purees",
    desc: "Breaks down fast into a smooth, golden dal — the default choice across South Asian and Middle Eastern kitchens.",
  },
  {
    lentil: "Whole Red (Crimson)",
    dish: "Stews & one-pots",
    desc: "Holds a bit more bite than the split, so it works well simmered whole in stews and rice dishes.",
  },
  {
    lentil: "Laird (Large Green)",
    dish: "Salads & sides",
    desc: "Keeps its shape after cooking, which makes it the go-to for cold salads, grain bowls, and side dishes.",
  },
  {
    lentil: "French Green",
    dish: "Retail & gourmet",
    desc: "Firm texture and marbled color make it a favorite for retail bags and restaurant-style plating.",
  },
];

export function Kitchen() {
  return (
    <section id="kitchen" className="bg-sand-50">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-sun-600">
            How They&apos;re Used
          </p>
          <h2 className="font-display mt-3 text-3xl font-medium text-ocean-900 md:text-4xl">
            One field, a hundred kitchens.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink/70 md:text-lg">
            The same Saskatchewan lentils end up in very different pots
            around the world — here&apos;s a quick guide to what buyers
            typically do with each variety.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {uses.map((u) => (
            <div
              key={u.lentil}
              className="rounded-2xl border border-sun-100 bg-white/60 p-7 shadow-sm"
            >
              <LentilPod className="h-8 w-8 text-sun-500/70" />
              <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-ocean-500">
                {u.lentil}
              </p>
              <h3 className="font-display mt-1 text-xl font-medium text-ocean-900">
                {u.dish}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">
                {u.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
