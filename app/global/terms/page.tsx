import type { Metadata } from 'next'
import GlobalLegalPage from '@/components/global/GlobalLegalPage'
import { pageCanonical } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Terms of Use | FinMates Global',
  description: 'Terms of use for the FinMates Global website.',
  ...pageCanonical('/global/terms'),
}

export default function GlobalTermsPage() {
  return (
    <GlobalLegalPage title="Terms of Use">
      <p>
        These Terms of Use apply to your use of the FinMates Global pages on finmates.in. By using
        this website you agree to these terms.
      </p>
      <h2 className="text-xl font-bold pt-2">Website content</h2>
      <p>
        Information on this website is provided for general information about our finance and
        accounting outsourcing services. It is not a proposal, engagement letter or tax advice. Service
        scope, fees and deliverables are confirmed in writing after a discovery discussion.
      </p>
      <h2 className="text-xl font-bold pt-2">No client relationship from browsing</h2>
      <p>
        Submitting an enquiry or using this website does not create a client, advisory or fiduciary
        relationship. A professional engagement begins only when both parties agree written terms.
      </p>
      <h2 className="text-xl font-bold pt-2">Acceptable use</h2>
      <p>
        You agree not to misuse the website, attempt unauthorised access, or submit unlawful,
        misleading or harmful content through our forms.
      </p>
      <h2 className="text-xl font-bold pt-2">Intellectual property</h2>
      <p>
        The FinMates name, Global logo and website content belong to FinMate Business Solutions Pvt.
        Ltd. unless otherwise stated. You may not copy or reuse them without permission.
      </p>
      <h2 className="text-xl font-bold pt-2">Contact</h2>
      <p>
        Questions about these terms:{' '}
        <a href="mailto:info@finmates.in" className="underline" style={{ color: '#1496D1' }}>
          info@finmates.in
        </a>
        .
      </p>
    </GlobalLegalPage>
  )
}
