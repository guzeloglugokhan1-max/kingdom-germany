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
      {/* Sağdan Sola Kayan Yorum Animasyonu */}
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

      {/* Partners & Ecosystem Band */}
      <section className="border-b border-zinc-800/80 bg-[#0F0F12] py-6">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-semibold uppercase tracking-widest text-zinc-400">
            {PARTNERS.map((partner) => (
              <span key={partner} className="transition hover:text-[#FFD700]">
                {partner}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
              About Us
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Your Long-Term <span className="text-[#FFD700]">Meta Ad Infrastructure</span> Partner
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-zinc-300">
              We are a specialized media buying infrastructure provider helping e-commerce
              brands, affiliate teams, and performance agencies scale without constant account
              bottlenecks. Every verified Facebook Business Manager we deliver is inspected for
              clean history, slot capacity, and smooth asset sharing before handover.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Whether you need a single BM5 to test new winning creatives or enterprise BM2500
              infrastructure for global client campaigns, our direct Telegram and WeChat desk is
              online 24/7 to keep your ads live and profitable.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { title: 'Clean Handover', desc: 'Official admin invite links—never password sharing.' },
              { title: 'Global Scaling', desc: 'Built for multi-currency and multi-market teams.' },
              { title: 'Fast Fulfillment', desc: 'Average 5–15 minute delivery after confirmation.' },
              { title: 'Agency Pricing', desc: 'Bulk discounts on BM50, BM100, and BM2500 tiers.' },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-zinc-800 bg-[#121216] p-5 transition hover:border-[#D4AF37]/40"
              >
                <h3 className="text-sm font-bold text-[#FFD700]">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Video Section (Right Above Packages) */}
      <section id="video" className="border-t border-zinc-800/80 bg-[#0F0F12] py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
            Inside Our Delivery Process
          </span>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            See How Verified <span className="text-[#FFD700]">Business Managers</span> Are Handed Over
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-400">
            Watch a quick walkthrough of how our secure admin invite delivery works before you
            choose your package below.
          </p>

          <div className="mt-10 overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-[#0B0B0D] shadow-2xl shadow-[#D4AF37]/10">
            {SITE_CONFIG.promoVideoUrl ? (
              <div className="aspect
