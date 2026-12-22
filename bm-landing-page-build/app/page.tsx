import React from 'react'
import { OrderButton } from '@/components/ui/order-button'
import {
  BM_PACKAGES,
  GOOGLE_ADS_PACKAGES,
  MONTHLY_RENTAL_PACKAGES,
  SITE_CONFIG,
  TESTIMONIALS,
  TIKTOK_ADS_PACKAGES,
  WHATSAPP_API_PACKAGES,
  FAQS,
} from '@/lib/site-data'
import { FloatingSupport } from '@/components/ui/floating-support'
import { Navbar } from '@/components/ui/navbar'
import { Footer } from '@/components/ui/footer'
import { FaqSeoSection } from '@/components/ui/faq-seo-section'

const GLOSSARY = [
  {
    term: 'Verified BM',
    desc: 'A Meta Business Manager that has completed business verification, offering higher stability and trust score.',
  },
  {
    term: 'Ad Account Slot',
    desc: 'The number of individual ad accounts a Business Manager can create or hold (e.g., BM5 = 5, BM50 = 50, BM2500 = 2,500).',
  },
  {
    term: 'Admin Invite Link',
    desc: 'Official Meta invitation link granting full Business Manager ownership without sharing your personal password.',
  },
  {
    term: 'Warm-up',
    desc: 'A controlled sequence of low-budget, compliant actions that builds trust signals before scaling daily ad spend.',
  },
  {
    term: 'Antidetect Browser',
    desc: 'Software (such as AdsPower, Multilogin, or Dolphin) isolating browser fingerprints, cookies, and proxies per profile.',
  },
  {
    term: 'Residential Proxy',
    desc: 'An IP address from a real consumer ISP matching your account GEO to avoid triggering automated security reviews.',
  },
  {
    term: 'Multi-Pixel Hub',
    desc: 'Holding primary pixels and verified domains in one clean BM while sharing access across active ad accounts.',
  },
  {
    term: 'Trust Score',
    desc: 'Internal platform evaluation of an asset’s history, verification status, billing health, and policy compliance.',
  },
]

const ON_PAGE_LINKS = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Pricing tiers', href: '#packages' },
  { label: 'Comparison', href: '#comparison' },
  { label: 'GEO availability', href: '#geo' },
  { label: 'Use cases', href: '#use-cases' },
  { label: 'Why us', href: '#why-us' },
  { label: 'QA process', href: '#qa-process' },
  { label: 'Glossary', href: '#glossary' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ & Guides', href: '#faq' },
]

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'Buy Business Manager Online',
        url: 'https://www.buybusinessmanageronline.com',
        sameAs: ['https://t.me/ulakadsagency'],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  }
  return (
    <div className="min-h-screen bg-[#0B0B0D] text-white selection:bg-[#D4AF37] selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <style>{`
        @keyframes marquee-scroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee-scroll 40s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      <Navbar />

      {/* 1. HERO + SLA HIGHLIGHTS */}
      <section className="relative overflow-hidden border-b border-zinc-800/80 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.12),transparent_50%),radial-gradient(circle_at_bottom_right,rgba(153,27,27,0.18),transparent_45%)]" />
        <div className="relative mx-auto max-w-6xl px-6 text-center">
          <p className="mb-4 inline-block rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#FFD700]">
            Facebook Business Manager Account Store • Last updated Dec 2026
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Buy Facebook Business Managers{' '}
            <span className="bg-gradient-to-r from-[#FFD700] via-[#F3E5AB] to-[#D4AF37] bg-clip-text text-transparent">
              — BM5, BM10, BM50, BM100 &amp; BM2500
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Skip the cold-BM creation phase entirely. Our verified Facebook Business Managers come
            with 5 to 2,500 ad-account slots ready, clean history, and full admin ownership
            transferred securely via official invite links.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#packages"
              className="w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD700] px-8 py-4 text-base font-bold text-black transition hover:brightness-110 sm:w-auto"
            >
              See Pricing &amp; Packages
            </a>
            <a
              href={SITE_CONFIG.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-xl border border-red-800/80 bg-red-950/40 px-8 py-4 text-base font-semibold text-white transition hover:border-red-600 hover:bg-red-900/50 sm:w-auto"
            >
              Order via Telegram
            </a>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 border-t border-zinc-800 pt-10 md:grid-cols-4">
            {[
              { val: '5–15 min', label: 'Average Delivery Time' },
              { val: '24/7', label: 'Live Telegram & WeChat Desk' },
              { val: '4-Stage', label: 'Pre-Delivery QA Inspection' },
              { val: '1,500+', label: 'Verified BMs Delivered' },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-zinc-800/80 bg-[#121216]/70 p-4">
                <div className="text-2xl font-extrabold text-[#FFD700] sm:text-3xl">{item.val}</div>
                <div className="mt-1 text-xs text-zinc-400">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ON THIS PAGE JUMP BAR */}
      <nav className="border-b border-zinc-800/80 bg-[#0F0F12] py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 text-xs">
          <span className="font-bold uppercase tracking-wider text-zinc-500">On this page:</span>
          {ON_PAGE_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-zinc-300 transition hover:text-[#FFD700]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 3. HOW BUYING WORKS (4 STEPS) */}
      <section id="how-it-works" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              How Buying a <span className="text-[#FFD700]">Facebook Business Manager</span> Works
            </h2>
            <p className="mt-3 text-sm text-zinc-400">
              Four straightforward steps from selecting your tier to launching campaigns.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: '01',
                title: 'Pick the BM tier',
                desc: 'Choose BM5, BM10, BM50, BM100, or BM2500 based on your ad-account slot needs and monthly budget.',
              },
              {
                num: '02',
                title: 'Pay and confirm',
                desc: 'Complete payment via USDT (BEP-20 / TRC-20), BTC, ETH, LTC, or custom agency wire terms.',
              },
              {
                num: '03',
                title: 'Receive admin invite',
                desc: 'No password sharing. You receive an official Meta admin invite link directly to your profile.',
              },
              {
                num: '04',
                title: 'Transfer & launch',
                desc: 'Accept ownership, enable 2FA, add a backup admin, link your pixels, and start scaling.',
              },
            ].map((step) => (
              <div key={step.num} className="rounded-2xl border border-zinc-800 bg-[#121216] p-6">
                <span className="text-3xl font-extrabold text-[#FFD700]/30">{step.num}</span>
                <h3 className="mt-3 text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VIDEO PLACEHOLDER (Ready for MP4 / Cloudflare) */}
      <section id="video" className="border-t border-zinc-800/80 bg-[#0F0F12] py-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
            Delivery Walkthrough
          </span>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            See How Verified <span className="text-[#FFD700]">BMs</span> Are Handed Over
          </h2>
          <div className="mt-8 flex aspect-video w-full flex-col items-center justify-center rounded-3xl border border-[#D4AF37]/40 bg-[#0B0B0D] p-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#FFD700] bg-[#FFD700]/10 text-xl text-[#FFD700]">
              ▶
            </div>
            <p className="mt-4 text-sm font-semibold text-white">Walkthrough Video Slot Ready</p>
            <p className="mt-1 text-xs text-zinc-500">
              Upload your promo.mp4 to /public to play directly with zero third-party branding.
            </p>
          </div>
        </div>
      </section>

      {/* 5. PACKAGES / PRICING */}
      <section id="packages" className="border-t border-zinc-800/80 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Verified <span className="text-[#FFD700]">BM Packages</span> &amp; Live Pricing
            </h2>
            <p className="mt-3 text-sm text-zinc-400">
              Bulk discounts available for agency orders. Instant handover after confirmation.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BM_PACKAGES.map((pkg) => (
            <div
                key={pkg.slug}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#D4AF37]/20 bg-[#0B0F1A]/80 p-6 transition hover:border-[#D4AF37]/60"
              >
                {pkg.image && (
                  <div className="mb-4 overflow-hidden rounded-xl border border-[#D4AF37]/20 bg-black/40">
                    <img
                      src={pkg.image}
                      alt={pkg.name}
                      className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                )}
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-extrabold text-white">{pkg.name}</span>
                    <span className="rounded-full bg-[#FFD700] px-3 py-1 text-xs font-semibold text-black">
                      {pkg.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-400">{pkg.limit}</p>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-400">{pkg.description}</p>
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
                <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
                  <OrderButton slug={pkg.slug} name={pkg.name} paymentUrl={pkg.paymentUrl} />
                  <a
                    href={SITE_CONFIG.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/10 py-3.5 text-center text-sm font-bold text-[#FFD700] transition hover:bg-[#D4AF37] hover:text-black"
                  >
                    Contact Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SIDE-BY-SIDE COMPARISON MATRIX */}
      {/* MONTHLY RENTAL PACKAGES */}
      <section id="rentals" className="border-t border-zinc-800/80 bg-[#0F0F12] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
              Monthly Subscriptions
            </span>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              Monthly <span className="text-[#FFD700]">Ad Account Rental</span> Packages
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              No daily spending limits, multiple ad accounts, and included Facebook Pages.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {MONTHLY_RENTAL_PACKAGES.map((pkg) => (
              <div
                key={pkg.slug}
                className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#0B0B0D] p-7 transition hover:border-[#D4AF37]/50"
              >
                <div>
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="mb-5 h-40 w-full rounded-xl border border-zinc-800 object-cover"
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-extrabold text-white">{pkg.name}</span>
                    <span className="rounded-full bg-[#FFD700] px-3 py-1 text-xs font-semibold text-black">
                      {pkg.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-400">{pkg.limit}</p>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-400">{pkg.description}</p>
                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-[#FFD700]">{pkg.price}</span>
                    <span className="text-xs text-zinc-400">{pkg.billing}</span>
                  </div>
                  <ul className="mt-6 space-y-2.5 text-sm text-zinc-300">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="text-[#FFD700]">✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                  <OrderButton slug={pkg.slug} name={pkg.name} paymentUrl={pkg.paymentUrl} />
                  <a
                    href={SITE_CONFIG.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/10 py-3.5 text-center text-sm font-bold text-[#FFD700] transition hover:bg-[#D4AF37] hover:text-black"
                  >
                    Contact Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHATSAPP API PACKAGES */}
      <section id="whatsapp-api" className="border-t border-zinc-800/80 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
              Messaging Infrastructure
            </span>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              WhatsApp <span className="text-[#FFD700]">Business API</span> Accounts
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              High-deliverability API tiers built for automated campaigns and customer support.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {WHATSAPP_API_PACKAGES.map((pkg) => (
              <div
                key={pkg.slug}
                className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#121216] p-7 transition hover:border-[#D4AF37]/50"
              >
                <div>
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="mb-5 h-40 w-full rounded-xl border border-zinc-800 object-cover"
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-extrabold text-white">{pkg.name}</span>
                    <span className="rounded-full bg-[#FFD700] px-3 py-1 text-xs font-semibold text-black">
                      {pkg.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-400">{pkg.limit}</p>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-400">{pkg.description}</p>
                  <div className="mt-5 text-3xl font-extrabold text-[#FFD700]">{pkg.price}</div>
                  <ul className="mt-6 space-y-2.5 text-sm text-zinc-300">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="text-[#FFD700]">✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                  <OrderButton slug={pkg.slug} name={pkg.name} paymentUrl={pkg.paymentUrl} />
                  <a
                    href={SITE_CONFIG.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/10 py-3.5 text-center text-sm font-bold text-[#FFD700] transition hover:bg-[#D4AF37] hover:text-black"
                  >
                    Contact Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIKTOK & GOOGLE ADS ACCOUNTS */}
      <section id="other-platforms" className="border-t border-zinc-800/80 bg-[#0F0F12] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              TikTok &amp; <span className="text-[#FFD700]">Google Ads</span> Accounts
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Verified and aged accounts with spend history for multi-channel scaling.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[...TIKTOK_ADS_PACKAGES, ...GOOGLE_ADS_PACKAGES].map((pkg) => (
              <div
                key={pkg.slug}
                className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#0B0B0D] p-6 transition hover:border-[#D4AF37]/50"
              >
                <div>
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="mb-4 h-36 w-full rounded-xl border border-zinc-800 object-cover"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-base font-extrabold text-white">{pkg.name}</span>
                    <span className="shrink-0 rounded-full bg-[#FFD700] px-2.5 py-0.5 text-[11px] font-semibold text-black">
                      {pkg.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">{pkg.limit}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">{pkg.description}</p>
                  <div className="mt-4 text-2xl font-extrabold text-[#FFD700]">{pkg.price}</div>
                </div>
                <div className="mt-6 flex flex-col gap-2">
                  <OrderButton slug={pkg.slug} name="Now" paymentUrl={pkg.paymentUrl} />
                  <a
                    href={SITE_CONFIG.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/10 py-2.5 text-center text-xs font-bold text-[#FFD700] transition hover:bg-[#D4AF37] hover:text-black"
                  >
                    Contact Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="comparison" className="border-t border-zinc-800/80 bg-[#0F0F12] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              BM Account Tiers <span className="text-[#FFD700]">Compared</span>
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Side-by-side matrix to match the right Business Manager to your campaign volume.
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-[#0B0B0D]">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-zinc-800 bg-[#121216] text-xs uppercase text-[#FFD700]">
                <tr>
                  <th className="px-6 py-4">Feature</th>
                  <th className="px-6 py-4">BM5 / BM10</th>
                  <th className="px-6 py-4">BM50</th>
                  <th className="px-6 py-4">BM100</th>
                  <th className="px-6 py-4">BM2500</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80 text-zinc-300">
                <tr>
                  <td className="px-6 py-4 font-semibold text-white">Ad Account Slots</td>
                  <td className="px-6 py-4">5 / 10</td>
                  <td className="px-6 py-4">50</td>
                  <td className="px-6 py-4">100</td>
                  <td className="px-6 py-4 text-[#FFD700] font-bold">2,500</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-white">Handover Method</td>
                  <td className="px-6 py-4">Admin Invite Link</td>
                  <td className="px-6 py-4">Admin Invite Link</td>
                  <td className="px-6 py-4">Admin Invite Link</td>
                  <td className="px-6 py-4">Priority Handover</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-white">Multi-Pixel Sharing</td>
                  <td className="px-6 py-4">✓ Yes</td>
                  <td className="px-6 py-4">✓ Yes</td>
                  <td className="px-6 py-4">✓ Yes</td>
                  <td className="px-6 py-4">✓ Yes</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-white">Best For</td>
                  <td className="px-6 py-4">Solo Buyers / Testing</td>
                  <td className="px-6 py-4">Scaling Teams</td>
                  <td className="px-6 py-4">Multi-Client Agencies</td>
                  <td className="px-6 py-4">Enterprise Volume</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-white">Support Level</td>
                  <td className="px-6 py-4">24/7 Telegram</td>
                  <td className="px-6 py-4">Priority Support</td>
                  <td className="px-6 py-4">Priority + Bulk</td>
                  <td className="px-6 py-4">Dedicated Manager</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. GEO AVAILABILITY */}
      <section id="geo" className="border-t border-zinc-800/80 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              GEO <span className="text-[#FFD700]">Availability</span>
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Match your BM setup, proxy, and target offer GEO for the cleanest stability.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                tier: 'Tier-1 (US, UK, CA, AU, DE)',
                desc: 'Strongest trust signal. Ideal for high-budget DTC, e-commerce, and lead generation.',
              },
              {
                tier: 'Tier-2 (EU, LATAM, SEA)',
                desc: 'Balanced pricing with strong volume across Brazil, Mexico, Europe, and Southeast Asia.',
              },
              {
                tier: 'Tier-3 (Global / Testing)',
                desc: 'Cost-effective configurations suited for low-CPM split testing and initial offer validation.',
              },
              {
                tier: 'Custom Agency Stock',
                desc: 'Specific regional language or currency requirements? Message support for live availability.',
              },
            ].map((item) => (
              <div key={item.tier} className="rounded-2xl border border-zinc-800 bg-[#121216] p-6">
                <h3 className="text-base font-bold text-[#FFD700]">{item.tier}</h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. USE CASES BY ROLE */}
      <section id="use-cases" className="border-t border-zinc-800/80 bg-[#0F0F12] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">
            Use Cases <span className="text-[#FFD700]">by Role</span>
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                role: 'Solo Media Buyer',
                sub: 'Under $10k/mo ad spend',
                points: [
                  'Start with BM5 or BM10 to isolate creative tests',
                  'Keep backup accounts ready inside the same BM',
                  'Fast 24/7 Telegram support for quick questions',
                ],
              },
              {
                role: 'Performance Agency',
                sub: 'Managing multiple clients',
                points: [
                  'Use BM50 or BM100 as core multi-client infrastructure',
                  'Centralize pixels, domains, and catalogs cleanly',
                  'Unlock bulk pricing for recurring monthly orders',
                ],
              },
              {
                role: 'Brand / Enterprise Team',
                sub: 'High-volume multi-market',
                points: [
                  'Deploy BM2500 for maximum slot capacity',
                  'Dedicated account manager for priority scaling',
                  'Custom invoicing and wire/crypto payment options',
                ],
              },
            ].map((card) => (
              <div key={card.role} className="rounded-2xl border border-zinc-800 bg-[#0B0B0D] p-8">
                <h3 className="text-xl font-bold text-white">{card.role}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#FFD700]">
                  {card.sub}
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-zinc-400">
                  {card.points.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="text-[#FFD700]">•</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. WHY US (6 REASONS) */}
      <section id="why-us" className="border-t border-zinc-800/80 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">
            Why Media Buyers Choose <span className="text-[#FFD700]">Us</span>
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Replacement Guarantee',
                desc: 'Initial access issues upon delivery are checked and replaced promptly via our priority support queue.',
              },
              {
                title: 'Fast Admin Handover',
                desc: 'Most BM5–BM50 orders arrive within 5–15 minutes via secure official Meta admin invite links.',
              },
              {
                title: '24/7 Direct Support',
                desc: 'Real operators on Telegram (@ulakadsagency) and WeChat (iboprofen59) — no slow ticket systems.',
              },
              {
                title: 'Clean Pre-Delivery QA',
                desc: 'Every batch is inspected for status health, slot capacity, and clean verification before listing.',
              },
              {
                title: 'Bulk Agency Discounts',
                desc: 'Custom volume pricing available on multi-unit BM50, BM100, and BM2500 orders.',
              },
              {
                title: 'Privacy-First Payments',
                desc: 'Fast crypto settlement (USDT BEP-20/TRC-20, BTC, ETH) with zero stored card details.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-zinc-800 bg-[#121216] p-6">
                <h3 className="text-lg font-bold text-[#FFD700]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. HOW WE KEEP ACCOUNTS ALIVE (QA) */}
      <section id="qa-process" className="border-t border-zinc-800/80 bg-[#0F0F12] py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">
            How We Keep <span className="text-[#FFD700]">Accounts Alive</span>
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-zinc-300 sm:text-base">
            Every Business Manager goes through a four-stage hands-on check before reaching our
            clients: verification status audit, slot capacity confirmation, clean asset history
            review, and a final pre-handover readiness probe. We never ask for your personal
            Facebook password—ownership is transferred exclusively via official admin invite
            links, paired with practical 2FA and warm-up recommendations so your scaling stays
            uninterrupted.
          </p>
        </div>
      </section>

      {/* 11. GLOSSARY OF TERMS */}
      <section id="glossary" className="border-t border-zinc-800/80 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Glossary of <span className="text-[#FFD700]">Terms</span>
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Quick reference for key Meta Business Manager and media buying terminology.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GLOSSARY.map((item) => (
              <div key={item.term} className="rounded-xl border border-zinc-800 bg-[#121216] p-5">
                <h3 className="text-sm font-bold text-[#FFD700]">{item.term}</h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. ACCEPTED PAYMENT METHODS */}
      <section className="border-y border-zinc-800/80 bg-[#0F0F12] py-12">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400">
            Accepted Payment Methods
          </h3>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold">
            {['USDT (BEP-20)', 'USDT (TRC-20)', 'Bitcoin (BTC)', 'Ethereum (ETH)', 'Litecoin (LTC)', 'Agency Wire / Custom'].map(
              (pay) => (
                <span
                  key={pay}
                  className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-2 text-[#FFD700]"
                >
                  {pay}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* 13. SCROLLING TESTIMONIALS */}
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

      {/* 14. EXPANDABLE SEO ARTICLES + FAQ */}
      <div id="faq">
        <FaqSeoSection />
      </div>

      {/* 15. POPULAR SEARCHES (SEO KEYWORD CLOUD) */}
      <section className="border-t border-zinc-800/80 bg-[#0F0F12] py-12">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500">
            Popular Searches
          </h3>
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs text-zinc-400">
            {[
              'buy facebook business manager',
              'buy fb bm',
              'verified bm5 for sale',
              'buy bm10 facebook',
              'verified bm50 business manager',
              'agency bm100',
              'enterprise bm2500',
              'meta business manager store',
            ].map((kw) => (
              <span key={kw} className="rounded border border-zinc-800 bg-[#0B0B0D] px-3 py-1.5">
                {kw}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      {/* Floating Support */}
      <a
        href={SITE_CONFIG.telegram}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#FFD700] px-5 py-3 text-sm font-bold text-black shadow-xl"
      >
        <FloatingSupport />
      </a>
    </div>
  )
}
