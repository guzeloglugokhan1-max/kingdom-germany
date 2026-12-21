import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Navbar } from '@/components/ui/navbar'
import { Footer } from '@/components/ui/footer'
import { SEO_ARTICLES, SITE_CONFIG } from '@/lib/site-data'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return SEO_ARTICLES.map((article) => ({
    slug: article.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = SEO_ARTICLES.find((item) => item.slug === slug)

  if (!article) {
    return {
      title: 'Article Not Found | BuyBusinessManagerOnline',
    }
  }

  return {
    title: `${article.title} | BuyBusinessManagerOnline`,
    description: article.excerpt,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/blog/${article.slug}`,
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const article = SEO_ARTICLES.find((item) => item.slug === slug)

  if (!article) {
    notFound()
  }

  const otherArticles = SEO_ARTICLES.filter((item) => item.slug !== slug)

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-white selection:bg-[#D4AF37] selection:text-black">
      <Navbar />

      <main className="mx-auto max-w-4xl px-6 py-16 md:py-24">
        <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-zinc-400">
          <Link href="/" className="transition hover:text-[#FFD700]">
            Home
          </Link>
          <span>/</span>
          <Link href="/#seo-guides" className="transition hover:text-[#FFD700]">
            Guides
          </Link>
          <span>/</span>
          <span className="text-zinc-200">{article.category}</span>
        </div>

        <article className="rounded-3xl border border-zinc-800 bg-[#121216] p-8 md:p-12">
          <div className="mb-4 flex items-center gap-3 text-xs text-zinc-400">
            <span className="rounded bg-red-950/60 px-2.5 py-1 font-medium text-red-200">
              {article.category}
            </span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#FFD700] sm:text-4xl">
            {article.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-zinc-300">{article.excerpt}</p>

          <div className="mt-8 space-y-6 border-t border-zinc-800 pt-8 text-base leading-relaxed text-zinc-300">
            {article.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-b from-[#171510] to-[#0B0B0D] p-8 text-center">
            <h2 className="text-2xl font-bold text-white">Ready to Buy a Verified BM?</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-zinc-400">
              Explore BM5, BM10, BM50, BM100, and BM2500 packages or message our team directly for
              live stock and instant handover.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/#packages"
                className="w-full rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-6 py-3 text-sm font-bold text-[#FFD700] transition hover:bg-[#D4AF37] hover:text-black sm:w-auto"
              >
                View BM Packages
              </Link>
              <a
                href={SITE_CONFIG.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#FFD700] px-6 py-3 text-sm font-bold text-black transition hover:brightness-110 sm:w-auto"
              >
                Order on Telegram
              </a>
            </div>
          </div>
        </article>

        <section className="mt-14">
          <h2 className="mb-6 text-2xl font-bold">More Media Buyer Guides</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {otherArticles.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="rounded-2xl border border-zinc-800 bg-[#121216] p-6 transition hover:border-[#D4AF37]/50"
              >
                <span className="rounded bg-red-950/60 px-2 py-0.5 text-xs font-medium text-red-200">
                  {item.category}
                </span>
                <h3 className="mt-3 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
