import type { Metadata } from 'next'
import GlobalHeader from '@/components/global/GlobalHeader'
import GlobalFooter from '@/components/global/GlobalFooter'
import MagnetIcon from '@/components/MagneticCursor'
import JsonLd from '@/components/seo/JsonLd'
import UaeLanding from '@/components/global/UaeLanding'
import { pageCanonical } from '@/lib/seo'
import { uaeFaqs } from '@/lib/global-faqs'
import { buildFaqPageJsonLd, buildServiceJsonLd, buildWebPageJsonLd } from '@/lib/seo-schemas'

export const metadata: Metadata = {
  title: 'Outsourced Accounting & VAT Support in UAE | FinMates Global',
  description:
    'Outsourced bookkeeping, VAT, corporate tax support and virtual CFO for UAE businesses. Dedicated team, monthly MIS. Book a free consultation.',
  ...pageCanonical('/global/uae'),
  openGraph: {
    title: 'Outsourced Accounting & VAT Support in UAE | FinMates Global',
    description:
      'Outsourced bookkeeping, VAT, corporate tax support and virtual CFO for UAE businesses. Dedicated team, monthly MIS.',
    url: 'https://www.finmates.in/global/uae',
    siteName: 'FinMates',
    type: 'website',
    locale: 'en_AE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Outsourced Accounting & VAT Support in UAE | FinMates Global',
    description:
      'Outsourced bookkeeping, VAT, corporate tax support and virtual CFO for UAE businesses. Dedicated team, monthly MIS.',
  },
  keywords: [
    'outsourced accounting services UAE',
    'bookkeeping outsourcing UAE',
    'VAT return support UAE',
    'corporate tax accounting UAE',
    'virtual CFO UAE',
    'accounting outsourcing Dubai',
  ],
}

export default function GlobalUaePage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageJsonLd({
            name: 'Outsourced Accounting & VAT Support in UAE | FinMates Global',
            description:
              'Outsourced bookkeeping, VAT, corporate tax support and virtual CFO for UAE businesses.',
            path: '/global/uae',
          }),
          buildServiceJsonLd({
            name: 'FinMates Global — UAE Accounting, VAT & Corporate Tax Support',
            description:
              'Outsourced bookkeeping, VAT workings, corporate tax-ready accounting and virtual CFO support for UAE mainland and free-zone businesses.',
            path: '/global/uae',
            serviceType: 'Outsourced Accounting and VAT Support',
            areaServed: 'UAE',
          }),
          buildFaqPageJsonLd(uaeFaqs),
        ]}
      />
      <div className="min-h-screen bg-white text-p-3">
        <MagnetIcon />
        <GlobalHeader />
        <main>
          <UaeLanding />
          <GlobalFooter />
        </main>
      </div>
    </>
  )
}
