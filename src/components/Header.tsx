import { SunMark } from "./icons";

const links = [
  { href: "#products", label: "Products" },
  { href: "#story", label: "Our Story" },
  { href: "#why-us", label: "Why WestTerraSun" },
  { href: "#reach", label: "Global Reach" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-sun-100/60 bg-sand-50/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5">
          <SunMark className="h-8 w-8 text-sun-500" />
          <span className="font-display text-xl font-semibold tracking-tight text-ocean-900">
            WestTerraSun
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/70 transition-colors hover:text-ocean-600"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="rounded-full bg-ocean-600 px-5 py-2.5 text-sm font-semibold text-sand-50 shadow-sm transition-colors hover:bg-ocean-700"
        >
          Request a Quote
        </a>
      </div>
    </header>
  );
}
