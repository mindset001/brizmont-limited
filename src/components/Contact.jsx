import { Suspense } from "react";
import Reveal from "./Reveal";
import ContactScene from "./ContactScene";
import { CONTACT } from "../data/content";

export default function Contact() {
  return (
    <section id="contact" className="relative bg-ink py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              Get in Touch
            </p>
            <h2 className="mt-4 text-balance font-[var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
              Let&rsquo;s build something durable together.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-mist">
              Reach out to discuss engineering, construction, energy or
              procurement needs &mdash; our team will respond promptly.
            </p>

            <div className="mt-10 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-mist">Address</p>
                <p className="mt-1 font-medium text-white">{CONTACT.address}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-mist">Phone</p>
                <p className="mt-1 font-medium text-white">
                  {CONTACT.phones.join("  ·  ")}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-mist">Email</p>
                <p className="mt-1 font-medium text-white">
                  {CONTACT.emails.join("  ·  ")}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative h-[420px] overflow-hidden rounded-2xl border border-line bg-panel/60">
              <Suspense fallback={null}>
                <ContactScene className="h-full w-full" />
              </Suspense>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-panel via-panel/60 to-transparent p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-soft">
                  Our Abuja Headquarters
                </p>
                <p className="mt-1 text-sm text-mist">
                  No. 8, Kinshasa Street, Wuse Zone 6 &mdash; always within reach.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
