'use client'

import { useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, type LucideIcon } from 'lucide-react'

import { FM_BLUE, FM_INDIGO } from '@/components/global/theme'

const HERO_GREEN = FM_BLUE
const HERO_NAVY = FM_INDIGO

export type IndustryFeaturedItem = {
  name: string
  line: string
  image: string
  icon: LucideIcon
}

function IndustryCard({ item }: { item: IndustryFeaturedItem }) {
  const Icon = item.icon
  return (
    <div className="relative flex-1 min-w-0">
      <div
        className="relative overflow-hidden h-full"
        style={{
          transform: 'skewX(-10deg)',
          boxShadow: '0 12px 28px rgba(15,40,70,0.14)',
        }}
      >
        <div className="relative h-[200px] sm:h-[230px] lg:h-[250px]">
          <img
            src={item.image}
            alt={item.name}
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              transform: 'skewX(10deg) scale(1.18)',
              transformOrigin: 'center',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(0,26,51,0.94) 0%, rgba(0,26,51,0.55) 38%, transparent 68%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 px-2 sm:px-2.5 pb-3 pt-10 text-white"
            style={{ transform: 'skewX(10deg)' }}
          >
            <Icon className="w-4 h-4 mb-1.5 text-white" strokeWidth={1.75} />
            <h3 className="text-[10px] sm:text-[11px] lg:text-xs font-bold leading-snug mb-1">
              {item.name}
            </h3>
            <p className="text-[9px] sm:text-[10px] leading-snug text-white/80 line-clamp-2">
              {item.line}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function IndustriesFeaturedSection({
  heading,
  eyebrow = 'Industries We Support',
  description = 'Each engagement is shaped around the finance headaches that actually show up in your sector.',
  items,
}: {
  heading: string
  eyebrow?: string
  description?: string
  items: IndustryFeaturedItem[]
}) {
  const pages: IndustryFeaturedItem[][] = []
  for (let i = 0; i < items.length; i += 2) {
    pages.push(items.slice(i, i + 2))
  }

  const [page, setPage] = useState(0)
  const goPrev = () => setPage((p) => (p === 0 ? pages.length - 1 : p - 1))
  const goNext = () => setPage((p) => (p === pages.length - 1 ? 0 : p + 1))

  return (
    <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-6">
      <div className="lg:w-[32%] lg:max-w-[340px] lg:shrink-0">
        <p
          className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase mb-2"
          style={{ color: HERO_GREEN }}
        >
          {eyebrow}
        </p>
        <h2
          className="text-2xl sm:text-[1.85rem] lg:text-[2rem] font-extrabold tracking-tight mb-3 leading-[1.15]"
          style={{ color: HERO_NAVY }}
        >
          {heading}
        </h2>
        <p className="text-sm leading-relaxed mb-5" style={{ color: '#556274' }}>
          {description}
        </p>
        <div className="flex items-center gap-3">
          <a
            href="#industries"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-semibold bg-white hover:bg-slate-50 transition-colors"
            style={{ color: HERO_GREEN, border: `1.5px solid ${HERO_GREEN}` }}
          >
            View All Industries
            <ArrowRight size={14} />
          </a>
          <div className="flex items-center gap-2 sm:hidden ml-auto">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous industries"
              className="w-9 h-9 rounded-md flex items-center justify-center bg-white border border-slate-200 text-slate-600 hover:border-[#1496D1] hover:text-[#1496D1] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next industries"
              className="w-9 h-9 rounded-md flex items-center justify-center bg-white border border-slate-200 text-slate-600 hover:border-[#1496D1] hover:text-[#1496D1] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="lg:flex-1 min-w-0">
        <div className="sm:hidden">
          <div className="overflow-hidden" aria-roledescription="carousel">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${page * 100}%)` }}
            >
              {pages.map((pair, pageIndex) => (
                <div
                  key={pageIndex}
                  className="w-full flex-[0_0_100%] max-w-full box-border flex items-stretch gap-3 px-3 overflow-hidden"
                  aria-roledescription="slide"
                  aria-hidden={pageIndex !== page}
                >
                  {pair.map((item) => (
                    <div key={item.name} className="min-w-0 flex-1">
                      <IndustryCard item={item} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center items-center gap-1.5 mt-4">
            {pages.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i)}
                aria-label={`Go to industries page ${i + 1}`}
                aria-current={page === i ? 'true' : undefined}
                className="rounded-full transition-all duration-300 shrink-0"
                style={{
                  width: page === i ? '18px' : '6px',
                  height: '6px',
                  backgroundColor: page === i ? HERO_GREEN : '#cbd5e1',
                }}
              />
            ))}
          </div>
        </div>

        <div
          className={`hidden sm:grid items-stretch gap-2.5 ${
            items.length > 4 ? 'sm:grid-cols-3' : 'sm:grid-cols-4'
          }`}
        >
          {items.map((item) => (
            <IndustryCard key={item.name} item={item} />
          ))}
        </div>
      </div>
    </div>
  )
}
