'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, type LucideIcon } from 'lucide-react'

import { FM_BLUE, FM_INDIGO } from '@/components/global/theme'

const HERO_GREEN = FM_BLUE
const HERO_NAVY = FM_INDIGO

export type GlobalServiceItem = {
  icon: LucideIcon
  title: string
  body: string
  href?: string
}

function ServiceCard({ service }: { service: GlobalServiceItem }) {
  const Icon = service.icon
  return (
    <article className="group flex flex-col items-center text-center px-4 py-4 sm:px-5 sm:py-5 h-full">
      <div
        className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-white transition-transform duration-300 group-hover:-translate-y-0.5"
        style={{
          boxShadow: '0 8px 20px rgba(15,40,70,0.10), 0 0 0 1px rgba(15,40,70,0.04)',
        }}
      >
        <Icon className="w-7 h-7" style={{ color: HERO_GREEN }} strokeWidth={1.7} />
      </div>
      <h3
        className="text-[13px] sm:text-sm font-bold mb-1.5 leading-snug max-w-[220px]"
        style={{ color: HERO_NAVY }}
      >
        {service.href ? (
          <a
            href={service.href}
            className="inline-flex items-center justify-center gap-1"
            style={{ color: HERO_NAVY }}
          >
            {service.title}
            <ArrowRight
              className="w-3 h-3 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0"
              style={{ color: HERO_GREEN }}
            />
          </a>
        ) : (
          service.title
        )}
      </h3>
      <p className="text-[12px] sm:text-[13px] leading-snug max-w-[260px]" style={{ color: '#556274' }}>
        {service.body}
      </p>
    </article>
  )
}

function MobileCarousel({ services }: { services: GlobalServiceItem[] }) {
  const [current, setCurrent] = useState(0)
  const goPrev = () => setCurrent((i) => (i === 0 ? services.length - 1 : i - 1))
  const goNext = () => setCurrent((i) => (i === services.length - 1 ? 0 : i + 1))

  useEffect(() => {
    if (services.length <= 1) return
    const id = window.setInterval(() => {
      setCurrent((i) => (i === services.length - 1 ? 0 : i + 1))
    }, 3500)
    return () => window.clearInterval(id)
  }, [services.length])

  return (
    <div className="md:hidden">
      <div className="relative px-10">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous service"
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full flex items-center justify-center bg-white border border-slate-200 text-slate-600 shadow-sm"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="overflow-hidden w-full rounded-2xl bg-white/80 border border-[#e4ebf2]" aria-roledescription="carousel">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {services.map((service) => (
              <div
                key={service.title}
                className="w-full flex-[0_0_100%] max-w-full box-border py-2"
                aria-roledescription="slide"
              >
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next service"
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full flex items-center justify-center bg-white border border-slate-200 text-slate-600 shadow-sm"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="flex justify-center items-center gap-1.5 mt-4 flex-wrap px-2">
        {services.map((service, i) => (
          <button
            key={service.title}
            type="button"
            onClick={() => setCurrent(i)}
            aria-label={`Go to ${service.title}`}
            aria-current={current === i ? 'true' : undefined}
            className="rounded-full transition-all duration-300 shrink-0"
            style={{
              width: current === i ? '18px' : '6px',
              height: '6px',
              backgroundColor: current === i ? HERO_GREEN : '#cbd5e1',
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default function GlobalServicesSection({ services }: { services: GlobalServiceItem[] }) {
  return (
    <>
      <MobileCarousel services={services} />

      <div className="hidden md:grid sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => {
          const smLeft = i % 2 === 1
          const smTop = i >= 2
          const lgLeft = i % 3 !== 0
          const lgTop = i >= 3
          return (
            <div
              key={service.title}
              className={`transition-colors hover:bg-white/75 ${
                smLeft ? 'sm:border-l sm:border-[#dce3ec]' : ''
              } ${smTop ? 'sm:border-t sm:border-[#dce3ec]' : ''} ${
                lgLeft ? 'lg:border-l lg:border-[#dce3ec]' : 'lg:border-l-0'
              } ${lgTop ? 'lg:border-t lg:border-[#dce3ec]' : 'lg:border-t-0'}`}
            >
              <ServiceCard service={service} />
            </div>
          )
        })}
      </div>
    </>
  )
}
