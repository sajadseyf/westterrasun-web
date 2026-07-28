import { getContent } from "@/lib/content";

export async function Contact() {
  const { contact } = await getContent();

  return (
    <section id="contact" className="bg-sand-50">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid gap-12 rounded-3xl bg-gradient-to-br from-sun-100 via-sand-100 to-ocean-100 p-10 shadow-sm md:grid-cols-2 md:p-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-sun-600">
              Get in Touch
            </p>
            <h2 className="font-display mt-3 text-3xl font-medium text-ocean-900 md:text-4xl">
              Let&apos;s talk about your next shipment.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink/70">
              Whether you&apos;re sourcing a container or planning a season
              of contracts, our Vancouver team can walk you through
              availability, specs, and lead times.
            </p>

            <div className="mt-8 space-y-3 text-sm text-ink/75">
              <p>
                <span className="font-semibold text-ocean-800">Office</span>
                <br />
                {contact.office}
              </p>
              <p>
                <span className="font-semibold text-ocean-800">Email</span>
                <br />
                <a
                  href={`mailto:${contact.email}`}
                  className="underline decoration-sun-400 underline-offset-4 hover:text-ocean-600"
                >
                  {contact.email}
                </a>
              </p>
              <p>
                <span className="font-semibold text-ocean-800">Phone</span>
                <br />
                <a
                  href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
                  className="underline decoration-sun-400 underline-offset-4 hover:text-ocean-600"
                >
                  {contact.phone}
                </a>
              </p>
            </div>
          </div>

          <form className="space-y-4 rounded-2xl bg-white/70 p-6 shadow-sm md:p-8">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-ink/60">
                Name
              </label>
              <input
                type="text"
                name="name"
                className="mt-1.5 w-full rounded-lg border border-sun-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-ocean-400 focus:ring-2 focus:ring-ocean-100"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-ink/60">
                Company
              </label>
              <input
                type="text"
                name="company"
                className="mt-1.5 w-full rounded-lg border border-sun-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-ocean-400 focus:ring-2 focus:ring-ocean-100"
                placeholder="Company name"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-ink/60">
                Email
              </label>
              <input
                type="email"
                name="email"
                className="mt-1.5 w-full rounded-lg border border-sun-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-ocean-400 focus:ring-2 focus:ring-ocean-100"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-ink/60">
                What are you looking for?
              </label>
              <textarea
                name="message"
                rows={3}
                className="mt-1.5 w-full rounded-lg border border-sun-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-ocean-400 focus:ring-2 focus:ring-ocean-100"
                placeholder="Product, volume, destination port..."
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-ocean-600 px-6 py-3 text-sm font-semibold text-sand-50 transition-colors hover:bg-ocean-700"
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
