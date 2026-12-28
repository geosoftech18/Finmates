import type { Metadata } from 'next'
import GlobalLegalPage from '@/components/global/GlobalLegalPage'
import { pageCanonical } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Privacy Policy | FinMates Global',
  description:
    'How FinMates Global collects, uses and protects personal and financial information submitted through our international website.',
  ...pageCanonical('/global/privacy'),
}

export default function GlobalPrivacyPage() {
  return (
    <GlobalLegalPage title="Privacy Policy">
      <p>
        This Privacy Policy explains how FinMate Business Solutions Pvt. Ltd., operating the FinMates
        Global division (“we”, “us”), handles information you share when you visit finmates.in/global,
        submit an enquiry, or contact us.
      </p>
      <h2 className="text-xl font-bold pt-2">Information we collect</h2>
      <p>
        When you complete an enquiry form we collect the details you provide, such as your name, work
        email, phone or WhatsApp number, company name, service of interest, approximate transaction
        volume and message. We may also receive technical data such as browser type and pages visited,
        used to operate and secure the website.
      </p>
      <h2 className="text-xl font-bold pt-2">How we use information</h2>
      <p>
        We use enquiry details to respond to your request, prepare a proposal, and communicate about
        our finance and accounting services. We do not sell personal information. We share information
        only with service providers who help us operate email, hosting or communications, and where
        required by law.
      </p>
      <h2 className="text-xl font-bold pt-2">Financial and confidential information</h2>
      <p>
        If you later engage us, financial records are handled under the confidentiality terms of that
        engagement, including NDAs, role-based access and maker-checker review. Please do not send
        sensitive financial files through the public enquiry form unless we have agreed a secure
        exchange method.
      </p>
      <h2 className="text-xl font-bold pt-2">Retention and your choices</h2>
      <p>
        We retain enquiry records for as long as needed to respond and to meet legal or operational
        requirements. You may ask us to access, correct or delete personal information we hold about
        you by writing to{' '}
        <a href="mailto:info@finmates.in" className="underline" style={{ color: '#1496D1' }}>
          info@finmates.in
        </a>
        .
      </p>
      <h2 className="text-xl font-bold pt-2">Contact</h2>
      <p>
        FinMate Business Solutions Pvt. Ltd., India. Email: info@finmates.in. Phone: +91 98339 43176.
        Offices in Mumbai and Indore.
      </p>
    </GlobalLegalPage>
  )
}
