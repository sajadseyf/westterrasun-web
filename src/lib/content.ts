import "server-only";
import { promises as fs } from "fs";
import path from "path";

export type SiteContent = {
  hero: {
    badge: string;
    title: string;
    subtitle: string;
  };
  story: {
    heading: string;
    paragraph1: string;
    paragraph2: string;
  };
  contact: {
    office: string;
    email: string;
    phone: string;
  };
};

export const defaultContent: SiteContent = {
  hero: {
    badge: "Saskatchewan Grown · Vancouver Shipped",
    title: "Where prairie sun meets the Pacific coast.",
    subtitle:
      "WestTerraSun grows and sources premium lentils and pulse crops across Saskatchewan, and exports them to the world directly from our own office on the coast in Vancouver.",
  },
  story: {
    heading: "From working through brokers, to opening our own door.",
    paragraph1:
      "For years, WestTerraSun's product moved to the world through other traders' hands. We knew the crops, the growers, and the quality better than anyone — but the relationship with the end buyer always belonged to someone else.",
    paragraph2:
      "So we opened our own office, on the water in Vancouver, to trade directly. Same Saskatchewan lentils, peas, and pulse crops — grown under the same big prairie sky — now shipped under our own name, with a direct line between our farms and your port.",
  },
  contact: {
    office: "Vancouver, British Columbia, Canada",
    email: "trade@westterrasun.com",
    phone: "+1 (778) 929-9447",
  },
};

const contentPath = path.join(process.cwd(), "data", "content.json");

export async function getContent(): Promise<SiteContent> {
  try {
    const raw = await fs.readFile(contentPath, "utf-8");
    const saved = JSON.parse(raw) as Partial<SiteContent>;
    return {
      hero: { ...defaultContent.hero, ...saved.hero },
      story: { ...defaultContent.story, ...saved.story },
      contact: { ...defaultContent.contact, ...saved.contact },
    };
  } catch {
    return defaultContent;
  }
}

export async function saveContent(content: SiteContent): Promise<void> {
  await fs.mkdir(path.dirname(contentPath), { recursive: true });
  await fs.writeFile(contentPath, JSON.stringify(content, null, 2), "utf-8");
}
