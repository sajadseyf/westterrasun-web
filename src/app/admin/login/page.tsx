"use client";

import { useActionState } from "react";
import { login } from "../actions";

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(login, undefined);

  return (
    <div className="flex min-h-screen items-center justify-center bg-sand-50 px-6">
      <form
        action={formAction}
        className="w-full max-w-sm rounded-2xl border border-sun-100 bg-white p-8 shadow-sm"
      >
        <h1 className="font-display text-2xl font-medium text-ocean-900">
          Admin Login
        </h1>
        <p className="mt-1 text-sm text-ink/60">
          Sign in to edit site content.
        </p>

        <label className="mt-6 block text-xs font-semibold uppercase tracking-wide text-ink/60">
          Password
        </label>
        <input
          type="password"
          name="password"
          required
          autoFocus
          className="mt-1.5 w-full rounded-lg border border-sun-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-ocean-400 focus:ring-2 focus:ring-ocean-100"
        />

        {state?.error && (
          <p className="mt-3 text-sm text-red-600">{state.error}</p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="mt-6 w-full rounded-full bg-ocean-600 px-6 py-3 text-sm font-semibold text-sand-50 transition-colors hover:bg-ocean-700 disabled:opacity-60"
        >
          {pending ? "Signing in…" : "Sign In"}
        </button>
      </form>
    </div>
  );
}
