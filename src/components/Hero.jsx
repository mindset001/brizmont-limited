import { Suspense } from "react";
import { motion } from "framer-motion";
import GlobeScene from "./Globe";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[640px] w-full overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <GlobeScene className="h-full w-full" />
        </Suspense>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/10 to-ink" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/40 to-transparent" />

      <div className="relative z-10 flex h-full w-full items-center">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-panel/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold-soft"
          >
            RC 999654 &middot; Est. 2011 &middot; Abuja, Nigeria
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="max-w-3xl text-balance font-[var(--font-display)] text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl"
          >
            Engineering Nigeria&rsquo;s Infrastructure,
            <span className="text-gold"> Built to Last.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="mt-6 max-w-xl text-balance text-base leading-relaxed text-mist sm:text-lg"
          >
            Brizmont Nigeria Limited delivers engineering construction, real
            estate development, power & energy, oil &amp; gas, procurement
            and logistics solutions &mdash; from concept to commissioning,
            across Nigeria.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#services"
              className="rounded-md bg-gold px-7 py-3 text-sm font-semibold text-ink transition hover:bg-gold-soft"
            >
              Explore Our Services
            </a>
            <a
              href="#contact"
              className="rounded-md border border-line px-7 py-3 text-sm font-semibold text-white transition hover:border-gold hover:text-gold-soft"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-mist">
        Scroll
      </div>
    </section>
  );
}
