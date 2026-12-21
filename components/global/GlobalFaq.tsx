'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { FM_BLUE, FM_BLUE_RGB, FM_INDIGO } from '@/components/global/theme'

export type GlobalFaqItem = { question: string; answer: string }

const GREEN = FM_BLUE
const NAVY = FM_INDIGO

export default function GlobalFaq({
  faqs,
  heading,
}: {
  faqs: GlobalFaqItem[]
  heading: string
}) {
  const [openId, setOpenId] = useState<number>(-1)

  return (
    <section id="faq" className="relative overflow-hidden py-14 lg:py-16 bg-white">
      {/* Soft green/blue corner wash (matches mock) */}
      <div
        className="pointer-events-none absolute -left-16 bottom-0 w-[380px] h-[280px] opacity-50"
        style={{
          background:
            `radial-gradient(ellipse at bottom left, rgba(${FM_BLUE_RGB},0.28) 0%, rgba(${FM_BLUE_RGB},0.14) 42%, transparent 70%)`,
        }}
        aria-hidden
      />

      <div className="relative max-w-[90rem] mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left — heading + bubbles */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px" style={{ backgroundColor: GREEN }} />
              <p
                className="text-[16px] sm:text-xs font-bold tracking-[0.16em] uppercase"
                style={{ color: GREEN }}
              >
                Frequently Asked Questions
              </p>
            </div>
            <h2
              className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-8 leading-[1.2]"
              style={{ color: NAVY }}
            >
              {heading}
            </h2>
            <img
              src="/global/faq-bubbles.jpg"
              alt=""
              className="hidden lg:block w-full max-w-[440px] h-auto object-contain select-none -ml-1"
              aria-hidden
            />
          </div>

          {/* Right — accordion */}
          <div className="lg:col-span-7 space-y-3">
            {faqs.map((faq, i) => {
              const open = openId === i
              return (
                <div
                  key={faq.question}
                  className="rounded-xl bg-white overflow-hidden shadow-md"
                  style={{ border: '1px solid #e8ecf1' }}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenId(open ? -1 : i)}
                    className="w-full text-left flex items-center gap-3 px-5 py-4"
                  >
                    <span
                      className="flex-1 text-sm sm:text-[15px] font-semibold leading-snug"
                      style={{ color: NAVY }}
                    >
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        open ? 'rotate-180' : ''
                      }`}
                      style={{ color: open ? GREEN : '#94a3b8' }}
                    />
                  </button>
                  {open && (
                    <div className="px-5 pb-4">
                      <p className="text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
