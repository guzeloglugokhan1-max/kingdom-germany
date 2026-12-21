import { NextResponse } from 'next/server'
import { ALL_PRODUCTS, SITE_CONFIG } from '@/lib/site-data'

export async function POST(req: Request) {
  try {
    const { slug } = await req.json()
    const pkg = ALL_PRODUCTS.find((p) => p.slug === slug)

    if (!pkg) {
      return NextResponse.json({ error: 'Package not found' }, { status: 404 })
    }

    const numericPrice = Number(pkg.price.replace(/[^0-9.]/g, ''))
    const apiKey = process.env.NOWPAYMENTS_API_KEY

    if (!apiKey) {
      return NextResponse.json({ error: 'Payment gateway not configured' }, { status: 500 })
    }

    const res = await fetch('https://api.nowpayments.io/v1/invoice', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        price_amount: numericPrice,
        price_currency: 'usd',
        order_id: `${pkg.slug}-${Date.now()}`,
        order_description: `${pkg.name} - ${pkg.limit} (${SITE_CONFIG.name})`,
        success_url: `${SITE_CONFIG.domain}/?payment=success`,
        cancel_url: `${SITE_CONFIG.domain}/#packages`,
      }),
    })

    const data = await res.json()

    if (!res.ok || !data.invoice_url) {
      return NextResponse.json({ error: data.message || 'Invoice creation failed' }, { status: 502 })
    }

    return NextResponse.json({ url: data.invoice_url })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
