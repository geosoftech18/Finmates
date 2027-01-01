import type { Metadata } from 'next'
import CountryPage from '@/components/global/CountryPage'
import { getCountryPage } from '@/lib/global-country-pages'
import { pageCanonical } from '@/lib/seo'

const country = getCountryPage('australia')!

export const metadata: Metadata = {
  title: country.metaTitle,
  description: country.metaDescription,
  ...pageCanonical(country.path),
  openGraph: {
    title: country.metaTitle,
    description: country.metaDescription,
    url: `https://www.finmates.in${country.path}`,
    siteName: 'FinMates',
    type: 'website',
    locale: country.locale,
  },
  twitter: {
    card: 'summary_large_image',
    title: country.metaTitle,
    description: country.metaDescription,
  },
  keywords: country.keywords,
}

export default function GlobalAustraliaPage() {
  return <CountryPage slug="australia" />
}
