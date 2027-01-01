'use client'

import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, type LucideIcon } from 'lucide-react'

import { FM_BLUE, FM_INDIGO } from '@/components/global/theme'

const HERO_GREEN = FM_BLUE
const HERO_NAVY = FM_INDIGO
const AUTOPLAY_MS = 3500
const SLIDE_MS = 700

export type TeamRoleItem = {
  title: string
  body: string
  image: string
  href?: string
  icon?: LucideIcon
}

function useVisibleCount() {
  const [visible, setVisible] = useState(1)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const tablet = window.matchMedia('(min-width: 768px)')
    const update = () => {
      if (desktop.matches) setVisible(4)
      else if (tablet.matches) setVisible(2)
      else setVisible(1)
    }
    update()
    desktop.addEventListener('change', update)
    tablet.addEventListener('change', update)
    return () => {
      desktop.removeEventListener('change', update)
      tablet.removeEventListener('change', update)
    }
  }, [])

  return visible
}

export default function TeamRolesCarousel({ roles }: { roles: TeamRoleItem[] }) {
  const visible = useVisibleCount()
  const [index, setIndex] = useState(0)
  const [animate, setAnimate] = useState(true)
  const [paused, setPaused] = useState(false)
  const canSlide = roles.length > visible
  const slides = canSlide ? [...roles, ...roles.slice(0, visible)] : roles
  const showControls = canSlide

  useEffect(() => {
    setIndex(0)
    setAnimate(false)
  }, [visible])

  useEffect(() => {
    if (animate) return
    const frame = window.requestAnimationFrame(() => setAnimate(true))
    return () => window.cancelAnimationFrame(frame)
  }, [animate])

  useEffect(() => {
    if (!canSlide || index < roles.length) return
    const timer = window.setTimeout(() => {
      setAnimate(false)
      setIndex(0)
    }, SLIDE_MS)
    return () => window.clearTimeout(timer)
  }, [canSlide, index, roles.length])

  useEffect(() => {
    if (!canSlide || paused) return
    const timer = window.setInterval(() => {
      setAnimate(true)
      setIndex((current) => (current >= roles.length ? current : current + 1))
    }, AUTOPLAY_MS)
    return () => window.clearInterval(timer)
  }, [canSlide, paused, visible])

  const goNext = () => {
    if (!canSlide) return
    setAnimate(true)
    setIndex((current) => (current >= roles.length ? current : current + 1))
  }

  const goPrev = () => {
    if (!canSlide) return
    if (index === 0) {
      setAnimate(false)
      setIndex(roles.length)
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setAnimate(true)
          setIndex(roles.length - 1)
        })
      })
      return
    }
    setAnimate(true)
    setIndex((current) => current - 1)
  }

  const activeDot = index % roles.length

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className={`relative ${showControls ? 'px-8 lg:px-0' : ''}`}>
        {showControls && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous team member"
            className="absolute left-0 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/95 text-slate-700 shadow-md lg:hidden"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}

        <div className="overflow-hidden py-2" aria-roledescription="carousel">
          <div
            className="flex"
            style={{
              transform: `translateX(-${index * (100 / visible)}%)`,
              transition: animate ? `transform ${SLIDE_MS}ms ease-in-out` : 'none',
            }}
          >
            {slides.map((role, slideIndex) => (
              <div
                key={`${role.title}-${slideIndex}`}
                className="box-border flex shrink-0 justify-center px-1 py-2"
                style={{ flex: `0 0 ${100 / visible}%`, maxWidth: `${100 / visible}%` }}
                aria-roledescription="slide"
              >
                <div className="relative w-[min(178px,calc(100%-2.75rem))] lg:w-[min(230px,calc(100%-2.75rem))]">
                  <div
                    className="relative flex h-full flex-col overflow-hidden bg-white"
                    style={{
                      transform: 'skewX(-9deg)',
                      boxShadow: '0 10px 22px rgba(0,0,0,0.25)',
                      borderLeft: `8px solid ${HERO_GREEN}`,
                      borderBottom: `6px solid ${HERO_GREEN}`,
                    }}
                  >
                    <div className="relative h-[160px] shrink-0 overflow-hidden lg:h-[180px]">
                      <img
                        src={role.image}
                        alt={role.title}
                        className="absolute inset-0 h-full w-full object-cover object-top"
                        style={{ transform: 'skewX(9deg) scale(1.14)', transformOrigin: 'center' }}
                      />
                      <div
                        className="absolute inset-x-0 bottom-0 h-4"
                        style={{
                          background: 'linear-gradient(to top, rgba(255,255,255,0.95), transparent)',
                          transform: 'skewX(9deg) scaleX(1.15)',
                        }}
                        aria-hidden
                      />
                    </div>
                    <div
                      className="flex min-h-[78px] flex-col items-center justify-start bg-white px-2 pb-3 pt-2 text-center"
                      style={{ transform: 'skewX(9deg)' }}
                    >
                      <h3 className="text-[12px] font-bold leading-snug lg:text-[14px]" style={{ color: HERO_NAVY }}>
                        {role.href ? (
                          <a href={role.href} className="hover:underline" style={{ color: HERO_NAVY }}>
                            {role.title}
                          </a>
                        ) : (
                          role.title
                        )}
                      </h3>
                      <p className="mt-1 text-[10px] leading-snug text-slate-600 lg:text-[11px]">{role.body}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {showControls && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next team member"
            className="absolute right-0 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/95 text-slate-700 shadow-md lg:hidden"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>

      {showControls && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 lg:hidden">
          {roles.map((role, i) => (
            <button
              key={role.title}
              type="button"
              onClick={() => {
                setAnimate(true)
                setIndex(i)
              }}
              aria-label={`Go to ${role.title}`}
              aria-current={activeDot === i ? 'true' : undefined}
              className="shrink-0 rounded-full transition-all duration-300"
              style={{
                width: activeDot === i ? '18px' : '6px',
                height: '6px',
                backgroundColor: activeDot === i ? HERO_GREEN : 'rgba(255,255,255,0.35)',
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
