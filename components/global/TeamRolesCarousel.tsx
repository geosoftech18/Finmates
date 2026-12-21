'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, type LucideIcon } from 'lucide-react'

import { FM_BLUE, FM_INDIGO } from '@/components/global/theme'

const HERO_GREEN = FM_BLUE
const HERO_NAVY = FM_INDIGO

export type TeamRoleItem = {
  title: string
  body: string
  image: string
  href?: string
  icon?: LucideIcon
}

export default function TeamRolesCarousel({ roles }: { roles: TeamRoleItem[] }) {
  const [current, setCurrent] = useState(0)
  const goPrev = () => setCurrent((i) => (i === 0 ? roles.length - 1 : i - 1))
  const goNext = () => setCurrent((i) => (i === roles.length - 1 ? 0 : i + 1))

  return (
    <div className="lg:hidden">
      <div className="relative px-10">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous team role"
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full flex items-center justify-center bg-white/95 border border-white/20 text-slate-700 shadow-md"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="overflow-hidden" aria-roledescription="carousel">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {roles.map((role) => (
              <div
                key={role.title}
                className="w-full flex-[0_0_100%] max-w-full box-border flex justify-center px-1"
                aria-roledescription="slide"
              >
                <div className="relative w-[168px] shrink-0">
                  <div
                    className="relative bg-white overflow-hidden h-full flex flex-col"
                    style={{
                      transform: 'skewX(-7deg)',
                      boxShadow: '0 10px 22px rgba(0,0,0,0.25)',
                      borderLeft: `6px solid ${HERO_GREEN}`,
                      borderBottom: `5px solid ${HERO_GREEN}`,
                    }}
                  >
                    <div className="relative h-[160px] overflow-hidden shrink-0">
                      <img
                        src={role.image}
                        alt={role.title}
                        className="absolute inset-0 w-full h-full object-cover object-top"
                        style={{ transform: 'skewX(7deg) scale(1.14)', transformOrigin: 'center' }}
                      />
                      <div
                        className="absolute inset-x-0 bottom-0 h-4"
                        style={{
                          background:
                            'linear-gradient(to top, rgba(255,255,255,0.95), transparent)',
                          transform: 'skewX(7deg) scaleX(1.15)',
                        }}
                        aria-hidden
                      />
                    </div>
                    <div
                      className="px-2 pt-2 pb-2.5 flex flex-col items-center justify-start text-center bg-white min-h-[52px]"
                      style={{ transform: 'skewX(7deg)' }}
                    >
                      <h3 className="text-[11px] font-bold leading-snug" style={{ color: HERO_NAVY }}>
                        {role.href ? (
                          <a href={role.href} className="hover:underline" style={{ color: HERO_NAVY }}>
                            {role.title}
                          </a>
                        ) : (
                          role.title
                        )}
                      </h3>
                      <p className="sr-only">{role.body}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next team role"
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full flex items-center justify-center bg-white/95 border border-white/20 text-slate-700 shadow-md"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="flex justify-center items-center gap-1.5 mt-4 flex-wrap">
        {roles.map((role, i) => (
          <button
            key={role.title}
            type="button"
            onClick={() => setCurrent(i)}
            aria-label={`Go to ${role.title}`}
            aria-current={current === i ? 'true' : undefined}
            className="rounded-full transition-all duration-300 shrink-0"
            style={{
              width: current === i ? '18px' : '6px',
              height: '6px',
              backgroundColor: current === i ? HERO_GREEN : 'rgba(255,255,255,0.35)',
            }}
          />
        ))}
      </div>
    </div>
  )
}
