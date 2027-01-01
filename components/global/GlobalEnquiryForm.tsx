'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import PhoneInput from 'react-phone-input-2'
import { FM_BLUE, FM_INDIGO } from '@/components/global/theme'

type Market = 'global' | 'uae'

const INDUSTRIES = [
  'Trading & distribution',
  'Real estate & construction',
  'E-commerce & retail',
  'Professional services',
  'Hospitality & F&B',
  'Logistics & freight',
  'Healthcare',
  'Technology & SaaS',
  'Manufacturing',
  'Other',
]

const SERVICES_GLOBAL = [
  'Bookkeeping & Accounting',
  'Accounts Payable / Receivable',
  'Month-End Close & MIS',
  'Payroll Support',
  'FP&A & Cash-Flow Forecasting',
  'Tax & Compliance Support',
  'Virtual CFO',
  'Audit Support',
]

const SERVICES_UAE = [
  'Bookkeeping & Accounting',
  'VAT Support',
  'Corporate Tax-Ready Accounting',
  'E-Invoicing Readiness',
  'AP / AR',
  'Payroll Support',
  'Monthly MIS',
  'Virtual CFO',
  'Audit-Ready Statements',
]

const COUNTRIES = [
  'United States',
  'United Kingdom',
  'United Arab Emirates',
  'Singapore',
  'Australia',
  'Saudi Arabia',
  'Canada',
  'Germany',
  'Other',
]

const TRANSACTION_RANGES = ['Under 100', '100–200', '200–500', '500–1,000', '1,000+', 'Not sure']

const GREEN = FM_BLUE
const HEADING = FM_INDIGO

export default function GlobalEnquiryForm({
  market,
  heading,
  subheading,
  showSecondaryCta = true,
  defaultCountry,
  phoneCountry,
  submitLabel,
}: {
  market: Market
  heading: string
  subheading?: string
  showSecondaryCta?: boolean
  defaultCountry?: string
  phoneCountry?: string
  submitLabel?: string
}) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    country: defaultCountry ?? (market === 'uae' ? 'United Arab Emirates' : ''),
    industry: '',
    service: '',
    transactions: '',
    entityType: '',
    message: '',
    consent: false,
  })
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  const services = market === 'uae' ? SERVICES_UAE : SERVICES_GLOBAL

  const update = (key: string, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!form.name || !form.email || !form.phone || !form.company || !form.consent) {
      setError('Please fill required fields and accept the privacy consent.')
      return
    }
    setSubmitting(true)
    try {
      const res = await fetch('/api/global-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          market,
          pageUrl: typeof window !== 'undefined' ? window.location.href : '',
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) throw new Error(data.message || 'Submission failed')
      setDone(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl bg-white border border-slate-100 p-8 text-center shadow-lg">
        <CheckCircle2 className="w-12 h-12 mx-auto mb-4" style={{ color: GREEN }} />
        <h3 className="text-xl font-bold mb-2" style={{ color: HEADING }}>
          Thank you — we received your enquiry
        </h3>
        <p className="text-slate-600 text-sm leading-relaxed">
          Our team will respond within one business day.
        </p>
      </div>
    )
  }

  const field =
    'w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#1496D1] focus:ring-2 focus:ring-[#1496D1]/15'

  const label = 'block text-[12px] font-semibold mb-1.5'
  const labelStyle = { color: HEADING }

  return (
    <div className="rounded-2xl bg-white border border-slate-100 p-6 sm:p-8 shadow-[0_18px_50px_rgba(0,20,50,0.18)]">
      <h3 className="text-xl sm:text-2xl font-bold mb-5" style={{ color: HEADING }}>
        {heading}
      </h3>
      {subheading ? (
        <p className="text-slate-600 text-sm mb-5 leading-relaxed -mt-2">{subheading}</p>
      ) : null}

      <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-x-4 gap-y-3.5">
        <div>
          <label className={label} style={labelStyle}>
            Full name<span className="text-rose-500">*</span>
          </label>
          <input
            className={field}
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="Enter your full name"
            required
          />
        </div>
        <div>
          <label className={label} style={labelStyle}>
            Work email<span className="text-rose-500">*</span>
          </label>
          <input
            type="email"
            className={field}
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="Enter your work email"
            required
          />
        </div>
        <div>
          <label className={label} style={labelStyle}>
            Phone / WhatsApp<span className="text-rose-500">*</span>
          </label>
          <PhoneInput
            country={phoneCountry ?? (market === 'uae' ? 'ae' : 'in')}
            value={form.phone}
            onChange={(value) => update('phone', value)}
            inputProps={{
              name: 'phone',
              required: true,
              autoComplete: 'tel',
            }}
            placeholder="Enter phone / WhatsApp"
            enableSearch
            containerClass="!w-full"
            inputClass="!w-full !h-[42px] !rounded-lg !border !border-slate-200 !bg-white !pl-12 !pr-3.5 !text-sm !text-slate-800 placeholder:!text-slate-400 !outline-none focus:!border-[#1496D1] focus:!ring-2 focus:!ring-[#1496D1]/15"
            buttonClass="!bg-white !border !border-slate-200 !rounded-l-lg hover:!bg-slate-50"
            dropdownClass="!border !border-slate-200 !rounded-xl !shadow-lg overflow-hidden"
            buttonStyle={{ border: '1px solid rgb(226, 232, 240)' }}
            inputStyle={{ border: '1px solid rgb(226, 232, 240)' }}
          />
        </div>
        <div>
          <label className={label} style={labelStyle}>
            Company name<span className="text-rose-500">*</span>
          </label>
          <input
            className={field}
            value={form.company}
            onChange={(e) => update('company', e.target.value)}
            placeholder="Enter company name"
            required
          />
        </div>
        {/* {market === 'uae' ? (
          <div>
            <label className={label} style={labelStyle}>
              Entity type
            </label>
            <select
              className={field}
              value={form.entityType}
              onChange={(e) => update('entityType', e.target.value)}
            >
              <option value="">Select entity type</option>
              <option value="Mainland">Mainland</option>
              <option value="Free zone">Free zone</option>
              <option value="Not sure">Not sure</option>
            </select>
          </div>
        ) : (
          <div>
            <label className={label} style={labelStyle}>
              Country<span className="text-rose-500">*</span>
            </label>
            <select
              className={field}
              value={form.country}
              onChange={(e) => update('country', e.target.value)}
              required
            >
              <option value="">Select country</option>
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        )} */}
        {/* <div>
          <label className={label} style={labelStyle}>
            Industry<span className="text-rose-500">*</span>
          </label>
          <select
            className={field}
            value={form.industry}
            onChange={(e) => update('industry', e.target.value)}
            required
          >
            <option value="">Select industry</option>
            {INDUSTRIES.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </div> */}
        <div>
          <label className={label} style={labelStyle}>
            Service needed<span className="text-rose-500">*</span>
          </label>
          <select
            className={field}
            value={form.service}
            onChange={(e) => update('service', e.target.value)}
            required
          >
            <option value="">Select service</option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={label} style={labelStyle}>
            Approximate monthly transactions
          </label>
          <select
            className={field}
            value={form.transactions}
            onChange={(e) => update('transactions', e.target.value)}
          >
            <option value="">Select range</option>
            {TRANSACTION_RANGES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={label} style={labelStyle}>
            Message
          </label>
          <textarea
            className={`${field} min-h-[96px] resize-y`}
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
            placeholder="Tell us about your requirements"
          />
        </div>
        <div className="sm:col-span-2 flex items-start gap-2.5">
          <input
            id="consent"
            type="checkbox"
            checked={form.consent}
            onChange={(e) => update('consent', e.target.checked)}
            className="mt-0.5 accent-[#1496D1]"
          />
          <label htmlFor="consent" className="text-xs text-slate-500 leading-relaxed">
            I agree to the{' '}
            <a href="/privacy" className="text-[#1496D1] font-medium hover:underline">
              Privacy Policy
            </a>{' '}
            and consent to be contacted by FinMates Global regarding my enquiry.
          </label>
        </div>

        {error && <p className="sm:col-span-2 text-sm text-rose-600">{error}</p>}

        <div className="sm:col-span-2 pt-1 space-y-3">
          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
            style={{
              background: `linear-gradient(90deg, ${GREEN} 0%, ${HEADING} 55%, #35b8d8 100%)`,
            }}
          >
            {submitting ? 'Sending…' : submitLabel ?? (market === 'uae' ? 'Request a Proposal' : 'Submit enquiry')}
            <ArrowRight size={15} />
          </button>
          {showSecondaryCta ? (
            <a
              href="#enquiry"
              className="inline-flex w-full items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border border-slate-200 text-slate-700 hover:border-[#1496D1] hover:text-[#1496D1] transition-colors"
            >
              Request a 30-minute Call
            </a>
          ) : null}
        </div>
      </form>
    </div>
  )
}
