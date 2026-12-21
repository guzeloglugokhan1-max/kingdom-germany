'use client'

import React, { useState } from 'react'

const TELEGRAM_LINK = 'https://t.me/ulakadsagency'
const SUPPORT_LINK = 'https://t.me/JhonTheAdvertiser'

const packages = [
  {
    name: 'BM5',
    limit: '5 Ad Accounts',
    price: '$199.95',
    badge: 'Starter',
    features: [
      'Verified Business Manager (BM5)',
      '5 Active Ad Account Slots',
      'Clean History & Ready to Scale',
      'Fast Delivery via Secure Invite',
      '24/7 Live Support Included',
    ],
  },
  {
    name: 'BM10',
    limit: '10 Ad Accounts',
    price: '$299.95',
    badge: 'Popular',
    features: [
      'Verified Business Manager (BM10)',
      '10 Active Ad Account Slots',
      'High-Trust Setup for Media Buyers',
      'Instant Replacement Guarantee',
      '24/7 Live Support Included',
    ],
  },
  {
    name: 'BM50',
    limit: '50 Ad Accounts',
    price: '$699.95',
    badge: 'Best Value',
    highlight: true,
    features: [
      'Verified Business Manager (BM50)',
      '50 Ad Account Slots for Scaling',
      'Multi-Pixel & Asset Sharing Ready',
      'Priority Onboarding & Setup',
      '24/7 Dedicated Account Support',
    ],
  },
  {
    name: 'BM100',
    limit: '100 Ad Accounts',
    price: '$999.95',
    badge: 'Agency',
    features: [
      'Verified Business Manager (BM100)',
      '100 Ad Account Slots',
      'Built for High-Volume Ad Teams',
      'Flexible Crypto & Wire Payments',
      '24/7 Priority Telegram Support',
    ],
  },
  {
    name: 'BM2500',
    limit: '2,500 Ad Accounts',
    price: '$4,999.95',
    badge: 'Enterprise',
    features: [
      'Verified Enterprise BM2500',
      '2,500 Ad Account Capacity',
      'Maximum Scaling Infrastructure',
      'Dedicated Account Manager',
      'Custom Terms & 24/7 Support',
    ],
  },
]

const blogPosts = [
  {
    title: 'How to Choose the Right Facebook Business Manager (BM5 vs BM50 vs BM2500)',
    category: 'Scaling Guide',
    readTime: '4 min read',
    excerpt:
      'Break down ad account limits, pixel sharing capacity, and when media buyers should upgrade to agency-grade BM tiers.',
    content:
      'Selecting the right Business Manager depends on your daily spend and campaign structure. Solo advertisers and product testers typically start with BM5 or BM10 to isolate risk across multiple ad accounts. Performance teams managing several offers benefit from BM50 or BM100 for centralized pixel sharing and smoother scaling. For large-scale media buying agencies running high-volume campaigns globally, BM2500 provides maximum infrastructure with dedicated account management.',
  },
  {
    title: 'Best Practices After You Buy FB BM Accounts for Long-Term Stability',
    category: 'Security',
    readTime: '5 min read',
    excerpt:
      'Essential warm-up steps, 2FA setup, backup admin policies, and clean billing practices to protect your new BM assets.',
    content:
      'Once you accept the admin invite for your new verified Business Manager, always enable Two-Factor Authentication (2FA) immediately and add a trusted backup admin. Avoid changing core business details or attaching flagged domains/cards right away. Gradually warm up ad accounts with compliant campaigns before scaling budgets to build long-term trust score and minimize sudden restrictions.',
  },
  {
    title: 'Why Verified Business Managers Outperform Fresh Self-Created Accounts',
    category: 'Strategy',
    readTime: '3 min read',
    excerpt:
      'Learn why verified BMs reduce downtime, unlock higher ad account slots faster, and support serious e-commerce scaling.',
    content:
      'Freshly created Business Managers often face tight initial spend caps and frequent automated reviews that halt winning campaigns. Verified Business Managers come with established trust signals, higher ad account creation limits, and smoother asset sharing across domains, pixels, and pages—allowing media buyers to focus on creatives and ROAS instead of constant account recovery.',
  },
]

const testimonials = [
  {
    name: 'Alex M.',
    role: 'E-Commerce Media Buyer',
    quote:
      'Picked up a BM50 after our old setup got restricted mid-launch. Invite came through in under 10 minutes and we were back scaling the same hour.',
  },
  {
    name: 'Daniel K.',
    role: 'Performance Agency Director',
    quote:
      'Cleanest Business Managers we have sourced this year. Support on Telegram is actually responsive when we need bulk BM100 tiers.',
  },
  {
    name: 'Marcus R.',
    role: 'Affiliate Marketing Lead',
    quote:
      'Transparent pricing, fast USDT confirmation, and zero headaches with pixel sharing. Easily our go-to supplier for BM assets.',
  },
]

const faqs = [
  {
    q: 'How fast will I receive my Business Manager?',
    a: 'Most BM5, BM10, and BM50 orders are delivered within 5–15 minutes after payment confirmation via secure admin invite links.',
  },
  {
    q: 'Which payment methods do you accept?',
    a: 'We accept USDT (BEP-20 / TRC-20) and other major cryptocurrencies. Contact our support team on Telegram or WeChat for wire/invoice options.',
  },
  {
    q: 'Is there a replacement guarantee?',
    a: 'Yes. Every Business Manager is verified before handover. If you run into any initial access issue upon delivery, we provide a prompt replacement.',
  },
  {
    q: 'Can I request bulk pricing or custom agency terms?',
    a: 'Absolutely. Reach out directly on Telegram (@ulakadsagency) or WeChat (iboprofen59) for volume discounts on BM100, BM2500, and recurring agency orders.',
  },
]

export default function Page() {
  const [activePost, setActivePost] = useState<(typeof blogPosts)[0] | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-white selection:bg-[#D4AF37] selection:text-black">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[#D4AF37]/20 bg-[#0B0B0D]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="text-xl font-bold tracking-tight">
            <span className="text-[#FFD700]">BuyBusinessManager</span>
            <span className="text-white/90">Online</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-medium text-zinc-300 lg:flex">
            <a href="#packages" className="transition hover:text-[#FFD700]">
              Packages
            </a>
            <a href="#how-it-works" className="transition hover:text-[#FFD700]">
              How It Works
            </a>
            <a href="#features" className="transition hover:text-[#FFD700]">
              Why Us
            </a>
            <a href="#blog" className="transition hover:text-[#FFD700]">
              Guides
            </a>
            <a href="#reviews" className="transition hover:text-[#FFD700]">
              Reviews
            </a>
            <a href="#faq" className="transition hover:text-[#FFD700]">
              FAQ
            </a>
          </nav>
          <a
            href={TELEGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#FFD700] px-5 py-2.5 text-sm font-bold text-black shadow-lg shadow-[#FFD700]/10 transition hover:brightness-110"
          >
            Order Now
          </a>
        </div>
      </header>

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
              href={TELEGRAM_LINK}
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
            {packages.map((pkg) => (
              <div
                key={pkg.name}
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
                  href={TELEGRAM_LINK}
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

      {/* SEO Guides / Blog */}
      <section id="blog" className="border-y border-zinc-800/80 bg-[#0F0F12] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Media Buyer <span className="text-[#FFD700]">Guides & Resources</span>
            </h2>
            <p className="mt-3 text-zinc-400">
              Learn how to pick, secure, and scale your Facebook Business Manager assets.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {blogPosts.map((post) => (
              <article
                key={post.title}
                className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#0B0B0D] p-6 transition hover:border-[#D4AF37]/50"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span className="rounded bg-red-950/60 px-2 py-1 font-medium text-red-200">
                      {post.category}
                    </span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold leading-snug text-white">{post.title}</h3>
                  <p className="mt-2 text-sm text-zinc-400">{post.excerpt}</p>
                </div>
                <button
                  onClick={() => setActivePost(post)}
                  className="mt-6 text-left text-sm font-semibold text-[#FFD700] transition hover:underline"
                >
                  Read Full Guide →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Trusted by <span className="text-[#FFD700]">Scaling Teams</span>
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-zinc-800 bg-[#121216] p-6"
              >
                <p className="text-sm leading-relaxed text-zinc-300">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-6 border-t border-zinc-800 pt-4">
                  <div className="font-bold text-[#FFD700]">{t.name}</div>
                  <div className="text-xs text-zinc-500">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-zinc-800/80 bg-[#0F0F12] py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-10 text-center text-3xl font-bold sm:text-4xl">
            Frequently Asked <span className="text-[#FFD700]">Questions</span>
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={faq.q}
                className="rounded-xl border border-zinc-800 bg-[#0B0B0D] transition hover:border-[#D4AF37]/40"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="flex w-full items-center justify-between p-6 text-left font-semibold text-white"
                >
                  <span>{faq.q}</span>
                  <span className="ml-4 text-xl text-[#FFD700]">
                    {openFaq === idx ? '−' : '+'}
                  </span>
                </button>
                {openFaq === idx && (
                  <div className="border-t border-zinc-800/70 px-6 pb-6 pt-4 text-sm text-zinc-400">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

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
                href={TELEGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD700] px-8 py-4 text-base font-bold text-black transition hover:brightness-110 sm:w-auto"
              >
                Order on Telegram
              </a>
              <span className="text-sm text-zinc-400">WeChat: iboprofen59</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} BuyBusinessManagerOnline.com. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href={TELEGRAM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#FFD700]"
            >
              Telegram
            </a>
            <a
              href={SUPPORT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#FFD700]"
            >
              Support
            </a>
            <span className="text-zinc-400">WeChat: iboprofen59</span>
          </div>
        </div>
      </footer>

      {/* Blog Modal */}
      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#D4AF37]/40 bg-[#121216] p-8 shadow-2xl">
            <button
              onClick={() => setActivePost(null)}
              className="absolute right-5 top-5 rounded-lg border border-zinc-700 px-3 py-1 text-sm text-zinc-400 hover:border-[#FFD700] hover:text-white"
            >
              Close
            </button>
            <span className="rounded bg-red-950/60 px-2.5 py-1 text-xs font-medium text-red-20
