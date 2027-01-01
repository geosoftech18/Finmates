'use client'

import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  BookOpen,
  Landmark,
  Building2,
  FileScan,
  Wallet,
  Calculator,
  LayoutDashboard,
  FileCheck,
  Briefcase,
  Clock3,
  Lock,
  Users,
  Layers,
  BarChart3,
  CalendarDays,
  Percent,
  Receipt,
  ClipboardCheck,
  Calendar,
  type LucideIcon,
} from 'lucide-react'
import PageBreadcrumbs from '@/components/seo/PageBreadcrumbs'
import GlobalFaq from '@/components/global/GlobalFaq'
import GlobalEnquiryForm from '@/components/global/GlobalEnquiryForm'
import GlobalServicesSection from '@/components/global/GlobalServicesSection'
import IndustriesFeaturedSection from '@/components/global/IndustriesFeaturedSection'
import GlobalLeadershipSection from '@/components/global/GlobalLeadershipSection'
import GlobalPackagesSection from '@/components/global/GlobalPackagesSection'
import GlobalTechnologySection from '@/components/global/GlobalTechnologySection'
import { FM_BLUE, FM_GREY, FM_INDIGO, FM_NAVY, FM_NAVY_MID } from '@/components/global/theme'
import type { CountryPageContent } from '@/lib/global-country-pages'

const HERO_GREEN = FM_BLUE
const HERO_NAVY = FM_INDIGO

const serviceIcons: Record<CountryPageContent['services'][number]['icon'], LucideIcon> = {
  book: BookOpen,
  landmark: Landmark,
  building: Building2,
  scan: FileScan,
  wallet: Wallet,
  calculator: Calculator,
  dashboard: LayoutDashboard,
  check: FileCheck,
  briefcase: Briefcase,
}

const complianceIcons: Record<CountryPageContent['compliance'][number]['icon'], LucideIcon> = {
  percent: Percent,
  landmark: Landmark,
  receipt: Receipt,
  clipboard: ClipboardCheck,
}

const roles = [
  'Dedicated accountant(s) assigned by volume.',
  'Finance manager as your single point of contact.',
  'CA reviewer on every monthly close.',
  'Virtual CFO on a retainer or ad hoc basis.',
]

const startSteps = [
  'Free discovery call',
  'Review of your books, systems and compliance position',
  'Written scope and fixed monthly fee',
  'Transition and go-live (typical onboarding 2 to 4 weeks)',
  'Monthly review call',
]

const featuredIndustries = [
  {
    name: 'Media & Entertainment',
    line: 'Production accounting and project profitability.',
    image: '/global/industry-ecommerce.jpg',
    icon: Layers,
  },
  {
    name: 'Sports & Entertainment',
    line: 'Franchise budgeting and financial management.',
    image: '/global/why-global-building.jpg',
    icon: BarChart3,
  },
  {
    name: 'Real Estate & Construction',
    line: 'Project costing and working capital.',
    image: '/global/industry-real-estate.jpg',
    icon: Building2,
  },
  {
    name: 'Education',
    line: 'Multi-location accounting and fee reconciliation.',
    image: '/global/industry-manufacturing.jpg',
    icon: BookOpen,
  },
  {
    name: 'Hospitality',
    line: 'Revenue controls and operational profitability.',
    image: '/global/enquiry-desk.jpg',
    icon: Briefcase,
  },
  {
    name: 'Trading & Distribution',
    line: 'Inventory and cash flow management.',
    image: '/global/industry-trading.jpg',
    icon: BarChart3,
  },
]

export default function CountryLanding({ country }: { country: CountryPageContent }) {
  const trustItems = [
    { label: country.trustLead, icon: Building2 },
    { label: 'CA-led review', icon: Users },
    { label: 'Dedicated team', icon: Layers },
    { label: 'Monthly MIS', icon: BarChart3 },
    { label: '40+ years of combined founder experience', icon: CalendarDays },
  ]

  const services = country.services.map((service) => ({
    ...service,
    icon: serviceIcons[service.icon],
  }))

  return (
    <>
      <section className="relative overflow-hidden pt-36 lg:pt-36 pb-0 bg-white">
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div
            className="absolute inset-0 lg:hidden bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('${country.heroImage}')` }}
          />
          <div
            className="absolute inset-0 lg:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.88) 42%, rgba(255,255,255,0.78) 100%)',
            }}
          />

          <div
            className="absolute inset-y-0 right-0 hidden lg:block w-[62%] bg-cover bg-right bg-no-repeat"
            style={{
              backgroundImage: `url('${country.heroImage}')`,
              maskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.35) 28%, black 55%)',
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.35) 28%, black 55%)',
            }}
          />
          <div
            className="absolute inset-0 hidden lg:block"
            style={{
              background:
                'linear-gradient(90deg, #ffffff 0%, rgba(255,255,255,0.08) 36%, rgba(255,255,255,0.08) 48%, rgba(255,255,255,0.35) 68%, transparent 88%)',
            }}
          />
          <div
            className="absolute inset-x-0 top-0 hidden lg:block h-28"
            style={{
              background: 'linear-gradient(180deg, rgba(255,255,255,0.75) 0%, transparent 100%)',
            }}
          />
        </div>

        <div className="relative max-w-[90rem] mx-auto px-6 md:px-10">
          <PageBreadcrumbs
            className="mb-3 lg:mb-6"
            variant="dark"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Global', href: '/global' },
              { label: country.shortName },
            ]}
          />

          <div className="grid lg:grid-cols-12 gap-5 lg:gap-6 items-center lg:min-h-[500px]">
            <div className="relative z-10 lg:col-span-5 xl:col-span-5 pb-5 lg:pb-14 pt-1">
              <h1
                className="text-[1.55rem] sm:text-[2.1rem] lg:text-[2.75rem] xl:text-[3rem] font-extrabold leading-[1.15] tracking-tight mb-3 lg:mb-4"
                style={{ color: HERO_NAVY }}
              >
                Outsourced Accounting &amp; Finance Support for{' '}
                <span style={{ color: HERO_GREEN }}>{country.heroHighlight}</span>
              </h1>
              <p
                className="text-sm sm:text-base leading-relaxed mb-5 lg:mb-7 max-w-[34rem]"
                style={{ color: '#4a5568' }}
              >
                {country.heroBody}
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                <a
                  href="#enquiry"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-md text-[13px] sm:text-[15px] font-bold text-white shadow-sm hover:brightness-105 transition-[filter]"
                  style={{ backgroundColor: HERO_GREEN }}
                >
                  Book a Free Consultation
                  <ArrowRight size={16} />
                </a>
                <a
                  href="https://wa.me/919833943176"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-md text-[13px] sm:text-[15px] font-bold bg-white/90 hover:bg-white transition-colors"
                  style={{ color: HERO_NAVY, border: `1.5px solid ${HERO_NAVY}` }}
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden>
                    <path
                      fill="#25D366"
                      d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
                    />
                  </svg>
                  WhatsApp Us
                </a>
              </div>
            </div>

            <div className="relative z-10 hidden lg:flex lg:col-span-7 xl:col-span-7 h-[480px] items-end justify-end">
              <img
                src="/global/uae/uae-hero-laptop.png"
                alt={`Finance dashboard on laptop for ${country.name} accounting`}
                className="absolute bottom-0 right-[8%] h-[92%] w-auto max-w-[min(100%,560px)] object-contain object-bottom select-none pointer-events-none"
              />

              <div
                className="absolute right-0 top-[16%] w-[200px] rounded-2xl px-3.5 py-3.5 backdrop-blur-md"
                style={{
                  background: 'rgba(255,255,255,0.94)',
                  border: '1px solid rgba(255,255,255,0.95)',
                  boxShadow: '0 14px 32px rgba(15, 40, 70, 0.14)',
                }}
              >
                <ul>
                  {country.heroOps.map((op, i) => (
                    <li
                      key={op}
                      className={`flex items-center justify-between py-2 ${
                        i < country.heroOps.length - 1 ? 'border-b border-slate-100' : ''
                      }`}
                    >
                      <span className="text-[13px] font-medium" style={{ color: '#445265' }}>
                        {op}
                      </span>
                      <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: HERO_GREEN }} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 border-t border-slate-200/80 bg-white/95 backdrop-blur-sm">
          <div className="max-w-[90rem] mx-auto px-6 md:px-10 py-4 lg:py-6">
            <ul className="flex flex-wrap lg:flex-nowrap items-stretch gap-y-3 lg:gap-y-4">
              {trustItems.map((item, i) => {
                const Icon = item.icon
                return (
                  <li
                    key={item.label}
                    className={`flex items-start gap-2 w-1/2 lg:w-auto lg:flex-1 py-0.5 lg:py-1 ${
                      i > 0 ? 'lg:border-l lg:border-[#d7dee8] lg:pl-5' : ''
                    } ${i % 2 === 1 ? 'border-l border-[#d7dee8] pl-3 sm:pl-4' : 'pr-3'}`}
                  >
                    <Icon
                      className="w-4 h-4 lg:w-5 lg:h-5 mt-0.5 shrink-0"
                      style={{ color: HERO_GREEN }}
                      strokeWidth={1.75}
                    />
                    <span
                      className="text-[11px] sm:text-[13px] font-semibold leading-snug"
                      style={{ color: HERO_NAVY }}
                    >
                      {item.label}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden py-14 lg:py-16"
        style={{
          background:
            `radial-gradient(ellipse 80% 70% at 70% 40%, #ffffff 0%, ${FM_GREY} 55%, #eef2f7 100%)`,
        }}
      >
        <div className="relative max-w-[90rem] mx-auto px-6 md:px-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 xl:gap-8 items-center">
            <div className="lg:col-span-6 relative z-10">
              <img
                src={country.whyImage}
                alt={country.whyImageAlt}
                className="block w-full h-[280px] sm:h-[360px] lg:h-[420px] object-cover rounded-2xl"
                style={{ filter: 'drop-shadow(6px 14px 28px rgba(15,40,70,0.12))' }}
              />
            </div>

            <div className="lg:col-span-6 relative z-10 lg:pl-6 xl:pl-10">
              <h2
                className="text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold tracking-tight leading-[1.15] mb-5"
                style={{ color: HERO_NAVY }}
              >
                {country.whyHeading}
              </h2>
              {country.whyParagraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={`text-[15px] leading-relaxed max-w-2xl ${
                    index < country.whyParagraphs.length - 1 ? 'mb-4' : ''
                  }`}
                  style={{ color: '#556274' }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="services"
        className="relative overflow-hidden py-10 lg:py-12"
        style={{
          background:
            `radial-gradient(ellipse 85% 70% at 30% 20%, #ffffff 0%, ${FM_GREY} 52%, #eef2f7 100%)`,
        }}
      >
        <div
          className="pointer-events-none absolute -right-20 top-10 w-[280px] h-[280px] rounded-full opacity-40 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(20,150,209,0.18) 0%, transparent 70%)',
          }}
          aria-hidden
        />

        <div className="relative max-w-[90rem] mx-auto px-6 md:px-10">
          <div className="max-w-3xl mb-6 lg:mb-8">
            <div className="flex items-center gap-3 mb-2">
              <span className="w-8 h-px" style={{ backgroundColor: HERO_GREEN }} />
              <p
                className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase"
                style={{ color: HERO_GREEN }}
              >
                What We Deliver
              </p>
            </div>
            <h2
              className="text-xl sm:text-2xl lg:text-[1.85rem] font-extrabold tracking-tight leading-[1.15] mb-2"
              style={{ color: HERO_NAVY }}
            >
              {country.servicesHeading}
            </h2>
            <p className="text-sm leading-relaxed max-w-2xl" style={{ color: '#556274' }}>
              {country.servicesLead} — with{' '}
              <a
                href="/services/cfo-services"
                className="font-semibold underline underline-offset-2"
                style={{ color: HERO_GREEN }}
              >
                Virtual CFO
              </a>
              ,{' '}
              <a
                href="/services/F&A-outsourcing"
                className="font-semibold underline underline-offset-2"
                style={{ color: HERO_GREEN }}
              >
                F&amp;A outsourcing
              </a>{' '}
              and{' '}
              <a
                href="/services/direct-tax"
                className="font-semibold underline underline-offset-2"
                style={{ color: HERO_GREEN }}
              >
                tax support
              </a>{' '}
              available through FinMates.
            </p>
          </div>

          <GlobalServicesSection services={services} />
        </div>
      </section>

      <GlobalPackagesSection />
      <GlobalTechnologySection />

      <section
        className="relative overflow-hidden py-14 lg:py-16"
        style={{
          background:
            `radial-gradient(ellipse 80% 70% at 75% 35%, #ffffff 0%, ${FM_GREY} 50%, #eef2f7 100%)`,
        }}
      >
        <div className="relative max-w-[90rem] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px" style={{ backgroundColor: HERO_GREEN }} />
              <p
                className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase"
                style={{ color: HERO_GREEN }}
              >
                Entity Structures
              </p>
            </div>
            <h2
              className="text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-tight leading-[1.15] mb-4"
              style={{ color: HERO_NAVY }}
            >
              {country.structuresHeading}
            </h2>
            <p className="text-[15px] leading-relaxed mb-6 max-w-md" style={{ color: '#556274' }}>
              Your accounting needs depend on where and how you operate.
            </p>
            <p
              className="text-sm font-medium leading-relaxed max-w-md pl-4 border-l-2"
              style={{ color: HERO_NAVY, borderColor: HERO_GREEN }}
            >
              We do not replace your tax advisor or auditor. We give them better data, faster.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {country.structures.map((item, i) => {
              const mobileNavy = i % 2 === 0
              const desktopNavy = i === 0 || i === 3
              const navyGradient = {
                background: `linear-gradient(145deg, ${FM_NAVY} 0%, ${FM_NAVY_MID} 100%)`,
                boxShadow: '0 14px 32px rgba(16,36,62,0.18)',
              }
              const greenGradient = {
                background: `linear-gradient(145deg, ${HERO_GREEN} 0%, #0f7fb3 100%)`,
                boxShadow: '0 14px 32px rgba(20,150,209,0.22)',
              }

              return (
                <div
                  key={item.title}
                  className="relative rounded-2xl p-4 sm:p-7 min-h-0 sm:min-h-[200px] flex flex-col transition-transform duration-300 hover:-translate-y-1 overflow-hidden"
                >
                  <div
                    className="absolute inset-0 sm:hidden rounded-2xl"
                    style={mobileNavy ? navyGradient : greenGradient}
                    aria-hidden
                  />
                  <div
                    className="absolute inset-0 hidden sm:block rounded-2xl"
                    style={desktopNavy ? navyGradient : greenGradient}
                    aria-hidden
                  />

                  <div className="relative z-10 flex flex-col flex-1 sm:justify-center">
                    <h3 className="text-[15px] sm:text-lg font-extrabold text-white mb-1.5 sm:mb-2.5 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[13px] sm:text-sm text-white/80 leading-relaxed mb-4 sm:mb-6">
                      {item.body}
                    </p>
                    <div
                      className="w-full h-[1px]"
                      style={{
                        backgroundImage:
                          'repeating-linear-gradient(90deg, rgba(255,255,255,0.55) 0 14px, transparent 14px 24px)',
                      }}
                      aria-hidden
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden py-14 lg:py-16"
        style={{
          background:
            `radial-gradient(ellipse 85% 70% at 50% 0%, #ffffff 0%, ${FM_GREY} 48%, #eef2f7 100%)`,
        }}
      >
        <div className="relative max-w-[90rem] mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-10 lg:mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px" style={{ backgroundColor: HERO_GREEN }} />
              <p
                className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase"
                style={{ color: HERO_GREEN }}
              >
                Compliance Snapshot
              </p>
            </div>
            <h2
              className="text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-tight leading-[1.15] mb-3"
              style={{ color: HERO_NAVY }}
            >
              {country.complianceHeading}
            </h2>
            <p className="text-[15px] leading-relaxed" style={{ color: '#556274' }}>
              What businesses need to know — and how FinMates Global keeps your books ready for each
              requirement.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 lg:gap-5">
            {country.compliance.map((row) => {
              const Icon = complianceIcons[row.icon]
              return (
                <article
                  key={row.area}
                  className="group relative overflow-hidden rounded-2xl bg-white p-6 sm:p-7 transition-transform duration-300 hover:-translate-y-0.5"
                  style={{
                    boxShadow: '0 12px 32px rgba(15,40,70,0.08)',
                    border: '1px solid rgba(15,40,70,0.06)',
                  }}
                >
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-1"
                    style={{
                      background: `linear-gradient(90deg, ${HERO_GREEN} 0%, #35c0e4 100%)`,
                    }}
                    aria-hidden
                  />

                  <div className="flex items-center gap-3 mb-5">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-xl bg-white"
                      style={{
                        boxShadow: '0 8px 20px rgba(15,40,70,0.10), 0 0 0 1px rgba(15,40,70,0.04)',
                      }}
                    >
                      <Icon className="w-5 h-5" style={{ color: HERO_GREEN }} strokeWidth={1.85} />
                    </span>
                    <h3
                      className="text-lg font-extrabold tracking-tight"
                      style={{ color: HERO_NAVY }}
                    >
                      {row.area}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p
                        className="text-[11px] font-bold tracking-[0.12em] uppercase mb-1.5"
                        style={{ color: '#7a8699' }}
                      >
                        What you need to know
                      </p>
                      <p className="text-sm leading-relaxed" style={{ color: '#556274' }}>
                        {row.need}
                      </p>
                    </div>

                    <div
                      className="rounded-xl px-4 py-3.5"
                      style={{ backgroundColor: 'rgba(20,150,209,0.08)' }}
                    >
                      <p
                        className="text-[11px] font-bold tracking-[0.12em] uppercase mb-1.5"
                        style={{ color: HERO_GREEN }}
                      >
                        How FinMates Global helps
                      </p>
                      <p
                        className="text-sm font-medium leading-relaxed"
                        style={{ color: HERO_NAVY }}
                      >
                        {row.help}
                      </p>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden py-14 lg:py-16"
        style={{
          background:
            `radial-gradient(ellipse 85% 70% at 20% 40%, #ffffff 0%, ${FM_GREY} 55%, #eef2f7 100%)`,
        }}
      >
        <div className="relative max-w-[90rem] mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px" style={{ backgroundColor: HERO_GREEN }} />
              <p
                className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase"
                style={{ color: HERO_GREEN }}
              >
                Your Dedicated Team
              </p>
            </div>
            <h2
              className="text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-tight leading-[1.15] mb-4"
              style={{ color: HERO_NAVY }}
            >
              {country.teamHeading}
            </h2>
            <p className="text-[15px] leading-relaxed mb-7 max-w-xl" style={{ color: '#556274' }}>
              {country.teamBody}
            </p>
            <ul className="space-y-3.5">
              {roles.map((role) => (
                <li key={role} className="flex gap-3 items-start">
                  <span
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white"
                    style={{
                      boxShadow: '0 6px 16px rgba(15,40,70,0.08), 0 0 0 1px rgba(15,40,70,0.04)',
                    }}
                  >
                    <Clock3 className="w-4 h-4" style={{ color: HERO_GREEN }} strokeWidth={1.85} />
                  </span>
                  <span className="text-sm sm:text-[15px] leading-snug pt-1.5" style={{ color: HERO_NAVY }}>
                    {role.includes('Virtual CFO') ? (
                      <>
                        <a
                          href="/services/cfo-services"
                          className="font-semibold underline underline-offset-2"
                          style={{ color: HERO_GREEN }}
                        >
                          Virtual CFO
                        </a>{' '}
                        on a retainer or ad hoc basis.
                      </>
                    ) : (
                      role
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="relative overflow-hidden rounded-2xl p-7 sm:p-8 lg:p-9"
            style={{
              background: `linear-gradient(145deg, ${FM_NAVY} 0%, ${FM_NAVY_MID} 55%, #3B3D99 120%)`,
              boxShadow: '0 18px 40px rgba(16,36,62,0.22)',
            }}
          >
            <div
              className="pointer-events-none absolute -right-16 -top-16 w-48 h-48 rounded-full opacity-40 blur-2xl"
              style={{ background: 'radial-gradient(circle, rgba(20,150,209,0.45), transparent 70%)' }}
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -left-10 bottom-0 w-40 h-40 rounded-full opacity-30 blur-2xl"
              style={{ background: 'radial-gradient(circle, rgba(59,61,153,0.35), transparent 70%)' }}
              aria-hidden
            />

            <div className="relative z-10">
              <p
                className="text-[11px] font-bold tracking-[0.16em] uppercase mb-2"
                style={{ color: HERO_GREEN }}
              >
                Getting Started
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-6 tracking-tight">
                How we start
              </h3>
              <ol className="space-y-4">
                {startSteps.map((step, i) => (
                  <li key={step} className="flex gap-3.5 items-start">
                    <span
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                      style={{
                        backgroundColor: HERO_GREEN,
                        boxShadow: '0 6px 14px rgba(20,150,209,0.35)',
                      }}
                    >
                      {i + 1}
                    </span>
                    <span className="text-sm sm:text-[15px] text-white/85 leading-snug pt-1.5">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section id="industries" className="relative overflow-hidden py-12 lg:py-14 bg-white">
        <div className="relative max-w-[90rem] mx-auto px-6 md:px-10">
          <IndustriesFeaturedSection
            heading={country.industriesHeading}
            items={featuredIndustries}
          />
        </div>
      </section>

      <GlobalLeadershipSection
        heading="Meet the People Behind FinMates Global"
        subheading={country.leadershipSubheading}
      />

      <section className="py-20 lg:py-24" style={{ backgroundColor: FM_NAVY }}>
        <div className="max-w-[90rem] mx-auto px-6 md:px-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-8">
            {country.whyChooseHeading}
          </h2>
          <div className="grid sm:grid-cols-5 gap-4">
            {country.whyUs.map((item) => (
              <div
                key={item}
                className="flex gap-3 rounded-2xl p-5"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <ShieldCheck className="w-5 h-5 text-[#7dd3c0] flex-shrink-0 mt-0.5" />
                <p className="text-sm text-white/80 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-white/55">
            Coming from the wider FinMates network? Start at{' '}
            <a href="/global" className="text-[#7dd3c0] underline underline-offset-2">
              FinMates Global
            </a>{' '}
            or{' '}
            <a href="/global#enquiry" className="text-[#7dd3c0] underline underline-offset-2">
              Contact Us
            </a>
            .
          </p>
        </div>
      </section>

      <GlobalFaq faqs={country.faqs} heading="Frequently asked questions" />

      <section
        id="enquiry"
        className="relative overflow-hidden py-16 lg:py-20"
        style={{
          background: `linear-gradient(135deg, ${FM_NAVY} 0%, ${FM_NAVY_MID} 42%, #244a78 100%)`,
        }}
      >
        <div
          className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-[55%] h-[120%] opacity-90"
          style={{
            background:
              `radial-gradient(ellipse at 70% 45%, rgba(20,150,209,0.55) 0%, rgba(20,150,209,0.22) 38%, transparent 68%)`,
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute right-0 bottom-0 w-[48%] h-[55%]"
          style={{
            background:
              'linear-gradient(160deg, transparent 20%, rgba(20,150,209,0.35) 55%, rgba(58,200,90,0.55) 100%)',
            clipPath: 'polygon(18% 100%, 100% 35%, 100% 100%)',
          }}
          aria-hidden
        />

        <div className="relative z-10 max-w-[90rem] mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="flex flex-col">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.5rem] font-extrabold text-white tracking-tight leading-[1.15] mb-4 max-w-lg">
              {country.enquiryHeading}
            </h2>
            <p className="text-white/75 text-sm sm:text-base leading-relaxed mb-7 max-w-md">
              Book a free 30-minute consultation or send us your details and we will respond within one
              business day.
            </p>
            <a
              href="#enquiry"
              className="inline-flex w-fit items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{
                background: `linear-gradient(90deg, ${HERO_GREEN} 0%, #3B3D99 60%, #35b8d8 100%)`,
              }}
            >
              <Calendar className="w-4 h-4" strokeWidth={2.2} />
              Request a 30-minute Call
              <ArrowRight className="w-4 h-4" />
            </a>

            <div className="mt-6 flex items-start gap-2 text-sm text-white/55">
              <Lock className="w-4 h-4 mt-0.5 flex-shrink-0" />
              NDAs, role-based access and maker-checker review on every engagement.
            </div>

            <img
              src="/global/cta-vector.png"
              alt=""
              className="mt-10 w-full max-w-xl lg:max-w-2xl object-contain select-none drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
              aria-hidden
            />
          </div>

          <div className="relative">
            <GlobalEnquiryForm
              market="global"
              heading="Request a proposal"
              showSecondaryCta={false}
              defaultCountry={country.defaultCountry}
              phoneCountry={country.phoneCountry}
              submitLabel="Request a Proposal"
            />
          </div>
        </div>

        <p className="relative z-10 max-w-[90rem] mx-auto px-6 md:px-10 mt-10 text-xs text-white/40 leading-relaxed">
          {country.disclaimer}
        </p>
      </section>
    </>
  )
}
