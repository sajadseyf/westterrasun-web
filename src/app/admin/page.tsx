import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { logout } from "./actions";
import { ContentForm } from "./content-form";

export default async function AdminPage() {
  if (!(await isAuthenticated())) {
    redirect("/admin/login");
  }

  const content = await getContent();

  return (
    <div className="min-h-screen bg-sand-50">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-3xl font-medium text-ocean-900">
            Edit Site Content
          </h1>
          <form action={logout}>
            <button
              type="submit"
              className="text-sm font-medium text-ink/60 underline decoration-sun-400 underline-offset-4 hover:text-ocean-600"
            >
              Sign out
            </button>
          </form>
        </div>
        <p className="mt-2 text-sm text-ink/60">
          Changes save to the server locally. On Vercel, they won&apos;t
          persist between deploys until a real database is connected.
        </p>

        <div className="mt-10">
          <ContentForm content={content} />
        </div>
      </div>
    </div>
  );
}
