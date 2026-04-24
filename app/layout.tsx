import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import './globals.css'
import LenisProvider from '@/components/LenisProvider'

export const metadata: Metadata = {
  title: 'Eternus Shipping | Global Freight Solutions',
  description:
    'Global freight solutions trusted by 500+ companies worldwide. Ocean freight, air freight, and customs clearance services.',
  keywords: ['shipping', 'freight', 'logistics', 'ocean freight', 'air freight', 'customs'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  )
}
