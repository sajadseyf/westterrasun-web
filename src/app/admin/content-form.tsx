"use client";

import { useActionState } from "react";
import { updateContent } from "./actions";
import type { SiteContent } from "@/lib/content";

function Field({
  label,
  name,
  defaultValue,
  textarea,
}: {
  label: string;
  name: string;
  defaultValue: string;
  textarea?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wide text-ink/60">
        {label}
      </label>
      {textarea ? (
        <textarea
          name={name}
          defaultValue={defaultValue}
          rows={3}
          className="mt-1.5 w-full rounded-lg border border-sun-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-ocean-400 focus:ring-2 focus:ring-ocean-100"
        />
      ) : (
        <input
          type="text"
          name={name}
          defaultValue={defaultValue}
          className="mt-1.5 w-full rounded-lg border border-sun-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-ocean-400 focus:ring-2 focus:ring-ocean-100"
        />
      )}
    </div>
  );
}

export function ContentForm({ content }: { content: SiteContent }) {
  const [state, formAction, pending] = useActionState(
    updateContent,
    undefined
  );

  return (
    <form action={formAction} className="space-y-10">
      <section className="rounded-2xl border border-sun-100 bg-white p-6">
        <h2 className="font-display text-lg font-medium text-ocean-900">
          Hero
        </h2>
        <div className="mt-4 space-y-4">
          <Field label="Badge" name="hero.badge" defaultValue={content.hero.badge} />
          <Field label="Title" name="hero.title" defaultValue={content.hero.title} />
          <Field
            label="Subtitle"
            name="hero.subtitle"
            defaultValue={content.hero.subtitle}
            textarea
          />
        </div>
      </section>

      <section className="rounded-2xl border border-sun-100 bg-white p-6">
        <h2 className="font-display text-lg font-medium text-ocean-900">
          Story
        </h2>
        <div className="mt-4 space-y-4">
          <Field
            label="Heading"
            name="story.heading"
            defaultValue={content.story.heading}
          />
          <Field
            label="Paragraph 1"
            name="story.paragraph1"
            defaultValue={content.story.paragraph1}
            textarea
          />
          <Field
            label="Paragraph 2"
            name="story.paragraph2"
            defaultValue={content.story.paragraph2}
            textarea
          />
        </div>
      </section>

      <section className="rounded-2xl border border-sun-100 bg-white p-6">
        <h2 className="font-display text-lg font-medium text-ocean-900">
          Contact Info
        </h2>
        <div className="mt-4 space-y-4">
          <Field
            label="Office Address"
            name="contact.office"
            defaultValue={content.contact.office}
          />
          <Field label="Email" name="contact.email" defaultValue={content.contact.email} />
          <Field label="Phone" name="contact.phone" defaultValue={content.contact.phone} />
        </div>
      </section>

      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
      {state?.success && (
        <p className="text-sm text-green-700">Saved.</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-ocean-600 px-6 py-3 text-sm font-semibold text-sand-50 transition-colors hover:bg-ocean-700 disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save Changes"}
      </button>
    </form>
  );
}
