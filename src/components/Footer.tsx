import { SunMark } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-sun-100 bg-ocean-900 text-sand-50/70">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 md:flex-row md:items-center">
        <div className="flex items-center gap-2.5">
          <SunMark className="h-6 w-6 text-sun-400" />
          <span className="font-display text-lg font-semibold text-sand-50">
            WestTerraSun
          </span>
        </div>
        <p className="text-sm">
          Saskatchewan lentils &amp; pulse crops, exported from Vancouver.
        </p>
        <p className="text-xs">
          &copy; {new Date().getFullYear()} WestTerraSun. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
