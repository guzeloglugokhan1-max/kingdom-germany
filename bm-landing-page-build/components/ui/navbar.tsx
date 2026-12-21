'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { SITE_CONFIG } from '@/lib/site-data'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const links = [
    { href: '/#packages', label: 'Packages' },
    { href: '/#how-it-works', label: 'How It Works' },
    { href: '/#reviews', label: 'Reviews' },
    { href: '/#seo-guides', label: 'Guides' },
    { href: '/#faq', label: 'FAQ' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-[#D4AF37]/20 bg-[#0B0B0D]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight">
          <span className="text-[#FFD700]">BuyBusinessManager</span>
          <span className="text-white/90">Online</span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-zinc-300 md:flex">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-[#FFD700]">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={SITE_CONFIG.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#FFD700] px-5 py-2.5 text-sm font-bold text-black shadow-lg shadow-[#FFD700]/10 transition hover:brightness-110 sm:inline-block"
          >
            Order Now
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="rounded-lg border border-zinc-700 px-3 py-2 text-xs font-semibold text-zinc-200 md:hidden"
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-zinc-800 bg-[#0B0B0D] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm text-zinc-300">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 transition hover:text-[#FFD700]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={SITE_CONFIG.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#FFD700] px-4 py-2.5 text-center font-bold text-black"
            >
              Order on Telegram
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
