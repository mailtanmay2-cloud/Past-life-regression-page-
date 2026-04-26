import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Rudra Samagam | Past Life Regression with Shri Rudrayogi',
  description: 'Discover who you were and understand who you are. Experience past life regression through guided meditation rooted in Vedic wisdom. Book your transformative session today.',
  generator: 'v0.app',
  openGraph: {
    title: 'Rudra Samagam | Past Life Regression',
    description: 'Journey into your past lives to heal present relationships, release deep fears, and gain karmic clarity.',
    type: 'website',
    locale: 'en_IN',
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth" style={{ backgroundColor: '#f5f0ff' }}>
      <body className="font-sans antialiased" style={{ backgroundColor: '#f5f0ff', color: '#1a0d3d' }}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
