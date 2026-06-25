import { CONTACT } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink-soft py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:text-left lg:px-10">
        <div>
          <p className="font-[var(--font-display)] text-lg font-extrabold text-white">
            BRIZMONT <span className="text-gold-soft">NIGERIA</span>
          </p>
          <p className="mt-1 text-xs text-mist">{CONTACT.website}</p>
        </div>
        <p className="text-xs text-mist">
          &copy; {new Date().getFullYear()} Brizmont Nigeria Limited. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
