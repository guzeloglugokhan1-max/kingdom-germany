'use client'

import React, { useState } from 'react'
import { SITE_CONFIG } from '@/lib/site-data'

export function FloatingSupport() {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopyWechat = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.wechat)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-64 rounded-2xl border border-[#D4AF37]/40 bg-[#121216] p-3 shadow-2xl shadow-black/70">
          <div className="mb-2 flex items-center justify-between border-b border-zinc-800 px-2 pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#FFD700]">
              Contact Support
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-xs text-zinc-400 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <a
              href={SITE_CONFIG.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-zinc-800 bg-[#0B0B0D] px-3 py-2.5 font-medium text-white transition hover:border-green-500/60 hover:text-green-400"
            >
              <span>WhatsApp</span>
              <span className="text-xs text-zinc-400">↗</span>
            </a>

            <a
              href={SITE_CONFIG.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-zinc-800 bg-[#0B0B0D] px-3 py-2.5 font-medium text-white transition hover:border-sky-500/60 hover:text-sky-400"
            >
              <span>Telegram</span>
              <span className="text-xs text-zinc-400">@Socialsantana</span>
            </a>

            <button
              type="button"
              onClick={handleCopyWechat}
              className="flex items-center justify-between rounded-xl border border-zinc-800 bg-[#0B0B0D] px-3 py-2.5 font-medium text-white transition hover:border-emerald-500/60 hover:text-emerald-400"
            >
              <span>WeChat</span>
              <span className="text-xs text-[#FFD700]">
                {copied ? 'Copied!' : SITE_CONFIG.wechat}
              </span>
            </button>

            <a
              href={SITE_CONFIG.pinterest}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-zinc-800 bg-[#0B0B0D] px-3 py-2.5 font-medium text-white transition hover:border-red-500/60 hover:text-red-400"
            >
              <span>Pinterest</span>
              <span className="text-xs text-zinc-400">↗</span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#FFD700] px-5 py-3 text-sm font-bold text-black shadow-xl shadow-black/50 transition hover:brightness-110"
      >
        <span>{open ? 'Close Support' : '24/7 Live Support'}</span>
      </button>
    </div>
  )
}
