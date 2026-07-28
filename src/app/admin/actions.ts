"use server";

import { redirect } from "next/navigation";
import { checkPassword, createSession, destroySession } from "@/lib/auth";
import { getContent, saveContent, type SiteContent } from "@/lib/content";

export type LoginState = { error?: string } | undefined;

export async function login(
  _state: LoginState,
  formData: FormData
): Promise<LoginState> {
  const password = String(formData.get("password") ?? "");

  let ok: boolean;
  try {
    ok = checkPassword(password);
  } catch {
    return { error: "ADMIN_PASSWORD is not configured on the server." };
  }

  if (!ok) {
    return { error: "Incorrect password." };
  }

  await createSession();
  redirect("/admin");
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect("/admin/login");
}

export type SaveState = { success?: boolean; error?: string } | undefined;

export async function updateContent(
  _state: SaveState,
  formData: FormData
): Promise<SaveState> {
  const current = await getContent();

  const next: SiteContent = {
    hero: {
      badge: String(formData.get("hero.badge") ?? current.hero.badge),
      title: String(formData.get("hero.title") ?? current.hero.title),
      subtitle: String(formData.get("hero.subtitle") ?? current.hero.subtitle),
    },
    story: {
      heading: String(formData.get("story.heading") ?? current.story.heading),
      paragraph1: String(
        formData.get("story.paragraph1") ?? current.story.paragraph1
      ),
      paragraph2: String(
        formData.get("story.paragraph2") ?? current.story.paragraph2
      ),
    },
    contact: {
      office: String(formData.get("contact.office") ?? current.contact.office),
      email: String(formData.get("contact.email") ?? current.contact.email),
      phone: String(formData.get("contact.phone") ?? current.contact.phone),
    },
  };

  try {
    await saveContent(next);
  } catch {
    return {
      error:
        "Could not save changes on the server's filesystem (expected on Vercel until a real database is connected).",
    };
  }

  return { success: true };
}
