import GlobalHeader from '@/components/global/GlobalHeader'
import GlobalFooter from '@/components/global/GlobalFooter'
import MagnetIcon from '@/components/MagneticCursor'
import JsonLd from '@/components/seo/JsonLd'
import CountryLanding from '@/components/global/CountryLanding'
import { getCountryPage } from '@/lib/global-country-pages'
import { buildFaqPageJsonLd, buildServiceJsonLd, buildWebPageJsonLd } from '@/lib/seo-schemas'
import { notFound } from 'next/navigation'

export default function CountryPage({ slug }: { slug: string }) {
  const country = getCountryPage(slug)
  if (!country) notFound()

  return (
    <>
      <JsonLd
        data={[
          buildWebPageJsonLd({
            name: country.metaTitle,
            description: country.metaDescription,
            path: country.path,
          }),
          buildServiceJsonLd({
            name: `FinMates Global — ${country.shortName} Accounting & Finance Support`,
            description: country.metaDescription,
            path: country.path,
            serviceType: 'Outsourced Accounting and Finance Support',
            areaServed: country.name,
          }),
          buildFaqPageJsonLd(country.faqs),
        ]}
      />
      <div className="min-h-screen bg-white text-p-3">
        <MagnetIcon />
        <GlobalHeader />
        <main>
          <CountryLanding country={country} />
          <GlobalFooter />
        </main>
      </div>
    </>
  )
}
