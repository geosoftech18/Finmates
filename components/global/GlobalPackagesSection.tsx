'use client'

import { Check, Minus } from 'lucide-react'
import { FM_BLUE, FM_GREY, FM_INDIGO, FM_NAVY } from '@/components/global/theme'

type Cell = 'yes' | 'optional' | 'agreed'

const COLUMNS = ['Dedicated Accountant', 'Managed Accounting', 'Virtual Finance Department'] as const

const ROWS: { label: string; values: [Cell, Cell, Cell] }[] = [
  { label: 'Dedicated accountant', values: ['yes', 'yes', 'yes'] },
  { label: 'Day-to-day accounting', values: ['yes', 'yes', 'yes'] },
  { label: 'Client supervision', values: ['yes', 'optional', 'optional'] },
  { label: 'FinMates supervision', values: ['optional', 'yes', 'yes'] },
  { label: 'CA review', values: ['optional', 'yes', 'yes'] },
  { label: 'Monthly reporting', values: ['agreed', 'yes', 'yes'] },
  { label: 'Cash flow forecasting', values: ['optional', 'optional', 'yes'] },
  { label: 'CFO advisory', values: ['optional', 'optional', 'yes'] },
  { label: 'Management review', values: ['optional', 'yes', 'yes'] },
]

function CellMark({ value }: { value: Cell }) {
  if (value === 'yes') {
    return (
      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[rgba(20,150,209,0.12)]">
        <Check className="w-4 h-4" style={{ color: FM_BLUE }} strokeWidth={2.4} />
      </span>
    )
  }
  if (value === 'agreed') {
    return <span className="text-[12px] font-semibold" style={{ color: FM_INDIGO }}>As agreed</span>
  }
  return (
    <span className="inline-flex items-center gap-1 text-[12px] font-medium text-slate-500">
      <Minus className="w-3.5 h-3.5" />
      Optional
    </span>
  )
}

export default function GlobalPackagesSection() {
  return (
    <section
      id="compare-models"
      className="relative overflow-hidden py-14 lg:py-16"
      style={{ backgroundColor: FM_GREY }}
    >
      <div className="relative max-w-[90rem] mx-auto px-6 md:px-10">
        <div className="max-w-3xl mb-8 lg:mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px" style={{ backgroundColor: FM_BLUE }} />
            <p
              className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase"
              style={{ color: FM_BLUE }}
            >
              Finance Support Models
            </p>
          </div>
          <h2
            className="text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-tight leading-[1.15] mb-3"
            style={{ color: FM_INDIGO }}
          >
            Choose the Right Finance Support for Your Business
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed max-w-2xl" style={{ color: '#556274' }}>
            Compare how supervision, review and advisory sit across each model. Scope is confirmed on
            the discovery call — pricing is not published on this page.
          </p>
        </div>

        {/* Desktop table */}
        <div
          className="hidden md:block overflow-hidden bg-white"
          style={{
            boxShadow: '0 16px 40px rgba(16,36,62,0.08)',
            border: '1px solid rgba(16,36,62,0.06)',
          }}
        >
          <table className="w-full text-left">
            <thead>
              <tr style={{ backgroundColor: FM_NAVY }}>
                <th className="px-5 py-4 text-[13px] font-bold text-white/80 w-[28%]">Services</th>
                {COLUMNS.map((col) => (
                  <th key={col} className="px-4 py-4 text-[13px] font-bold text-white text-center">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr
                  key={row.label}
                  className={i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'}
                  style={{ borderTop: '1px solid #e8eef4' }}
                >
                  <td className="px-5 py-3.5 text-[13px] font-semibold" style={{ color: FM_NAVY }}>
                    {row.label}
                  </td>
                  {row.values.map((value, idx) => (
                    <td key={COLUMNS[idx]} className="px-4 py-3.5 text-center">
                      <div className="flex justify-center">
                        <CellMark value={value} />
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile stacked cards */}
        <div className="md:hidden space-y-4">
          {COLUMNS.map((col, colIdx) => (
            <article
              key={col}
              className="bg-white p-5"
              style={{
                boxShadow: '0 12px 28px rgba(16,36,62,0.08)',
                borderTop: `3px solid ${colIdx === 2 ? FM_BLUE : FM_INDIGO}`,
              }}
            >
              <h3 className="text-base font-extrabold mb-4" style={{ color: FM_NAVY }}>
                {col}
              </h3>
              <ul className="space-y-2.5">
                {ROWS.map((row) => (
                  <li key={row.label} className="flex items-center justify-between gap-3 text-[13px]">
                    <span className="text-slate-600">{row.label}</span>
                    <CellMark value={row.values[colIdx]} />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
