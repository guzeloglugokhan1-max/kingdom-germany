'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { FAQS, SEO_ARTICLES } from '@/lib/site-data'

export function FaqSeoSection() {
  const [openArticle, setOpenArticle] = useState<string | null>(SEO_ARTICLES[0].slug)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <>
      {/* Expandable SEO Articles Section */}
      <section id="seo-guides" className="border-t border-zinc-800/80 bg-[#0F0F12] py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Media Buyer <span className="text-[#FFD700]">Guides & Articles</span>
            </h2>
            <p className="mt-3 text-zinc-400">
              Click any guide below to expand the summary, or open the full keyword-optimized page.
            </p>
          </div>

          <div className="space-y-4">
            {SEO_ARTICLES.map((article) => {
              const isOpen = openArticle === article.slug
              const tags = (article as { tags?: string[] }).tags || []
              return (
                <div
                  key={article.slug}
                  className={`rounded-2xl border transition ${
                    isOpen
                      ? 'border-[#FFD700]/60 bg-[#141310]'
                      : 'border-zinc-800 bg-[#0B0B0D] hover:border-[#D4AF37]/40'
                  }`}
                >
                  <button
                    onClick={() => setOpenArticle(isOpen ? null : article.slug)}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left"
                  >
                    <div>
                      <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                        <span className="rounded bg-red-950/60 px-2.5 py-0.5 font-medium text-red-200">
                          {article.category}
                        </span>
                        <span>{article.readTime}</span>
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#FFD700]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-lg font-bold text-white sm:text-xl">{article.title}</h3>
                    </div>
                    <span className="shrink-0 text-2xl font-light text-[#FFD700]">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-zinc-800/80 px-6 pb-6 pt-5">
                      <div className="space-y-3 text-sm leading-relaxed text-zinc-300">
                        {article.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/60 pt-4">
                        <span className="text-xs text-zinc-500">
                          URL: /blog/{article.slug}
                        </span>
                        <Link
                          href={`/blog/${article.slug}`}
                          className="rounded-lg border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-4 py-2 text-xs font-bold text-[#FFD700] transition hover:bg-[#D4AF37] hover:text-black"
                        >
                          Open Full Article Page
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section id="faq" className="border-t border-zinc-800/80 bg-[#0B0B0D] py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-10 text-center text-3xl font-bold sm:text-4xl">
            Frequently Asked <span className="text-[#FFD700]">Questions</span>
          </h2>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div
                key={faq.q}
                className="rounded-xl border border-zinc-800 bg-[#121216] transition hover:border-[#D4AF37]/40"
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
                  <div className="border-t border-zinc-800/70 px-6 pb-6 pt-4 text-sm leading-relaxed text-zinc-400">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
