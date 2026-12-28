import type { ReactNode } from 'react'
import GlobalHeader from '@/components/global/GlobalHeader'
import GlobalFooter from '@/components/global/GlobalFooter'
import { FM_BLUE, FM_GREY, FM_INDIGO, FM_NAVY } from '@/components/global/theme'

export default function GlobalLegalPage({
  title,
  updated = '21 December 2026',
  children,
}: {
  title: string
  updated?: string
  children: ReactNode
}) {
  return (
    <div className="min-h-screen bg-white">
      <GlobalHeader />
      <main className="pt-36 lg:pt-32">
        <section className="py-12 lg:py-16" style={{ backgroundColor: FM_GREY }}>
          <div className="max-w-3xl mx-auto px-6 md:px-10">
            <p
              className="text-[11px] font-bold tracking-[0.16em] uppercase mb-3"
              style={{ color: FM_BLUE }}
            >
              FinMates Global
            </p>
            <h1
              className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3"
              style={{ color: FM_INDIGO }}
            >
              {title}
            </h1>
            <p className="text-sm" style={{ color: '#556274' }}>
              Last updated: {updated}
            </p>
          </div>
        </section>
        <section className="py-12 lg:py-14">
          <div
            className="max-w-3xl mx-auto px-6 md:px-10 space-y-6 text-[15px] leading-relaxed"
            style={{ color: FM_NAVY }}
          >
            {children}
          </div>
        </section>
      </main>
      <GlobalFooter />
    </div>
  )
}
