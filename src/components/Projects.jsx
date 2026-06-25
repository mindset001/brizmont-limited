import Reveal from "./Reveal";
import { PROJECT_CATEGORIES, FEATURED_PROJECT } from "../data/content";

export default function Projects() {
  return (
    <section id="projects" className="relative bg-ink py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Our Work
          </p>
          <h2 className="mt-4 max-w-2xl text-balance font-[var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
            Projects that shape Nigeria&rsquo;s infrastructure.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECT_CATEGORIES.map((cat, i) => (
            <Reveal key={cat.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-line bg-panel/50 p-6">
                <div className="h-1 w-10 rounded-full bg-gold" />
                <h3 className="mt-5 font-[var(--font-display)] text-lg font-bold text-white">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  {cat.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10">
          <div className="flex flex-col gap-6 rounded-2xl border border-gold/30 bg-gradient-to-br from-panel to-ink-soft p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-soft">
                Featured Contract
              </p>
              <h3 className="mt-2 font-[var(--font-display)] text-xl font-bold text-white">
                {FEATURED_PROJECT.title}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-mist">
                {FEATURED_PROJECT.description}
              </p>
            </div>
            <div className="rounded-lg border border-line px-5 py-3 text-center">
              <p className="text-xs uppercase tracking-wider text-mist">Client</p>
              <p className="mt-1 font-semibold text-gold-soft">{FEATURED_PROJECT.client}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
