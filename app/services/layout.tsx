import type { Metadata } from 'next'
import { pageCanonical } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Financial Services & CFO Solutions | FinMates',
  description:
    'Explore FinMates services — CFO Advisory, Tax & Regulatory, Global Outsourcing, Accounting & Compliance, IPO Readiness and Transaction Advisory.',
  ...pageCanonical('/services'),
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children
}
