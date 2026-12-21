'use client'

import React from 'react'
import { ALL_PRODUCTS, SITE_CONFIG } from '@/lib/site-data'

export function OrderButton({ slug, name }: { slug: string; name: string }) {
  const product = ALL_PRODUCTS.find((p) => p.slug === slug) as
    | { paymentUrl?: string }
    | undefined

  const href = product?.paymentUrl || SITE_CONFIG.telegram

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD700] py-3.5 text-center text-sm font-bold text-black transition hover:brightness-110"
    >
      Order {name} Now
    </a>
  )
}
