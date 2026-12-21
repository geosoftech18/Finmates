'use client'

import { Linkedin } from 'lucide-react'
import { FM_BLUE, FM_GREY, FM_INDIGO, FM_NAVY } from '@/components/global/theme'

const founders = [
  {
    name: 'CA Pinkesh Jain',
    role: 'Founder & Director',
    credentials: 'Chartered Accountant | Company Secretary',
    image: '/team/pinkesh jain.png',
    linkedin: 'https://www.linkedin.com/in/ca-pinkesh-jain-bbb5bb110',
    points: [
      'Formerly with PwC, Toyota Lakozy, Neo Sports and Vibgyor.',
      'Experience in CFO advisory and financial leadership.',
      'Expertise in financial planning, business restructuring, management reporting and financial controls.',
    ],
  },
  {
    name: 'CA Sumit Khasgiwala',
    role: 'Founder & Director',
    credentials: 'Chartered Accountant | Lead Taxation',
    image: '/team/sumit-khasgiwala.jpeg',
    linkedin: 'https://www.linkedin.com/in/sumit-khasgiwala-61616a5',
    points: [
      'Expert in taxation and regulatory compliance for growing businesses.',
      'Deep experience across tax planning, GST advisory and corporate taxation.',
      'Helps clients navigate complex tax landscapes with practical, filing-ready guidance.',
    ],
  },
]

export default function GlobalLeadershipSection({
  eyebrow = 'Leadership',
  heading = 'Meet the People Behind FinMates Global',
  subheading = 'International clients share confidential financial information with us. Here are the founders accountable for how that work is led.',
}: {
  eyebrow?: string
  heading?: string
  subheading?: string
}) {
  return (
    <section
      id="leadership"
      className="relative overflow-hidden py-14 lg:py-16"
      style={{ backgroundColor: FM_GREY }}
    >
      <div className="relative max-w-[90rem] mx-auto px-6 md:px-10">
        <div className="max-w-3xl mb-10 lg:mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px" style={{ backgroundColor: FM_BLUE }} />
            <p
              className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase"
              style={{ color: FM_BLUE }}
            >
              {eyebrow}
            </p>
          </div>
          <h2
            className="text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-tight leading-[1.15] mb-3"
            style={{ color: FM_INDIGO }}
          >
            {heading}
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed max-w-2xl" style={{ color: '#556274' }}>
            {subheading}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 lg:gap-7">
          {founders.map((person) => (
            <article
              key={person.name}
              className="bg-white overflow-hidden flex flex-col sm:flex-row"
              style={{
                boxShadow: '0 14px 36px rgba(16,36,62,0.08)',
                border: '1px solid rgba(16,36,62,0.06)',
              }}
            >
              <div className="relative sm:w-[42%] min-h-[240px] sm:min-h-full shrink-0 bg-slate-100">
                <img
                  src={person.image}
                  alt={person.name}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(16,36,62,0.35) 0%, transparent 45%)',
                  }}
                  aria-hidden
                />
              </div>

              <div className="flex-1 p-5 sm:p-6 lg:p-7 flex flex-col">
                <p
                  className="text-[11px] font-bold tracking-[0.14em] uppercase mb-1.5"
                  style={{ color: FM_BLUE }}
                >
                  {person.role}
                </p>
                <h3
                  className="text-xl sm:text-[1.35rem] font-extrabold leading-snug mb-1"
                  style={{ color: FM_NAVY }}
                >
                  {person.name}
                </h3>
                <p className="text-[13px] font-medium mb-4" style={{ color: FM_INDIGO }}>
                  {person.credentials}
                </p>

                <ul className="space-y-2.5 mb-5 flex-1">
                  {person.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-600">
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: FM_BLUE }}
                        aria-hidden
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-80"
                  style={{ color: FM_BLUE }}
                >
                  <Linkedin className="w-4 h-4" strokeWidth={1.75} />
                  View LinkedIn profile
                </a> */}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
