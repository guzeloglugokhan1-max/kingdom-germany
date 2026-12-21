import React from 'react'
import { Navbar } from '@/components/ui/navbar'
import { Footer } from '@/components/ui/footer'
import { FaqSeoSection } from '@/components/ui/faq-seo-section'
import { BM_PACKAGES, SITE_CONFIG, TESTIMONIALS } from '@/lib/site-data'

export default function Page() {
  return (
    <div className="min-h-screen bg-[#0B0B0D] text-white selection:bg-[#D4AF37] selection:text-black">
      <Navbar />

      {/* Hero Section */}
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
            Looking to <strong className="text-white">buy fb bm</strong> assets you can trust?
            Get verified BM5, BM10, BM50, BM100, and BM2500 packages with clean history, fast
            delivery, and 24/7 media buyer support.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#packages"
              className="w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD700] px-8 py-4 text-base font-bold text-black shadow-lg shadow-[#D4AF37]/20 transition hover:brightness-110 sm:w-auto"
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

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-6 border-t border-zinc-800 pt-10 md:grid-cols-4">
            {[
              { value: '1,500+', label: 'BMs Delivered' },
              { value: '24/7', label: 'Live Support' },
              { value: '5 Min', label: 'Avg. Response' },
              { value: '99.4%', label: 'Client Retention' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-extrabold text-[#FFD700]">{stat.value}</div>
                <div className="mt-1 text-sm text-zinc-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Verified <span className="text-[#FFD700]">Facebook BM</span> Packages
            </h2>
            <p className="mt-3 text-zinc-400">
              Choose the right tier for your ad spend. Instant delivery after confirmation.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BM_PACKAGES.map((pkg) => (
              <div
                key={pkg.slug}
                className={`relative flex flex-col justify-between rounded-2xl border p-8 transition ${
                  pkg.highlight
                    ? 'border-[#FFD700] bg-gradient-to-b from-[#171510] to-[#0B0B0D] shadow-2xl shadow-[#D4AF37]/10'
                    : 'border-zinc-800 bg-[#121216] hover:border-[#D4AF37]/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-extrabold text-white">{pkg.name}</span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        pkg.highlight
                          ? 'bg-[#FFD700] text-black'
                          : 'border border-red-800/70 bg-red-950/50 text-red-200'
                      }`}
                    >
                      {pkg.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-400">{pkg.limit}</p>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-400">{pkg.description}</p>
                  <div className="mt-6 text-4xl font-extrabold text-[#FFD700]">{pkg.price}</div>
                  <ul className="mt-8 space-y-3 text-sm text-zinc-300">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span className="mt-0.5 text-[#FFD700]">✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={SITE_CONFIG.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 block w-full rounded-xl py-3.5 text-center text-sm font-bold transition ${
                    pkg.highlight
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-black hover:brightness-110'
                      : 'border border-[#D4AF37]/50 bg-[#D4AF37]/10 text-[#FFD700] hover:bg-[#D4AF37] hover:text-black'
                  }`}
                >
                  Order {pkg.name} Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-y border-zinc-800/80 bg-[#0F0F12] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              How It <span className="text-[#FFD700]">Works</span>
            </h2>
            <p className="mt-3 text-zinc-400">
              From order to active scaling in three simple steps.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Select Your BM Tier',
                desc: 'Pick BM5, BM10, BM50, BM100, or BM2500 based on your ad account needs and contact us on Telegram.',
              },
              {
                step: '02',
                title: 'Confirm Order & Payment',
                desc: 'Complete your order securely via USDT (BEP-20 / TRC-20) or arrange custom agency terms.',
              },
              {
                step: '03',
                title: 'Instant Invite & Launch',
                desc: 'Receive your secure admin invite link, accept ownership, set up 2FA, and start launching campaigns.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-zinc-800 bg-[#0B0B0D] p-8"
              >
                <span className="text-4xl font-extrabold text-[#FFD700]/25">{item.step}</span>
                <h3 className="mt-4 text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section id="features" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">
            Why Media Buyers <span className="text-[#FFD700]">Buy FB BM</span> From Us
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Verified & Clean Setup',
                desc: 'Every Business Manager is checked before delivery to ensure clean status and smooth onboarding.',
              },
              {
                title: 'Fast & Secure Handover',
                desc: 'Get admin access directly via secure invite links so you can launch campaigns without delay.',
              },
              {
                title: 'High-Limit Scaling Ready',
                desc: 'Built for performance teams running serious daily budgets across e-commerce and lead gen.',
              },
              {
                title: 'Multi-Pixel & Asset Sharing',
                desc: 'Easily share pixels, domains, and ad accounts across your team without constant bottlenecks.',
              },
              {
                title: 'Replacement Guarantee',
                desc: 'Protected delivery with prompt replacement support if any initial access issue occurs.',
              },
              {
                title: '24/7 Direct Support',
                desc: 'Reach our team directly on Telegram or WeChat for quick setup help, bulk orders, and custom tiers.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-zinc-800 bg-[#121216] p-6 transition hover:border-[#D4AF37]/40"
              >
                <h3 className="text-lg font-bold text-[#FFD700]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="border-t border-zinc-800/80 bg-[#0B0B0D] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Trusted by <span className="text-[#FFD700]">Scaling Teams</span>
            </h2>
            <p className="mt-3 text-zinc-400">
              Verified feedback from media buyers and agency directors worldwide.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#121216] p-6 transition hover:border-[#D4AF37]/40"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between text-xs">
                    <span className="tracking-widest text-[#FFD700]">
                      {'★'.repeat(t.rating)}
                    </span>
                    <span className="rounded bg-zinc-800 px-2 py-0.5 text-zinc-300">
                      {t.packageUsed}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-300">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <div className="mt-6 border-t border-zinc-800 pt-4">
                  <div className="font-bold text-[#FFD700]">{t.name}</div>
                  <div className="text-xs text-zinc-500">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expandable SEO Guides + FAQ */}
      <FaqSeoSection />

      {/* Final CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-b from-[#171510] to-[#0B0B0D] p-12 shadow-2xl shadow-[#D4AF37]/10">
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Ready to Scale Your Campaigns?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-zinc-400">
              Message our team directly to check live stock for BM5, BM10, BM50, BM100, and
              BM2500 packages.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={SITE_CONFIG.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD700] px-8 py-4 text-base font-bold text-black transition hover:brightness-110 sm:w-auto"
              >
                Order on Telegram
              </a>
              <span className="text-sm text-zinc-400">WeChat: {SITE_CONFIG.wechat}</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Floating Support Button */}
      <a
        href={SITE_CONFIG.telegram}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#FFD700] px-5 py-3 text-sm font-bold text-black shadow-xl shadow-black/50 transition hover:scale-105"
      >
        <span>24/7 Live Support</span>
      </a>
    </div>
  )
}
