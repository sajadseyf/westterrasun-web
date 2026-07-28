import Link from "next/link";
import { SunMark } from "./icons";

const links = [
  { href: "/about", label: "About Us" },
  { href: "/#products", label: "Products" },
  { href: "/#reach", label: "Who We Serve" },
  { href: "/#kitchen", label: "Recipes" },
  { href: "/inquiry", label: "Contact Us" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-sun-100/60 bg-sand-50/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/#top" className="flex items-center gap-2.5">
          <SunMark className="h-8 w-8 text-sun-500" />
          <span className="font-display text-xl font-semibold tracking-tight text-ocean-900">
            WestTerraSun
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/70 transition-colors hover:text-ocean-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/inquiry"
          className="rounded-full bg-ocean-600 px-5 py-2.5 text-sm font-semibold text-sand-50 shadow-sm transition-colors hover:bg-ocean-700"
        >
          Request a Quote
        </Link>
      </div>
    </header>
  );
}
