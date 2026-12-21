'use client'

import { useEffect, useState } from 'react'
import { ChevronRight, type LucideIcon } from 'lucide-react'

import { FM_BLUE, FM_INDIGO } from '@/components/global/theme'

const HERO_GREEN = FM_BLUE
const HERO_NAVY = FM_INDIGO

export type ProcessStepItem = {
  title: string
  body: string
  icon: LucideIcon
}

const INTERVAL_MS = 2800

export default function ProcessSteps({ steps }: { steps: ProcessStepItem[] }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % steps.length)
    }, INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [steps.length])

  return (
    <div className="relative">
      {/* Desktop connector */}
      <div
        className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-px overflow-hidden"
        style={{ backgroundColor: 'rgba(20,150,209,0.22)' }}
        aria-hidden
      >
        <div
          className="h-full transition-all duration-700 ease-out"
          style={{
            width: `${(active / (steps.length - 1)) * 100}%`,
            backgroundColor: HERO_GREEN,
          }}
        />
      </div>

      {/* Desktop / tablet grid */}
      <ol className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
        {steps.map((step, i) => {
          const Icon = step.icon
          const isActive = active === i
          const isDone = i < active
          return (
            <li
              key={step.title}
              className="relative flex flex-col items-center text-center px-2 cursor-pointer"
              onClick={() => setActive(i)}
            >
              {i < steps.length - 1 && (
                <ChevronRight
                  className="hidden lg:block absolute top-[34px] -right-2 xl:-right-1 z-20 w-4 h-4 transition-opacity duration-300"
                  style={{
                    color: HERO_GREEN,
                    opacity: isDone || isActive ? 1 : 0.35,
                  }}
                  strokeWidth={2.5}
                  aria-hidden
                />
              )}

              <div
                className="relative z-10 flex items-center justify-center w-[4.5rem] h-[4.5rem] lg:w-20 lg:h-20 rounded-full bg-white mb-4 lg:mb-5 transition-all duration-500"
                style={{
                  boxShadow: isActive
                    ? `0 0 0 3px ${HERO_GREEN}, 0 12px 28px rgba(20,150,209,0.28)`
                    : isDone
                      ? `0 0 0 2px rgba(20,150,209,0.45), 0 8px 20px rgba(15,40,70,0.12)`
                      : '0 8px 24px rgba(15, 40, 70, 0.12), 0 0 0 1px rgba(15, 40, 70, 0.04)',
                  transform: isActive ? 'scale(1.08)' : 'scale(1)',
                }}
              >
                <Icon
                  className="w-7 h-7 lg:w-8 lg:h-8 transition-colors duration-300"
                  style={{ color: isActive || isDone ? HERO_GREEN : '#94a3b8' }}
                  strokeWidth={1.85}
                />
              </div>

              <h3
                className="text-[14px] lg:text-[15px] font-bold mb-2 leading-snug transition-colors duration-300"
                style={{ color: isActive ? HERO_GREEN : HERO_NAVY }}
              >
                {step.title}
              </h3>
              <p
                className="text-[12px] lg:text-[13px] leading-relaxed max-w-[220px] transition-opacity duration-300"
                style={{ color: '#556274', opacity: isActive ? 1 : 0.72 }}
              >
                {step.body}
              </p>
            </li>
          )
        })}
      </ol>

      {/* Mobile — vertical timeline */}
      <ol className="sm:hidden relative pl-2">
        <div
          className="absolute left-[27px] top-4 bottom-4 w-px"
          style={{ backgroundColor: 'rgba(20,150,209,0.2)' }}
          aria-hidden
        />
        <div
          className="absolute left-[27px] top-4 w-px transition-all duration-700 ease-out"
          style={{
            height: `calc(${(active / Math.max(steps.length - 1, 1)) * 100}% - 0px)`,
            maxHeight: 'calc(100% - 2rem)',
            backgroundColor: HERO_GREEN,
          }}
          aria-hidden
        />

        {steps.map((step, i) => {
          const Icon = step.icon
          const isActive = active === i
          const isDone = i < active
          return (
            <li
              key={step.title}
              className="relative flex gap-4 pb-8 last:pb-0 cursor-pointer"
              onClick={() => setActive(i)}
            >
              <div
                className="relative z-10 flex items-center justify-center w-14 h-14 rounded-full bg-white shrink-0 transition-all duration-500"
                style={{
                  boxShadow: isActive
                    ? `0 0 0 3px ${HERO_GREEN}, 0 10px 22px rgba(20,150,209,0.28)`
                    : isDone
                      ? `0 0 0 2px rgba(20,150,209,0.4), 0 6px 16px rgba(15,40,70,0.1)`
                      : '0 6px 16px rgba(15,40,70,0.1), 0 0 0 1px rgba(15,40,70,0.04)',
                  transform: isActive ? 'scale(1.06)' : 'scale(1)',
                }}
              >
                <Icon
                  className="w-6 h-6 transition-colors duration-300"
                  style={{ color: isActive || isDone ? HERO_GREEN : '#94a3b8' }}
                  strokeWidth={1.85}
                />
              </div>

              <div
                className="flex-1 pt-1.5 transition-all duration-500"
                style={{ opacity: isActive ? 1 : 0.7 }}
              >
                <p
                  className="text-[11px] font-bold tracking-[0.12em] uppercase mb-1"
                  style={{ color: isActive ? HERO_GREEN : '#94a3b8' }}
                >
                  Step {i + 1}
                </p>
                <h3
                  className="text-[15px] font-bold mb-1.5 leading-snug"
                  style={{ color: isActive ? HERO_GREEN : HERO_NAVY }}
                >
                  {step.title}
                </h3>
                <p className="text-[13px] leading-relaxed" style={{ color: '#556274' }}>
                  {step.body}
                </p>
              </div>
            </li>
          )
        })}
      </ol>

      {/* Progress dots */}
      <div className="flex justify-center items-center gap-1.5 mt-8 lg:mt-10">
        {steps.map((step, i) => (
          <button
            key={step.title}
            type="button"
            aria-label={`Go to ${step.title}`}
            aria-current={active === i ? 'true' : undefined}
            onClick={() => setActive(i)}
            className="rounded-full transition-all duration-300 shrink-0"
            style={{
              width: active === i ? '18px' : '6px',
              height: '6px',
              backgroundColor: active === i ? HERO_GREEN : '#cbd5e1',
            }}
          />
        ))}
      </div>
    </div>
  )
}
