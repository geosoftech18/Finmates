import type { Metadata } from 'next'
import GlobalHeader from '@/components/global/GlobalHeader'
import GlobalFooter from '@/components/global/GlobalFooter'
import MagnetIcon from '@/components/MagneticCursor'
import JsonLd from '@/components/seo/JsonLd'
import GlobalLanding from '@/components/global/GlobalLanding'
import { pageCanonical } from '@/lib/seo'
import { globalFaqs } from '@/lib/global-faqs'
import { buildFaqPageJsonLd, buildServiceJsonLd, buildWebPageJsonLd } from '@/lib/seo-schemas'

export const metadata: Metadata = {
  title: 'Offshore Accounting & Finance Outsourcing | FinMates Global',
  description:
    'Dedicated finance teams in India for global businesses. Bookkeeping, AP/AR, reporting, compliance support and virtual CFO. Book a free call.',
  ...pageCanonical('/global'),
  openGraph: {
    title: 'Offshore Accounting & Finance Outsourcing | FinMates Global',
    description:
      'Dedicated finance teams in India for global businesses. Bookkeeping, AP/AR, reporting, compliance support and virtual CFO.',
    url: 'https://www.finmates.in/global',
    siteName: 'FinMates',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Offshore Accounting & Finance Outsourcing | FinMates Global',
    description:
      'Dedicated finance teams in India for global businesses. Bookkeeping, AP/AR, reporting, compliance support and virtual CFO.',
  },
  keywords: [
    'finance and accounting outsourcing India',
    'offshore accounting services',
    'dedicated finance team India',
    'outsourced bookkeeping for international businesses',
    'virtual CFO outsourcing',
  ],
}

export default function GlobalPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageJsonLd({
            name: 'Offshore Accounting & Finance Outsourcing | FinMates Global',
            description:
              'Dedicated finance teams in India for global businesses. Bookkeeping, AP/AR, reporting, compliance support and virtual CFO.',
            path: '/global',
          }),
          buildServiceJsonLd({
            name: 'FinMates Global — Finance & Accounting Outsourcing',
            description:
              'Offshore accounting and finance outsourcing with dedicated CA-led teams in India for international businesses.',
            path: '/global',
            serviceType: 'Finance and Accounting Outsourcing',
            areaServed: 'India',
          }),
          buildFaqPageJsonLd(globalFaqs),
        ]}
      />
      <div className="min-h-screen bg-white text-p-3">
        <MagnetIcon />
        <GlobalHeader />
        <main>
          <GlobalLanding />
          <GlobalFooter />
        </main>
      </div>
    </>
  )
}
