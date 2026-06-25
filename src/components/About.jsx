import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="relative bg-ink py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            About Us
          </p>
          <h2 className="mt-4 max-w-3xl text-balance font-[var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
            An industry leader across construction, energy and infrastructure.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 max-w-3xl text-balance leading-relaxed text-mist">
            Brizmont Nigeria Limited is an industry leader in engineering
            construction, real estate development, procurement services,
            hospitality management, project management and infrastructural
            management. For over two decades we have been part of
            prestigious projects across multiple verticals &mdash; creating
            everything from roads and bridges to dams and barrages, power
            generators and rural electrification, procurement and real
            estate development.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <Reveal delay={0.15}>
            <div className="h-full rounded-2xl border border-line bg-panel/60 p-8">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gold/10 text-gold">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <path
                    d="M12 2 3 7v10l9 5 9-5V7l-9-5Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="font-[var(--font-display)] text-xl font-bold text-white">
                Our Mission
              </h3>
              <p className="mt-3 leading-relaxed text-mist">
                To provide superior construction management services through
                a broad range of value-added services that represent and
                protect clients during every phase of a project &mdash; from
                planning and design, to procurement and construction, to
                start-up, operation, and ultimately occupancy of the new
                facility.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="h-full rounded-2xl border border-line bg-panel/60 p-8">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-cyan/10 text-cyan">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <path
                    d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </div>
              <h3 className="font-[var(--font-display)] text-xl font-bold text-white">
                Our Vision
              </h3>
              <p className="mt-3 leading-relaxed text-mist">
                Inspired by the global infrastructure development needs of
                tomorrow, with the customer as the central focus &mdash; to
                achieve &ldquo;Customer Delight&rdquo; in every engagement.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
