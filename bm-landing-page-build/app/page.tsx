'use client'

import React from 'react'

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

const TELEGRAM_LINK = 'https://t.me/ulakadsagency'
const SUPPORT_LINK = 'https://t.me/JhonTheAdvertiser'

export default function Page() {
  return (
    <div className="min-h-screen bg-[#0B0B0D] text-white selection:bg-[#D4AF37] selection:text-black">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[#D4AF37]/20 bg-[#0B0B0D]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="text-xl font-bold tracking-tight">
            <span className="text-[#FFD700]">BuyBusinessManager</span>
            <span className="text-white/90">Online</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-300 md:flex">
            <a href="#packages" className="transition hover:text-[#FFD700]">
              Packages
            </a>
            <a href="#features" className="transition hover:text-[#FFD700]">
              Why Us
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
            Need to <strong className="text-white">buy fb bm</strong> assets you can trust? Get
            verified BM5, BM10, BM50, BM100, and BM2500 packages with clean history, fast delivery,
            and 24/7 media buyer support.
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

      {/* Why Us */}
      <section id="features" className="border-y border-zinc-800/80 bg-[#0F0F12] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-center text-3xl font-bold">
            Why Media Buyers <span className="text-[#FFD700]">Buy FB BM</span> From Us
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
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
                title: '24/7 Direct Support',
                desc: 'Reach our team directly on Telegram or WeChat for quick setup help, bulk orders, and custom tiers.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-zinc-800 bg-[#0B0B0D] p-6"
              >
                <h3 className="text-lg font-bold text-[#FFD700]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-10 text-center text-3xl font-bold">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              {
                q: 'How fast will I receive my Business Manager?',
                a: 'Most BM5, BM10, and BM50 orders are delivered within minutes after payment confirmation.',
              },
              {
                q: 'Which payment methods do you accept?',
                a: 'We support USDT (BEP-20 / TRC-20) and other major crypto options. Contact support for invoice details.',
              },
              {
                q: 'Can I request bulk pricing or custom limits?',
                a: 'Yes. Message us on Telegram or WeChat for agency pricing on BM100, BM2500, and multi-unit orders.',
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl border border-zinc-800 bg-[#121216] p-6"
              >
                <h3 className="font-semibold text-white">{faq.q}</h3>
                <p className="mt-2 text-sm text-zinc-400">{faq.a}</p>
              </div>
            ))}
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

      {/* Floating Support Button */}
      <a
        href={TELEGRAM_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-6 bottom-6 z-50 flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#FFD700] px-5 py-3 text-sm font-bold text-black shadow-xl shadow-black/50 transition hover:scale-105"
      >
        <span>24/7 Live Support</span>
      </a>
    </div>
  )
}
