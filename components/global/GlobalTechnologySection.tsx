'use client'

import { FM_BLUE, FM_INDIGO, FM_NAVY } from '@/components/global/theme'

const TOOLS = [
  { name: 'QuickBooks Online', logo: '/global/tech/quickbooks.svg' },
  { name: 'Xero', logo: '/global/tech/xero.svg' },
  { name: 'Zoho Books', logo: '/global/tech/zohobooks.svg' },
  { name: 'Sage', logo: '/global/tech/sage-wiki.svg' },
  { name: 'Odoo', logo: '/global/tech/odoo-wiki.svg' },
  { name: 'TallyPrime', logo: '/global/tech/tallyprime.svg' },
  { name: 'Microsoft Excel', logo: '/global/tech/excel.svg' },
  { name: 'Power BI', logo: '/global/tech/powerbi.svg' },
]

export default function GlobalTechnologySection() {
  return (
    <section id="technology" className="relative overflow-hidden py-14 lg:py-16 bg-white">
      <div className="relative max-w-[90rem] mx-auto px-6 md:px-10">
        <div className="max-w-3xl mb-8 lg:mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px" style={{ backgroundColor: FM_BLUE }} />
            <p
              className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase"
              style={{ color: FM_BLUE }}
            >
              Systems
            </p>
          </div>
          <h2
            className="text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-tight leading-[1.15] mb-3"
            style={{ color: FM_INDIGO }}
          >
            Technology We Work With
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed max-w-2xl" style={{ color: '#556274' }}>
            We work in the accounting and reporting tools your business already uses, so your books stay
            in systems you own and can access at any time.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {TOOLS.map((tool) => (
            <div
              key={tool.name}
              className="group flex flex-col items-center justify-center text-center px-3 py-6 bg-[#F8FAFC] transition-transform duration-300 hover:-translate-y-0.5"
              style={{
                border: '1px solid rgba(16,36,62,0.06)',
                boxShadow: '0 8px 20px rgba(16,36,62,0.04)',
              }}
            >
              <div
                className="mb-3 flex h-16 w-full max-w-[180px] items-center justify-center rounded-lg bg-white px-3 py-2.5"
                style={{ boxShadow: '0 6px 16px rgba(20,150,209,0.12)' }}
              >
                <img
                  src={tool.logo}
                  alt={`${tool.name} logo`}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
              <p className="text-[13px] sm:text-sm font-semibold leading-snug" style={{ color: FM_NAVY }}>
                {tool.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
