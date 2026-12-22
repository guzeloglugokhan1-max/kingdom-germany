import React from 'react'
import Link from 'next/link'
import { BM_PACKAGES, SEO_ARTICLES, SITE_CONFIG } from '@/lib/site-data'

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-[#08080A] pt-16 pb-10 text-zinc-400">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="text-xl font-bold tracking-tight">
              <span className="text-[#FFD700]">BuyBusinessManager</span>
              <span className="text-white/90">Online</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-zinc-500">
              Verified Meta Business Managers (BM5–BM2500), rental ad accounts, WhatsApp API,
              TikTok Ads, and Google Ads infrastructure for scaling teams worldwide.
            </p>
            <div className="mt-5 flex flex-col gap-1.5 text-sm">
              <a
                href={SITE_CONFIG.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-300 transition hover:text-[#FFD700]"
              >
                Telegram: @Socialsantana
              </a>
              <a
                href={SITE_CONFIG.supportTelegram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-300 transition hover:text-[#FFD700]"
              >
                Support: @Munirtheadvertiser
              </a>
              <span className="text-zinc-400">WeChat: {SITE_CONFIG.wechat}</span>
            </div>
          </div>

          {/* Packages */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Packages</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {BM_PACKAGES.map((pkg) => (
                <li key={pkg.slug}>
                  <Link href="/#packages" className="transition hover:text-[#FFD700]">
                    {pkg.name} ({pkg.limit}) — {pkg.price}
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-zinc-800/80">
                <Link href="/#rental-accounts" className="transition hover:text-[#FFD700]">
                  Monthly Rental Accounts
                </Link>
              </li>
              <li>
                <Link href="/#whatsapp-api" className="transition hover:text-[#FFD700]">
                  WhatsApp Business API
                </Link>
              </li>
              <li>
                <Link href="/#tiktok-ads" className="transition hover:text-[#FFD700]">
                  TikTok Ads Accounts
                </Link>
              </li>
              <li>
                <Link href="/#google-ads" className="transition hover:text-[#FFD700]">
                  Google Ads Accounts
                </Link>
              </li>
            </ul>
          </div>

          {/* SEO Guides */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Guides & Resources
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SEO_ARTICLES.map((article) => (
                <li key={article.slug}>
                  <Link
                    href={`/blog/${article.slug}`}
                    className="transition hover:text-[#FFD700]"
                  >
                    {article.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#how-it-works" className="transition hover:text-[#FFD700]">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/#features" className="transition hover:text-[#FFD700]">
                  Why Media Buyers Choose Us
                </Link>
              </li>
              <li>
                <Link href="/#reviews" className="transition hover:text-[#FFD700]">
                  Client Reviews
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="transition hover:text-[#FFD700]">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#FFD700] transition hover:underline"
                >
                  24/7 Live Order Desk
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-800/80 pt-8 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} BuyBusinessManagerOnline.com. All rights reserved.</p>
          <p>Fast Delivery • Bank • Crypto • Paypal • Mastercard • ViseCard • Revolut • Sparkasse • 24/7 Support</p>
        </div>
      </div>
    </footer>
  )
}
