'use client'

import {
  ArrowRight,
  Users,
  Clock3,
  BookOpen,
  FileSpreadsheet,
  Wallet,
  LayoutDashboard,
  Calculator,
  LineChart,
  Landmark,
  FileCheck,
  Briefcase,
  CheckCircle2,
  Lock,
  CalendarDays,
  Layers,
  TrendingUp,
  Coins,
  Maximize2,
  Phone,
  Laptop,
  CirclePlay,
  BarChart3,
  ChevronRight,
  BookUser,
  Shield,
  RefreshCw,
  Share2,
  Building2,
  Package,
  Factory,
  MapPin,
  Globe2,
  FilePenLine,
  FolderSync,
  Target,
  Calendar,
} from 'lucide-react'
import PageBreadcrumbs from '@/components/seo/PageBreadcrumbs'
import GlobalFaq from '@/components/global/GlobalFaq'
import GlobalEnquiryForm from '@/components/global/GlobalEnquiryForm'
import GlobalServicesSection from '@/components/global/GlobalServicesSection'
import TeamRolesCarousel from '@/components/global/TeamRolesCarousel'
import ProcessSteps from '@/components/global/ProcessSteps'
import { globalFaqs } from '@/lib/global-faqs'

const HERO_GREEN = '#2faf4a'
const HERO_NAVY = '#0b1f3a'

const trustItems = [
  { bold: '16+', rest: 'Years of Finance Experience', icon: CalendarDays },
  { bold: 'CA-led', rest: 'Team', icon: Users },
  { bold: 'Dedicated', rest: 'Team Model', icon: Layers },
  { bold: 'Confidential', rest: 'by Design', icon: Lock },
]

const heroOps = ['Bookkeeping', 'Reporting & MIS', 'Tax & Compliance', 'Virtual CFO']

const whyPoints = [
  { line1: 'Lower cost,', line2: 'higher capability', icon: Coins },
  { line1: 'A team', line2: 'that stays', icon: Users },
  { line1: 'Scale up', line2: 'or down easily', icon: Maximize2 },
  { line1: 'Extended', line2: 'working hours', line3: 'with global overlap', icon: Clock3 },
]

const services = [
  {
    icon: BookOpen,
    title: 'Bookkeeping & Accounting',
    body: 'Daily transaction posting, bank and card reconciliations, ledger reviews and clean books you can rely on, on your accounting software.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Accounts Payable',
    body: 'Invoice capture, three-way matching, approval workflows, vendor reconciliations and scheduled payment runs.',
  },
  {
    icon: Wallet,
    title: 'Accounts Receivable & Collections',
    body: 'Invoicing, ageing reports, structured follow-ups and cash application to bring your working capital back faster.',
  },
  {
    icon: LayoutDashboard,
    title: 'Month-End Close & Management Reporting',
    body: 'Reliable closes, P&L, balance sheet, cash-flow statements and MIS dashboards delivered on a fixed calendar.',
  },
  {
    icon: Calculator,
    title: 'Payroll Processing Support',
    body: 'Payroll inputs, calculations, payslips and journal entries prepared for your review and approval.',
  },
  {
    icon: LineChart,
    title: 'Budgeting, FP&A & Cash-Flow Forecasting',
    body: 'Budgets, rolling forecasts and variance analysis that turn the numbers into decisions.',
  },
  {
    icon: Landmark,
    title: 'Tax & Compliance Support',
    body: 'Indirect tax workings (VAT, sales tax or GST), schedules and filing-ready data, coordinated with your licensed local tax advisor where local law requires.',
  },
  {
    icon: FileCheck,
    title: 'Financial Statements & Audit Support',
    body: 'Trial balances, schedules and statements prepared to your reporting framework, with documentation ready for your auditors.',
  },
  {
    icon: Briefcase,
    title: 'Virtual CFO & Finance Leadership',
    body: 'Experienced CFO guidance on cash, profitability, fundraising and growth, without a full-time CFO salary.',
    href: '/services/cfo-services',
  },
]

const roles = [
  {
    title: 'Accountant / Senior Accountant',
    body: 'Day-to-day bookkeeping, AP, AR and reconciliations.',
    icon: Users,
    image: '/global/team-accountant.jpg',
  },
  {
    title: 'Finance Manager / Controller',
    body: 'Month-end close, reporting, process control and your main point of contact.',
    icon: BookUser,
    image: '/global/team-manager.jpg',
  },
  {
    title: 'CA Reviewer',
    body: 'Independent quality review before numbers reach you.',
    icon: Shield,
    image: '/global/team-ca-reviewer.jpg',
  },
  {
    title: 'Virtual CFO',
    body: 'Strategy, forecasting, fundraising readiness and board-level reporting.',
    href: '/services/cfo-services',
    icon: RefreshCw,
    image: '/global/team-cfo.jpg',
  },
]

const models = [
  {
    name: 'Dedicated team',
    bestFor: 'Companies needing full finance function coverage',
    how: 'Named full-time team working only on your business',
    icon: Users,
  },
  {
    name: 'Shared team',
    bestFor: 'Small and growing businesses',
    how: 'Fixed scope delivered by a pooled team, priced on volume',
    icon: Users,
  },
  {
    name: 'Project-based',
    bestFor: 'Clean-ups, audits, migrations, due diligence',
    how: 'Defined deliverables and timeline',
    icon: Layers,
  },
  {
    name: 'Hybrid',
    bestFor: 'Businesses with an existing in-house team',
    how: 'We handle transactions and reporting; you keep control of strategy',
    icon: Share2,
  },
]

const steps = [
  {
    title: 'Discovery call',
    body: 'We learn your structure, systems, volumes and pain points. No obligation.',
    icon: Phone,
  },
  {
    title: 'Process and systems review',
    body: 'We map current workflows, access and risks, and agree the scope and service levels.',
    icon: Laptop,
  },
  {
    title: 'Transition plan',
    body: 'Documentation, access setup, data hand-over and a pilot period. Typical onboarding: 2 to 4 weeks.',
    icon: Layers,
  },
  {
    title: 'Go-live',
    body: 'Your dedicated team takes over day-to-day work on an agreed calendar.',
    icon: CirclePlay,
  },
  {
    title: 'Monthly review',
    body: 'A standing review call covers results, issues and improvements.',
    icon: BarChart3,
  },
]

const featuredIndustries = [
  {
    name: 'Real estate & construction',
    line: 'Project-wise accounting and escrow tracking.',
    image: '/global/industry-real-estate.jpg',
    icon: Building2,
  },
  {
    name: 'Trading & distribution',
    line: 'Inventory costing and supplier reconciliations.',
    image: '/global/industry-trading.jpg',
    icon: Package,
  },
  {
    name: 'E-commerce & retail',
    line: 'Channel margins, returns and cash timing.',
    image: '/global/industry-ecommerce.jpg',
    icon: Layers,
  },
  {
    name: 'Manufacturing',
    line: 'COGS, inventory and production cost visibility.',
    image: '/global/industry-manufacturing.jpg',
    icon: Factory,
  },
]

const industries = [
  ...featuredIndustries.map(({ name, line }) => ({ name, line })),
  { name: 'Professional services & consultancies', line: 'Utilisation, retainers and project profitability.' },
  { name: 'Hospitality & F&B', line: 'Outlet P&L, cost control and seasonal cash.' },
  { name: 'Logistics & freight', line: 'Working capital cycles and vendor credit terms.' },
  { name: 'Healthcare', line: 'Receivables, compliance costs and clinic reporting.' },
  { name: 'Technology & SaaS', line: 'Revenue recognition and subscription metrics.' },
]

const markets = [
  {
    name: 'United Arab Emirates',
    status: 'Live' as const,
    href: '/global/uae',
    icon: MapPin,
    image: '/global/market-uae.jpg',
  },
  {
    name: 'Wider GCC',
    status: 'Coming Soon' as const,
    icon: Globe2,
    image: '/global/market-gcc.jpg',
  },
  {
    name: 'United Kingdom',
    status: 'Coming Soon' as const,
    icon: Globe2,
    image: '/global/market-uk.jpg',
  },
  {
    name: 'United States',
    status: 'Coming Soon' as const,
    icon: Globe2,
    image: '/global/market-us.jpg',
  },
  {
    name: 'Singapore',
    status: 'Coming Soon' as const,
    icon: Globe2,
    image: '/global/market-singapore.jpg',
  },
  {
    name: 'Australia',
    status: 'Coming Soon' as const,
    icon: Globe2,
    image: '/global/market-australia.jpg',
  },
]

const confidentiality = [
  {
    label: 'NDA-led engagement',
    detail: 'Non-disclosure agreements with the firm and every team member.',
    icon: FilePenLine,
  },
  {
    label: 'Role-based access',
    detail:
      'Role-based, least-privilege access to your systems and files; you own the accounts and can revoke access anytime.',
    icon: Lock,
  },
  {
    label: 'Maker-checker review',
    detail: 'Maker-checker review on every deliverable.',
    icon: Layers,
  },
  {
    label: 'Secure document exchange',
    detail: 'Secure document exchange and backed-up working files.',
    icon: FolderSync,
  },
]

const whyUs = [
  {
    title: 'Backed by 16+ years of FinMates',
    body: 'The same founders and CA-led team behind our CFO, F&A and tax practices.',
    icon: CalendarDays,
  },
  {
    title: 'Finance leadership, not just data entry',
    body: 'Our virtual CFO practice means your numbers come with advice.',
    icon: BarChart3,
  },
  {
    title: 'Transparent by default',
    body: 'Fixed scope, written service levels and monthly reporting on what was done.',
    icon: Target,
  },
  {
    title: 'One brand, one standard',
    body: 'FinMates Global works with FinMates’ India teams, so you can add tax, fundraising or CFO support later without changing providers.',
    icon: Layers,
  },
]

export default function GlobalLanding() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-36 lg:pt-26 pb-5 lg:pb-6">
        {/* Cityscape background */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('/global/hero-cityscape.png')",
              backgroundPosition: 'center 40%',
            }}
          />
          {/* Mobile: soft white wash for readable copy */}
          <div
            className="absolute inset-0 lg:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.88) 42%, rgba(255,255,255,0.78) 100%)',
            }}
          />
          {/* Desktop: fade clear on the left for copy */}
          <div
            className="absolute inset-0 hidden lg:block"
            style={{
              background:
                'linear-gradient(90deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.94) 38%, rgba(255,255,255,0.55) 58%, rgba(255,255,255,0.15) 78%, transparent 100%)',
            }}
          />
          <div
            className="absolute inset-0 hidden lg:block"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.55) 0%, transparent 28%, transparent 72%, rgba(255,255,255,0.35) 100%)',
            }}
          />
          {/* Green diagonal stripe — desktop only */}
          <div
            className="absolute top-[-12%] right-[16%] hidden lg:block w-[110px] h-[130%] origin-top"
            style={{
              backgroundColor: HERO_GREEN,
              transform: 'skewX(-24deg)',
            }}
          />
        </div>

        <div className="relative max-w-[90rem] mx-auto px-6 md:px-10">
          <PageBreadcrumbs
            className="mb-3 lg:mb-6"
            variant="dark"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Global' },
            ]}
          />

          <div className="grid lg:grid-cols-12 gap-5 lg:gap-8 items-end lg:min-h-[480px]">
            {/* Left — exact mock copy */}
            <div className="relative z-10 lg:col-span-7 xl:col-span-6 pb-5 lg:pb-14 pt-1 lg:pt-4">
              <p
                className="text-[10px] sm:text-xs font-bold tracking-[0.16em] uppercase mb-2 lg:mb-3"
                style={{ color: HERO_GREEN }}
              >
                Finance &amp; Accounting Outsourcing
              </p>
              <h1
                className="text-[1.55rem] sm:text-[2.1rem] lg:text-[3.45rem] font-extrabold leading-[1.15] tracking-tight mb-3 lg:mb-4"
                style={{ color: HERO_NAVY }}
              >
                Your Global Finance Team{' '}
                <span className="whitespace-nowrap" style={{ color: HERO_GREEN }}>
                  in India.
                </span>
              </h1>
              <p
                className="text-sm sm:text-base leading-relaxed mb-5 lg:mb-6 max-w-[34rem]"
                style={{ color: '#3d4a5c' }}
              >
                Accurate books, on-time reporting and CFO-level insight for growing businesses around
                the world.
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 mb-6 lg:mb-8">
                <a
                  href="#enquiry"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-md text-[13px] sm:text-[16px] font-bold text-white shadow-sm hover:brightness-105 transition-[filter]"
                  style={{ backgroundColor: HERO_GREEN }}
                >
                  Book a Free Consultation
                  <ArrowRight size={16} />
                </a>
                <a
                  href="#enquiry"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-md text-[13px] sm:text-[16px] font-bold bg-white/90 hover:bg-white transition-colors"
                  style={{ color: HERO_NAVY, border: `1.5px solid ${HERO_NAVY}` }}
                >
                  Get a Custom Proposal
                </a>
              </div>

              {/* Stats row — matches mock: icon | bold + rest, thin vertical rules */}
              <ul className="flex flex-wrap lg:flex-nowrap items-stretch gap-y-3 lg:gap-y-0">
                {trustItems.map((item, i) => {
                  const Icon = item.icon
                  return (
                    <li
                      key={item.bold}
                      className={`flex items-start gap-2 lg:gap-2.5 w-1/2 lg:w-auto lg:flex-1 py-0.5 lg:py-1 ${
                        i > 0 ? 'lg:border-l lg:border-[#cfd6de] lg:pl-4' : ''
                      } ${i % 2 === 1 ? 'border-l border-[#cfd6de] pl-3 sm:pl-4' : 'pr-3'}`}
                    >
                      <Icon
                        className="w-4 h-4 lg:w-[17px] lg:h-[17px] mt-[2px] flex-shrink-0"
                        style={{ color: HERO_GREEN }}
                        strokeWidth={1.75}
                      />
                      <span
                        className="text-[11px] sm:text-[13px] leading-[1.35]"
                        style={{ color: '#445265' }}
                      >
                        <strong className="font-bold" style={{ color: HERO_NAVY }}>
                          {item.bold}{' '}
                          {item.rest}
                        </strong>
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* Right — professional + glass card (desktop only) */}
            <div className="relative z-10 hidden lg:block lg:col-span-5 xl:col-span-6 h-[480px]">
              <img
                src="/global/hero-professional.png"
                alt="FinMates Global finance professional"
                className="absolute -bottom-6 left-3 right-[5%] h-full w-auto max-w-none object-contain object-bottom select-none pointer-events-none"
                style={{ mixBlendMode: 'screen' }}
              />

              <div
                className="absolute right-0 top-[40%] w-[230px] rounded-2xl px-3.5 py-3.5 backdrop-blur-md"
                style={{
                  background: 'rgba(255,255,255,0.88)',
                  border: '1px solid rgba(255,255,255,0.95)',
                  boxShadow: '0 14px 32px rgba(15, 40, 70, 0.12)',
                }}
              >
                <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-slate-200/80">
                  <p className="text-[13px] font-bold" style={{ color: HERO_NAVY }}>
                    Finance Operations
                  </p>
                  <div
                    className="flex items-center justify-center w-7 h-7 rounded-md"
                    style={{ backgroundColor: 'rgba(47,175,74,0.12)' }}
                  >
                    <TrendingUp className="w-3.5 h-3.5" style={{ color: HERO_GREEN }} />
                  </div>
                </div>
                <ul>
                  {heroOps.map((op, i) => (
                    <li
                      key={op}
                      className={`flex items-center justify-between py-2 ${
                        i < heroOps.length - 1 ? 'border-b border-slate-100' : ''
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: HERO_GREEN }}
                        />
                        <span className="text-[12px] font-medium text-slate-700">{op}</span>
                      </div>
                      <CheckCircle2 className="w-3.5 h-3.5" style={{ color: HERO_GREEN }} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why India */}
      <section className="relative overflow-hidden py-16 lg:py-10 bg-white">
        {/* Soft circle wash — right corner */}
        <div
          className="absolute -right-16 sm:-right-24 lg:-right-32 top-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] lg:w-[560px] lg:h-[560px] rounded-full pointer-events-none"
          aria-hidden
          style={{
            background:
              'radial-gradient(circle at center, rgba(186, 220, 242, 0.75) 0%, rgba(210, 232, 248, 0.4) 42%, rgba(232, 242, 250, 0.15) 68%, transparent 78%)',
          }}
        />
        <div
          className="absolute -right-8 top-[18%] w-[180px] h-[180px] sm:w-[240px] sm:h-[240px] rounded-full pointer-events-none opacity-60"
          aria-hidden
          style={{
            background:
              'radial-gradient(circle at center, rgba(200, 228, 245, 0.55) 0%, transparent 70%)',
          }}
        />

        <div className="relative max-w-[90rem] mx-auto px-6 md:px-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
            {/* Left — angled image with green→cyan edge stroke */}
            <div className="lg:col-span-5 relative z-10">
              <div
                className="relative w-full max-w-[480px] mx-auto lg:mx-0 aspect-[3/4]"
                style={{
                  filter: 'drop-shadow(0 16px 36px rgba(15, 40, 70, 0.14))',
                }}
              >
                {/* Outer gradient shape = border */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(180deg, ${HERO_GREEN} 0%, #35c0e4 100%)`,
                    clipPath: 'polygon(0% 0%, 84% 0%, 100% 100%, 0% 100%)',
                  }}
                />
                {/* Inner photo — inset so only a thin stroke shows */}
                <div
                  className="absolute overflow-hidden bg-slate-100"
                  style={{
                    top: 5,
                    left: 5,
                    right: 5,
                    bottom: 5,
                    clipPath: 'polygon(0% 0%, 83.4% 0%, 98.8% 100%, 0% 100%)',
                  }}
                >
                  <img
                    src="/global/why-india-section.png"
                    alt="Finance professionals collaborating in a modern India office"
                    className="block w-full h-full object-cover object-[18%_center]"
                  />
                </div>
              </div>
            </div>

            {/* Right — copy + feature row */}
            <div className="lg:col-span-6 relative z-10">
              <p
                className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase mb-3"
                style={{ color: HERO_GREEN }}
              >
                Why Global Businesses Choose India
              </p>
              <h2
                className="text-[1.75rem] sm:text-[2.15rem] lg:text-[2.75rem] font-extrabold leading-[1.15] tracking-tight mb-4"
                style={{ color: HERO_NAVY }}
              >
                A Smarter, More Flexible Way to Run Finance.
              </h2>
              <p className="text-[15px] sm:text-base leading-relaxed mb-2 max-w-xl" style={{ color: '#445265' }}>
              Hiring, training and retaining a finance team in a high-cost market is slow and expensive, and a single resignation can stall your month-end. Outsourcing to a qualified team in India gives you the same discipline at a fraction of the in-house overhead, with people who work only on your books.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed mb-10 max-w-xl" style={{ color: '#445265' }}>
              FinMates Global is the international finance and accounting outsourcing arm of FinMates, the Mumbai-based finance firm trusted by Indian businesses for more than 16 years. We bring that same CA-led rigour to companies in the UAE and beyond.              </p>

              <ul className="flex flex-wrap lg:flex-nowrap items-stretch">
                {whyPoints.map((point, i) => {
                  const Icon = point.icon
                  return (
                    <li
                      key={point.line1}
                      className={`flex flex-col items-start gap-2.5 w-1/2 lg:w-auto lg:flex-1 py-1 ${
                        i > 0 ? 'lg:border-l lg:border-[#d0d7e0] lg:pl-5' : ''
                      } ${i % 2 === 1 ? 'border-l border-[#d0d7e0] pl-4' : 'pr-3'} ${
                        i >= 2 ? 'mt-5 lg:mt-0' : ''
                      }`}
                    >
                      <Icon
                        className="w-10 h-10 flex-shrink-0"
                        style={{ color: HERO_GREEN }}
                        strokeWidth={1.85}
                      />
                      <p
                        className="text-[13px] sm:text-sm font-bold leading-snug"
                        style={{ color: HERO_NAVY }}
                      >
                        {point.line1}
                        <br />
                        {point.line2}
                        {point.line3 ? (
                          <>
                            <br />
                            {point.line3}
                          </>
                        ) : null}
                      </p>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="relative overflow-hidden py-10 lg:py-12"
        style={{
          background:
            'radial-gradient(ellipse 85% 70% at 30% 20%, #ffffff 0%, #f3f8fc 52%, #eaf2f8 100%)',
        }}
      >
        <div
          className="pointer-events-none absolute -right-20 top-10 w-[280px] h-[280px] rounded-full opacity-40 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(47,175,74,0.18) 0%, transparent 70%)',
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
              International finance outsourcing services
            </h2>
            <p className="text-sm leading-relaxed max-w-2xl" style={{ color: '#556274' }}>
              From day-to-day books to{' '}
              <a
                href="/services/cfo-services"
                className="font-semibold underline underline-offset-2"
                style={{ color: HERO_GREEN }}
              >
                Virtual CFO
              </a>{' '}
              leadership — plus{' '}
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
              through the wider FinMates team.
            </p>
          </div>

          <GlobalServicesSection services={services} />

        
        </div>
      </section>

      {/* Dedicated team — compact dark band with portrait cards */}
      <section
        className="relative overflow-hidden py-10 lg:py-12"
        style={{
          background: 'linear-gradient(135deg, #001a33 0%, #002244 48%, #0a3558 100%)',
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          aria-hidden
          style={{
            backgroundImage:
              'radial-gradient(ellipse 50% 60% at 78% 45%, rgba(47,175,74,0.18), transparent 70%)',
          }}
        />

        <div className="relative max-w-[90rem] mx-auto px-6 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-4">
            <div className="lg:w-[34%] lg:max-w-[360px] lg:shrink-0">
              <p
                className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase mb-2"
                style={{ color: HERO_GREEN }}
              >
                Your Dedicated Team
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold text-white leading-[1.12] tracking-tight mb-3">
                People. Process.
                <br />
                CFO-Level Oversight.
              </h2>
              <p className="text-white/75 text-sm leading-relaxed max-w-sm">
                A named team that works on your books every day, with quality review by a Chartered
                Accountant.
              </p>
            </div>

            <div className="lg:flex-1 min-w-0">
              <TeamRolesCarousel roles={roles} />

              {/* Desktop — unchanged */}
              <div className="hidden lg:flex justify-end items-stretch gap-5 sm:gap-6 lg:gap-7 pl-4 sm:pl-6 lg:pl-10">
                {roles.map((role) => {
                  return (
                    <div
                      key={role.title}
                      className="relative flex-1 min-w-[118px] max-w-[180px]"
                    >
                      <div
                        className="relative bg-white overflow-hidden h-full flex flex-col"
                        style={{
                          transform: 'skewX(-9deg)',
                          boxShadow: '0 10px 22px rgba(0,0,0,0.25)',
                          borderLeft: `10px solid ${HERO_GREEN}`,
                          borderBottom: `8px solid ${HERO_GREEN}`,
                        }}
                      >
                        <div className="relative h-[148px] sm:h-[168px] lg:h-[180px] overflow-hidden shrink-0">
                          <img
                            src={role.image}
                            alt={role.title}
                            className="absolute inset-0 w-full h-full object-cover object-top"
                            style={{ transform: 'skewX(9deg) scale(1.14)', transformOrigin: 'center' }}
                          />
                          <div
                            className="absolute inset-x-0 bottom-0 h-4"
                            style={{
                              background:
                                'linear-gradient(to top, rgba(255,255,255,0.95), transparent)',
                              transform: 'skewX(9deg) scaleX(1.15)',
                            }}
                            aria-hidden
                          />
                        </div>
                        <div
                          className="px-2.5 pt-2 pb-2.5 flex flex-col items-center justify-start text-center bg-white min-h-[58px]"
                          style={{ transform: 'skewX(9deg)' }}
                        >
                          <h3
                            className="text-[10px] sm:text-[14px] font-bold leading-snug"
                            style={{ color: HERO_NAVY }}
                          >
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
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section className="py-12 lg:py-14 bg-white">
        <div className="max-w-[90rem] mx-auto px-6 md:px-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-0 items-start">
            <div className="lg:col-span-4 lg:pr-10">
              <p
                className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase mb-2"
                style={{ color: HERO_GREEN }}
              >
                Engagement Models
              </p>
              <h2
                className="text-2xl sm:text-3xl font-extrabold leading-[1.15] tracking-tight mb-3"
                style={{ color: HERO_NAVY }}
              >
                A model that fits
                <br />
                your business.
              </h2>
              <p className="text-sm leading-relaxed mb-5" style={{ color: '#556274' }}>
                Flexible engagement options, from a dedicated team to project-based support.
              </p>
              <a
                href="#enquiry"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-semibold bg-white hover:bg-slate-50 transition-colors"
                style={{ color: HERO_GREEN, border: `1.5px solid ${HERO_GREEN}` }}
              >
                Compare Models
                <ArrowRight size={15} />
              </a>
            </div>

            <div className="lg:col-span-8 lg:border-l lg:border-slate-200 lg:pl-10">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
                {models.map((model, i) => {
                  const Icon = model.icon
                  return (
                    <div
                      key={model.name}
                      className={`flex flex-col items-start lg:px-4 ${
                        i > 0 ? 'lg:border-l lg:border-slate-200' : ''
                      }`}
                    >
                      <Icon
                        className="w-5 h-5 mb-2.5"
                        style={{ color: HERO_GREEN }}
                        strokeWidth={1.75}
                      />
                      <h3
                        className="text-sm font-bold mb-1.5 capitalize"
                        style={{ color: HERO_NAVY }}
                      >
                        {model.name}
                      </h3>
                      <p className="text-[12px] leading-relaxed" style={{ color: '#556274' }}>
                        <span className="font-medium" style={{ color: HERO_NAVY }}>
                          Best for:
                        </span>{' '}
                        {model.bestFor}. {model.how}.
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-10 lg:py-10 bg-white">
        <div className="max-w-[90rem] mx-auto px-6 md:px-10">
          <div className="text-center mb-12 lg:mb-16">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="hidden sm:block w-10 h-px" style={{ backgroundColor: HERO_GREEN }} />
              <p
                className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase"
                style={{ color: HERO_GREEN }}
              >
                How We Get You Started
              </p>
              <span className="hidden sm:block w-10 h-px" style={{ backgroundColor: HERO_GREEN }} />
            </div>
            <h2
              className="text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold tracking-tight"
              style={{ color: HERO_NAVY }}
            >
              From First Call to a Running Finance Team
            </h2>
          </div>

          <ProcessSteps steps={steps} />
        </div>
      </section>

      {/* Industries */}
      <section className="relative overflow-hidden py-12 lg:py-14 bg-white">
        <div className="relative max-w-[90rem] mx-auto px-6 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-6">
            {/* Left — text */}
            <div className="lg:w-[32%] lg:max-w-[340px] lg:shrink-0">
              <p
                className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase mb-2"
                style={{ color: HERO_GREEN }}
              >
                Industries We Support
              </p>
              <h2
                className="text-2xl sm:text-[1.85rem] lg:text-[2rem] font-extrabold tracking-tight mb-3 leading-[1.15]"
                style={{ color: HERO_NAVY }}
              >
                Finance Expertise Across Industries
              </h2>
              <p className="text-sm leading-relaxed mb-5" style={{ color: '#556274' }}>
                Each engagement is shaped around the finance headaches that actually show up in your
                sector.
              </p>
              <a
                href="#all-industries"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-semibold bg-white hover:bg-slate-50 transition-colors"
                style={{ color: HERO_GREEN, border: `1.5px solid ${HERO_GREEN}` }}
              >
                View All Industries
                <ArrowRight size={14} />
              </a>
            </div>

            {/* Right — image cards same row */}
            <div className="lg:flex-1 min-w-0">
              <div className="flex items-stretch gap-2 sm:gap-2.5">
                {featuredIndustries.map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.name} className="relative flex-1 min-w-0">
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
                })}
              </div>
            </div>
          </div>

          <div id="all-industries" className="sr-only">
            {industries.map((item) => (
              <span key={item.name}>
                {item.name}: {item.line}{' '}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Markets — separate section */}
      <section className="relative overflow-hidden py-12 lg:py-14 bg-white">
        <div className="relative max-w-[90rem] mx-auto px-6 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-6">
            {/* Left — text */}
            <div className="lg:w-[30%] lg:max-w-[320px] lg:shrink-0">
              <p
                className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase mb-2"
                style={{ color: HERO_GREEN }}
              >
                Markets We Serve
              </p>
              <h2
                className="text-2xl sm:text-[1.85rem] lg:text-[2rem] font-extrabold tracking-tight mb-3 leading-[1.15]"
                style={{ color: HERO_NAVY }}
              >
                A Global Delivery Model.
              </h2>
              <p className="text-sm leading-relaxed mb-5" style={{ color: '#556274' }}>
                United Arab Emirates is live — accounting, VAT and corporate tax support for mainland
                and free-zone companies. More markets are on the way.
              </p>
              <a
                href="/global/uae"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-semibold bg-white hover:bg-slate-50 transition-colors"
                style={{ color: HERO_GREEN, border: `1.5px solid ${HERO_GREEN}` }}
              >
                Explore UAE
                <ArrowRight size={14} />
              </a>
            </div>

            {/* Right — country image cards */}
            <div className="lg:flex-1 min-w-0">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
                {markets.map((market) => {
                  const Icon = market.icon
                  const isLive = market.status === 'Live'
                  const card = (
                    <div
                      className="group relative overflow-hidden rounded-xl h-[160px] sm:h-[180px] shadow-md"
                      style={{
                        boxShadow: isLive
                          ? '0 10px 28px rgba(47,175,74,0.22)'
                          : '0 10px 24px rgba(15,40,70,0.12)',
                      }}
                    >
                      <img
                        src={market.image}
                        alt={market.name}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background: isLive
                            ? 'linear-gradient(to top, rgba(0,26,51,0.92) 0%, rgba(0,26,51,0.45) 45%, rgba(47,175,74,0.15) 100%)'
                            : 'linear-gradient(to top, rgba(0,26,51,0.9) 0%, rgba(0,26,51,0.4) 50%, transparent 100%)',
                        }}
                      />

                      <div className="absolute top-2.5 right-2.5 z-10">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide backdrop-blur-sm ${
                            isLive ? 'text-[#0b3d1f]' : 'text-white'
                          }`}
                          style={{
                            backgroundColor: isLive ? HERO_GREEN : 'rgba(0,0,0,0.45)',
                            boxShadow: isLive ? '0 0 14px rgba(47,175,74,0.4)' : undefined,
                          }}
                        >
                          {isLive && (
                            <span className="relative flex h-1.5 w-1.5">
                              <span
                                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                                style={{ backgroundColor: '#0b3d1f' }}
                              />
                              <span
                                className="relative inline-flex rounded-full h-1.5 w-1.5"
                                style={{ backgroundColor: '#0b3d1f' }}
                              />
                            </span>
                          )}
                          {market.status}
                        </span>
                      </div>

                      <div className="absolute inset-x-0 bottom-0 p-3 text-white z-10">
                        <Icon className="w-4 h-4 mb-1.5 text-white/90" strokeWidth={1.75} />
                        <h3 className="text-sm font-bold leading-snug">{market.name}</h3>
                        {isLive && (
                          <p className="mt-1 text-[11px] text-white/75 group-hover:text-white transition-colors">
                            Explore services →
                          </p>
                        )}
                      </div>
                    </div>
                  )

                  return isLive && 'href' in market && market.href ? (
                    <a key={market.name} href={market.href} className="block">
                      {card}
                    </a>
                  ) : (
                    <div key={market.name}>{card}</div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Confidentiality — navy-only gradient + connectivity map */}
      <section
        className="relative overflow-hidden py-14 lg:py-16"
        style={{
          backgroundImage: `
            linear-gradient(135deg, rgba(0,26,51,0.9) 0%, rgba(0,34,68,0.72) 45%, rgba(0,45,85,0.5) 100%),
            url('/global/global-connectivity.png')
          `,
          backgroundSize: 'cover, cover',
          backgroundPosition: 'center, center',
          backgroundRepeat: 'no-repeat, no-repeat',
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(0,34,68,0.65) 0%, rgba(0,34,68,0.65) 50%, rgba(0,34,68,0.65) 78%)',
          }}
          aria-hidden
        />

        <div className="relative z-10 max-w-[90rem] mx-auto px-6 md:px-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px" style={{ backgroundColor: HERO_GREEN }} />
              <p
                className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase"
                style={{ color: HERO_GREEN }}
              >
                Confidentiality &amp; Control
              </p>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold text-white tracking-tight mb-3 leading-[1.15]">
              Your financial data deserves disciplined care.
            </h2>
            <p className="text-white/75 text-sm sm:text-base leading-relaxed mb-10 max-w-lg">
              Your financial data is among your most sensitive assets. We handle it that way.
            </p>

            <ul className="grid grid-cols-2 lg:grid-cols-4 gap-y-6">
              {confidentiality.map((item, i) => {
                const Icon = item.icon
                return (
                  <li
                    key={item.label}
                    className={`flex flex-col items-start gap-2.5 pr-3 ${
                      i > 0 ? 'lg:border-l lg:border-white/20 lg:pl-5' : ''
                    } ${i % 2 === 1 ? 'border-l border-white/15 pl-4' : ''} ${
                      i >= 2 ? 'mt-1 lg:mt-0' : ''
                    }`}
                    title={item.detail}
                  >
                    <Icon
                      className="w-6 h-6 text-white"
                      strokeWidth={1.5}
                      style={{ filter: 'drop-shadow(0 0 6px rgba(47,175,74,0.45))' }}
                    />
                    <p className="text-[13px] sm:text-sm font-semibold text-white leading-snug">
                      {item.label}
                    </p>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Why FinMates Global */}
      <section
        className="relative overflow-hidden py-16 lg:py-[4.5rem]"
        style={{
          background:
            'radial-gradient(ellipse 90% 70% at 38% 42%, #ffffff 0%, #f3f8fc 55%, #e8f1f8 100%)',
        }}
      >
        {/* Building graphic — right side only */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden md:block w-[42%] lg:w-[38%] xl:w-[34%]"
          aria-hidden
        >
          <img
            src="/global/why-global-building.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-[80%_center] select-none"
            style={{
              maskImage: 'linear-gradient(90deg, transparent 0%, black 34%)',
              WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 34%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-[90rem] mx-auto px-6 md:px-10">
          <div className="max-w-2xl text-left">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px shrink-0" style={{ backgroundColor: HERO_GREEN }} />
              <p
                className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase"
                style={{ color: HERO_GREEN }}
              >
                Why Finmates Global
              </p>
            </div>
            <h2
              className="text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold tracking-tight leading-[1.2]"
              style={{ color: '#002244' }}
            >
              Finance expertise that goes beyond the numbers.
            </h2>
          </div>

          <div className="mt-12 lg:mt-14 grid sm:grid-cols-2 lg:grid-cols-4 max-w-4xl lg:max-w-[68%] mr-auto text-left">
            {whyUs.map((item, i) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className={`text-left pr-0 sm:pr-5 lg:pr-6 mb-8 last:mb-0 sm:mb-10 lg:mb-0 ${
                    i > 0 ? 'lg:pl-6 lg:border-l lg:border-[#d7dee8]' : ''
                  }`}
                >
                  <Icon
                    className="w-7 h-7 mb-4"
                    style={{ color: HERO_GREEN }}
                    strokeWidth={1.7}
                  />
                  <h3
                    className="text-[15px] sm:text-base font-bold mb-2.5 leading-snug"
                    style={{ color: '#002244' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#4a5568' }}>
                    {item.body}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <GlobalFaq faqs={globalFaqs} heading="Frequently asked questions" />

      {/* Enquiry */}
      <section
        id="enquiry"
        className="relative overflow-hidden py-16 lg:py-20"
        style={{
          background: `linear-gradient(135deg, ${HERO_NAVY} 0%, #0a2744 42%, #0c3052 100%)`,
        }}
      >
        {/* Green wave behind the form */}
        <div
          className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-[55%] h-[120%] opacity-90"
          style={{
            background:
              'radial-gradient(ellipse at 70% 45%, rgba(47,175,74,0.55) 0%, rgba(47,175,74,0.22) 38%, transparent 68%)',
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute right-0 bottom-0 w-[48%] h-[55%]"
          style={{
            background:
              'linear-gradient(160deg, transparent 20%, rgba(47,175,74,0.35) 55%, rgba(58,200,90,0.55) 100%)',
            clipPath: 'polygon(18% 100%, 100% 35%, 100% 100%)',
          }}
          aria-hidden
        />

        <div className="relative z-10 max-w-[90rem] mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="flex flex-col">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.5rem] font-extrabold text-white tracking-tight leading-[1.15] mb-4 max-w-lg">
              Ready to build your finance team in India?
            </h2>
            <p className="text-white/75 text-sm sm:text-base leading-relaxed mb-7 max-w-md">
              Tell us about your business and we will respond within one business day.
            </p>
            <a
              href="/contact-us"
              className="inline-flex w-fit items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{
                background: `linear-gradient(90deg, ${HERO_GREEN} 0%, #3bc45a 60%, #35b8d8 100%)`,
              }}
            >
              <Calendar className="w-4 h-4" strokeWidth={2.2} />
              Book a 30-minute call
              <ArrowRight className="w-4 h-4" />
            </a>

            <img
              src="/global/cta-vector.png"
              alt=""
              className="mt-10 w-full max-w-xl lg:max-w-xl object-contain select-none drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
              aria-hidden
            />
          </div>

          <div className="relative">
            <GlobalEnquiryForm
              market="global"
              heading="Submit your enquiry"
              showSecondaryCta={false}
            />
          </div>
        </div>

        <p className="relative z-10 max-w-[90rem] mx-auto px-6 md:px-10 mt-10 text-xs text-white/40 leading-relaxed">
          FinMates Global provides accounting, advisory and compliance-support services. Local statutory
          filings and audits are performed or signed off by appropriately licensed professionals where
          required by law.
        </p>
      </section>
    </>
  )
}
