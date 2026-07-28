import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Product Inquiry | WestTerraSun",
  description:
    "Interested in WestTerraSun's Saskatchewan lentils and pulse crops? Send us an inquiry and our team will follow up with availability, specs, and lead times.",
};

export default async function InquiryPage() {
  const { contact } = await getContent();

  return (
    <>
      <Header />
      <main className="flex-1 bg-sand-50">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <p className="text-sm font-semibold uppercase tracking-wider text-sun-600">
            Product Inquiry
          </p>
          <h1 className="font-display mt-3 max-w-2xl text-4xl font-medium text-ocean-900 md:text-5xl">
            Let&apos;s talk about your next shipment.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/70 md:text-lg">
            Are you interested in learning more about our products or
            placing an order? Fill out this simple form and one of our team
            will get back to you to work out the details of your order.
          </p>

          <div className="mt-14 grid gap-12 md:grid-cols-5">
            <div className="space-y-4 text-sm text-ink/75 md:col-span-2">
              <div className="rounded-2xl border border-sun-100 bg-white/70 p-6">
                <p>
                  <span className="font-semibold text-ocean-800">Office</span>
                  <br />
                  {contact.office}
                </p>
                <p className="mt-4">
                  <span className="font-semibold text-ocean-800">Email</span>
                  <br />
                  <a
                    href={`mailto:${contact.email}`}
                    className="underline decoration-sun-400 underline-offset-4 hover:text-ocean-600"
                  >
                    {contact.email}
                  </a>
                </p>
                <p className="mt-4">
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

            <form className="space-y-4 rounded-2xl bg-white p-6 shadow-sm md:col-span-3 md:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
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
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    className="mt-1.5 w-full rounded-lg border border-sun-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-ocean-400 focus:ring-2 focus:ring-ocean-100"
                    placeholder="+1 (___) ___-____"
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
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-ink/60">
                  Country
                </label>
                <input
                  type="text"
                  name="country"
                  className="mt-1.5 w-full rounded-lg border border-sun-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-ocean-400 focus:ring-2 focus:ring-ocean-100"
                  placeholder="Destination country"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-ink/60">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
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
      </main>
      <Footer />
    </>
  );
}
