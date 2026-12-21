'use client'

import React, { useState } from 'react'

export function OrderButton({ slug, name }: { slug: string; name: string }) {
  const [loading, setLoading] = useState(false)

  const handleOrder = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        alert(data.error || 'Could not start checkout. Please use Contact Now.')
      }
    } catch {
      alert('Connection error. Please try again or use Contact Now.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleOrder}
      disabled={loading}
      className="w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD700] py-3.5 text-center text-sm font-bold text-black transition hover:brightness-110 disabled:opacity-60"
    >
      {loading ? 'Redirecting...' : `Order ${name} Now`}
    </button>
  )
}
