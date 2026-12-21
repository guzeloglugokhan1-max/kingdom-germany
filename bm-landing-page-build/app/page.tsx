import React from 'react'
import { Navbar } from '@/components/ui/navbar'
import { Footer } from '@/components/ui/footer'
import { FaqSeoSection } from '@/components/ui/faq-seo-section'
import {
  BM_PACKAGES,
  PARTNERS,
  SITE_CONFIG,
  TESTIMONIALS,
  WHAT_YOU_RECEIVE,
} from '@/lib/site-data'

export default function Page() {
  return (
    <div className="min-h-screen bg-[#0B0B0D] text-white selection:bg-[#D4AF37] selection:text-black">
      <style>{`
        @keyframes marquee-scroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee-scroll 38s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      <Navbar />

      <section className="relative overflow-hidden border-b border-zinc-800/80 py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.12),transparent_50%),radial-gradient(circle_at_bottom_right,rgba(153,27,27,0.18),transparent_45%)]" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <p className="mb-4 inline-block rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#FFD700]">
            Verified Meta Business Managers • Ready to Scale
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Buy Business Manager Accounts{' '}
            <span className="bg-gradient-to-r from-[#FFD700] via-[#F3E5AB] to-[#D4AF37] bg-clip-text text-transparent">
              Built for High-Limit Scaling
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
            Get verified BM5, BM10, BM50, BM100, and BM2500 packages with clean history, fast
            delivery, and 24/7 media buyer support.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#packages"
              className="w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD700] px-8 py-4 text-base font-bold text-black transition hover:brightness-110 sm:w-auto"
            >
              View BM Packages
            </a>
            <a
              href={SITE_CONFIG.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-xl border border-red-800/80 bg-red-950/40 px-8 py-4 text-base font-semibold text-white transition hover:border-red-600 hover:bg-red-900/50 sm:w-auto"
            >
              Contact Live Support
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-800/80 bg-[#0F0F12] py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-6 text-xs font-semibold uppercase tracking-widest text-zinc-400">
          {PARTNERS.map((partner) => (
            <span key={partner} className="transition hover:text-[#FFD700]">
              {partner}
            </span>
          ))}
        </div>
      </section>

      <section id="about" className="py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
              About Us
            </span>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Your Long-Term <span className="text-[#FFD700]">Meta Ad Infrastructure</span> Partner
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-zinc-300">
              We help e-commerce brands, affiliate teams, and performance agencies scale without
              account bottlenecks. Every verified BM is checked before handover.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { title: 'Clean Handover', desc: 'Official admin invite links—no passwords.' },
              { title: 'Global Scaling', desc: 'Multi-currency and multi-market ready.' },
              { title: 'Fast Fulfillment', desc: '5–15 minute delivery after confirmation.' },
              { title: 'Agency Pricing', desc: 'Bulk discounts on BM50–BM2500 tiers.' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-zinc-800 bg-[#121216] p-5">
                <h3 className="text-sm font-bold text-[#FFD700]">{item.title}</h3>
                <p className="mt-1.5 text-xs text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="video" className="border-t border-zinc-800/80 bg-[#0F0F12] py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
            Inside Our Delivery Process
          </span>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            See How Verified <span className="text-[#FFD700]">Business Managers</span> Are Handed Over
          </h2>
          <div className="mt-10 overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-[#0B0B0D] shadow-2xl">
            <div className="aspect-video w-full">
              <iframe
                src={SITE_CONFIG.promoVideoUrl}
                title="Verified Business Manager Delivery Walkthrough"
                className="h-full w-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <section id="packages" className="border-t border-zinc-800/80 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Verified <span className="text-[#FFD700]">Facebook BM</span> Packages
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BM_PACKAGES.map((pkg) => (
              <div
                key={pkg.slug}
                className={`flex flex-col justify-between rounded-2xl border p-8 ${
                  pkg.highlight
                    ? 'border-[#FFD700] bg-gradient-to-b from-[#171510] to-[#0B0B0D]'
                    : 'border-zinc-800 bg-[#121216]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-extrabold text-white">{pkg.name}</span>
                    <span className="rounded-full bg-[#FFD700] px-3 py-1 text-xs font-semibold text-black">
                      {pkg.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-400">{pkg.limit}</p>
                  <p className="mt-3 text-xs text-zinc-400">{pkg.description}</p>
                  <div className="mt-6 text-4xl font-extrabold text-[#FFD700]">{pkg.price}</div>
                  <ul className="mt-8 space-y-3 text-sm text-zinc-300">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span className="text-[#FFD700]">✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={SITE_CONFIG.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 block w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD700] py-3.5 text-center text-sm font-bold text-black"
                >
                  Order {pkg.name} Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="deliverables" className="border-y border-zinc-800/80 bg-[#0F0F12] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">
            What You <span className="text-[#FFD700]">Receive</span> With Every Order
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHAT_YOU_RECEIVE.map((item) => (
              <div key={item.title} className="rounded-2xl border border-zinc-800 bg-[#0B0B0D] p-6">
                <h3 className="text-lg font-bold text-[#FFD700]">{item.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="overflow-hidden bg-[#0B0B0D] py-20">
        <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">
          Trusted by <span className="text-[#FFD700]">Scaling Teams</span>
        </h2>
        <div className="relative w-full overflow-hidden">
          <div className="animate-marquee gap-6 px-3">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((t, index) => (
              <div
                key={`${t.name}-${index}`}
                className="flex w-[320px] shrink-0 flex-col justify-between rounded-2xl border border-zinc-800 bg-[#121216] p-6"
              >
                <p className="text-sm text-zinc-300">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-6 border-t border-zinc-800 pt-4">
                  <div className="font-bold text-[#FFD700]">{t.name}</div>
                  <div className="text-xs text-zinc-500">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSeoSection />

      <Footer />

      <a
        href={SITE_CONFIG.telegram}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#FFD700] px-5 py-3 text-sm font-bold text-black shadow-xl"
      >
        24/7 Live Support
      </a>
    </div>
  )
}
