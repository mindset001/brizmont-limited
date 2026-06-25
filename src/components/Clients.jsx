import Reveal from "./Reveal";
import { CLIENTS } from "../data/content";

export default function Clients() {
  return (
    <section id="clients" className="relative bg-ink-soft py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Trusted By
          </p>
          <h2 className="mt-4 max-w-2xl text-balance font-[var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
            Partnering with leading institutions.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {CLIENTS.map((client, i) => (
            <Reveal key={client} delay={i * 0.1}>
              <div className="flex h-full items-center gap-4 rounded-2xl border border-line bg-panel/50 p-6">
                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-gold/10 text-gold">
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                    <path
                      d="M5 21V8l7-5 7 5v13M9 21v-6h6v6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <p className="font-medium text-white">{client}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
