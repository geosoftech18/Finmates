import { FM_BLUE, FM_NAVY } from '@/components/global/theme'

const COMPANY = [
  { label: 'About Us', href: '/global#leadership' },
  { label: 'Leadership', href: '/global#leadership' },
  { label: 'Why FinMates', href: '/global#why-finmates' },
  { label: 'FinMates India', href: '/' },
  { label: 'Contact Us', href: '/global#enquiry' },
]

const SERVICES = [
  { label: 'Accounting Outsourcing', href: '/global#services' },
  { label: 'Bookkeeping', href: '/global#services' },
  { label: 'Management Reporting', href: '/global#services' },
  { label: 'Virtual CFO', href: '/services/cfo-services' },
  { label: 'Tax Support', href: '/global#services' },
]

const COUNTRIES = [
  { label: 'UAE', href: '/global/uae' },
  { label: 'UK', href: '/global#countries' },
  { label: 'USA', href: '/global#countries' },
  { label: 'Canada', href: '/global#countries' },
  { label: 'Australia', href: '/global#countries' },
]

export default function GlobalFooter() {
  return (
    <footer className="w-full text-white" style={{ backgroundColor: FM_NAVY }}>
      <div className="mx-auto max-w-[90rem] px-6 md:px-10 py-12 lg:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          <div>
            <h3 className="text-sm font-bold tracking-wide uppercase mb-4 text-white">Company</h3>
            <ul className="space-y-2.5">
              {COMPANY.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-sm text-white/75 hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wide uppercase mb-4 text-white">Services</h3>
            <ul className="space-y-2.5">
              {SERVICES.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-sm text-white/75 hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wide uppercase mb-4 text-white">Countries</h3>
            <ul className="space-y-2.5">
              {COUNTRIES.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-sm text-white/75 hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wide uppercase mb-4 text-white">Connect</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <a href="mailto:info@finmates.in" className="hover:text-white transition-colors">
                  info@finmates.in
                </a>
              </li>
              <li>
                <a href="tel:+919833943176" className="hover:text-white transition-colors">
                  +91 98339 43176
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/finmates-business"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="/global#enquiry" className="hover:text-white transition-colors" style={{ color: FM_BLUE }}>
                  Book a Meeting
                </a>
              </li>
              <li>Mumbai &amp; Indore</li>
            </ul>
          </div>
        </div>

        <p className="mt-10 text-sm text-white/60 leading-relaxed max-w-3xl">
          FinMates Global is the international finance and accounting outsourcing division of FinMate
          Business Solutions Pvt. Ltd., India.
        </p>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[90rem] px-6 md:px-10 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-white/55">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <a href="/global/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <span aria-hidden>|</span>
            <a href="/global/terms" className="hover:text-white transition-colors">
              Terms of Use
            </a>
            <span aria-hidden>|</span>
            <a href="/global/disclaimer" className="hover:text-white transition-colors">
              Disclaimer
            </a>
          </div>
          <p>Copyright 2026</p>
        </div>
      </div>
    </footer>
  )
}
