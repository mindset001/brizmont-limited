import Reveal from "./Reveal";
import { SERVICES } from "../data/content";

export default function Services() {
  return (
    <section id="services" className="relative bg-ink-soft py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            What We Do
          </p>
          <h2 className="mt-4 max-w-2xl text-balance font-[var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
            Comprehensive solutions across every phase of your project.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={(i % 4) * 0.08}>
              <div className="group h-full rounded-2xl border border-line bg-panel/50 p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:bg-panel">
                <span className="font-[var(--font-display)] text-3xl font-extrabold text-line transition group-hover:text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-[var(--font-display)] text-lg font-bold text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  {service.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
