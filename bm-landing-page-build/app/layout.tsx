import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import Script from 'next/script'

export const metadata: Metadata = {
  title: 'Buy Business Manager – Verified & Ready to Scale | BuyBusinessManagerOnline',
  description:
    'Buy Facebook Business Manager (buy fb bm) accounts built for high-limit scaling. Verified BM5, BM10, BM50, BM100, and BM2500 packages with fast delivery and 24/7 support.',
  keywords: [
    'buy business manager',
    'buy fb bm',
    'facebook business manager',
    'verified business manager',
    'BM5',
    'BM10',
    'BM50',
    'BM100',
    'BM2500',
  ],
  metadataBase: new URL('https://buybusinessmanageronline.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Buy Business Manager – Verified & Ready to Scale',
    description:
      'Verified Facebook Business Manager accounts (BM5 to BM2500) ready to scale your ad campaigns. Fast delivery and 24/7 live support.',
    url: 'https://buybusinessmanageronline.com',
    siteName: 'BuyBusinessManagerOnline.com',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0B0B0D',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-[#0B0B0D] text-white">
        <Script
       src="https://www.googletagmanager.com/gtm.js?id=GTM-WG49GBNZ"
       strategy="afterInteractive"
     />
     <Script id="google-tag-manager" strategy="afterInteractive">
       {`
         window.dataLayer = window.dataLayer || [];
         function gtag(){dataLayer.push(arguments);}
         gtag('js', new Date());
       `}
     </Script>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
