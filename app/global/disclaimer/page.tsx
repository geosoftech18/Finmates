import type { Metadata } from 'next'
import GlobalLegalPage from '@/components/global/GlobalLegalPage'
import { pageCanonical } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Disclaimer | FinMates Global',
  description: 'Important disclaimer for FinMates Global accounting and compliance-support services.',
  ...pageCanonical('/global/disclaimer'),
}

export default function GlobalDisclaimerPage() {
  return (
    <GlobalLegalPage title="Disclaimer">
      <p>
        FinMates Global provides accounting, bookkeeping, reporting, advisory and compliance-support
        services. Local statutory filings, audits and representation before tax authorities are
        performed or signed off by appropriately licensed professionals where required by law.
      </p>
      <h2 className="text-xl font-bold pt-2">General information only</h2>
      <p>
        Tax, VAT, corporate tax and regulatory notes on this website are general and may change. They
        are not a substitute for advice on your specific facts, entity structure or filing position.
      </p>
      <h2 className="text-xl font-bold pt-2">No guaranteed outcomes</h2>
      <p>
        Descriptions of services, industries and support models are illustrative. Results depend on
        the quality of source records, client decisions and the agreed scope of work.
      </p>
      <h2 className="text-xl font-bold pt-2">Third-party software</h2>
      <p>
        Names of accounting and reporting platforms are used only to describe tools we can work with.
        They remain the property of their respective owners.
      </p>
      <h2 className="text-xl font-bold pt-2">Contact</h2>
      <p>
        For questions about this disclaimer, write to{' '}
        <a href="mailto:info@finmates.in" className="underline" style={{ color: '#1496D1' }}>
          info@finmates.in
        </a>
        .
      </p>
    </GlobalLegalPage>
  )
}
