import type { Metadata } from 'next'
import GlobalHeader from '@/components/global/GlobalHeader'
import GlobalFooter from '@/components/global/GlobalFooter'
import { pageCanonical } from '@/lib/seo'
import { FM_BLUE, FM_GREY, FM_INDIGO, FM_NAVY, FM_NAVY_MID } from '@/components/global/theme'

export const metadata: Metadata = {
  title: 'Privacy Policy | FinMates',
  description:
    'How FinMate Business Solutions Pvt. Ltd. collects, uses and protects information across FinMates India, FinMates Global and country pages.',
  ...pageCanonical('/privacy'),
}

const sections = [
  { id: 'section-1', label: 'When you contact us' },
  { id: 'section-2', label: 'When you apply for a job' },
  { id: 'section-3', label: 'When you browse the website' },
  { id: 'section-4', label: 'When we handle records for a client' },
  { id: 'section-5', label: 'Reasons for using information' },
  { id: 'section-6', label: 'Who may receive your information' },
  { id: 'section-7', label: 'International access' },
  { id: 'section-8', label: 'How long we keep records' },
  { id: 'section-9', label: 'What you can request' },
  { id: 'section-10', label: 'How to reach us' },
  { id: 'section-11', label: 'What happens next' },
  { id: 'section-12', label: 'Security and policy changes' },
]

function MailLink() {
  return (
    <a href="mailto:info@finmates.in" className="font-semibold underline underline-offset-2" style={{ color: FM_BLUE }}>
      info@finmates.in
    </a>
  )
}

export default function PrivacyPage() {
  return (
    <div id="top" className="min-h-screen bg-white">
      <GlobalHeader />
      <main className="pt-36 lg:pt-32">
        <section
          className="relative overflow-hidden py-14 lg:py-16"
          style={{ background: `linear-gradient(135deg, ${FM_NAVY} 0%, ${FM_NAVY_MID} 55%, #1d4f78 100%)` }}
        >
          <div
            className="pointer-events-none absolute -right-16 top-0 h-64 w-64 rounded-full opacity-40 blur-3xl"
            style={{ background: 'rgba(20,150,209,0.45)' }}
            aria-hidden
          />
          <div className="relative mx-auto max-w-5xl px-6 md:px-10">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em]" style={{ color: '#7dd3fc' }}>
              FinMates India &amp; FinMates Global
            </p>
            <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/75 sm:text-base">
              FinMate Business Solutions Pvt. Ltd. operates finmates.in. FinMates Global is our
              international finance and accounting outsourcing division. This policy covers our India,
              Global and country pages, enquiries and job applications.
            </p>
            <p className="mt-5 text-sm text-white/55">Last updated: 29 December 2026</p>
          </div>
        </section>

        <section className="py-8" style={{ backgroundColor: FM_GREY }}>
          <nav aria-label="On this page" className="mx-auto flex max-w-5xl flex-wrap gap-2 px-6 md:px-10">
            {sections.map((section, index) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#3B3D99] shadow-sm transition-colors hover:bg-[#3B3D99] hover:text-white"
                style={{ border: '1px solid rgba(59,61,153,0.12)' }}
              >
                {index + 1}. {section.label}
              </a>
            ))}
          </nav>
        </section>

        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-5xl space-y-5 px-6 md:px-10">
            <article id="section-1" className="scroll-mt-36 rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_10px_30px_rgba(16,36,62,0.06)] sm:p-8">
              <h2 className="mb-3 text-xl font-extrabold" style={{ color: FM_INDIGO }}>1. When you contact us</h2>
              <p className="text-[15px] leading-relaxed" style={{ color: FM_NAVY }}>
                We use your name, email, phone or WhatsApp number, company, service choice and message to
                answer your enquiry, arrange a call or prepare a proposal. If you share a monthly
                transaction estimate, we use it to suggest a team and scope of work. A range is enough.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed" style={{ color: FM_NAVY }}>
                Fields marked with an asterisk are required for that form. Without them the form may not
                submit. You can instead email <MailLink />. Please leave bank details, passwords, identity
                documents and payroll records out of your message.
              </p>
            </article>

            <article id="section-2" className="scroll-mt-36 rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_10px_30px_rgba(16,36,62,0.06)] sm:p-8">
              <h2 className="mb-3 text-xl font-extrabold" style={{ color: FM_INDIGO }}>2. When you apply for a job</h2>
              <p className="text-[15px] leading-relaxed" style={{ color: FM_NAVY }}>
                We use your contact details, CV, qualifications and work history to assess your
                application, arrange interviews and communicate a decision. Please remove identity numbers
                and bank details from your CV. Ask referees for permission before sharing their details.
              </p>
            </article>

            <article id="section-3" className="scroll-mt-36 rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_10px_30px_rgba(16,36,62,0.06)] sm:p-8">
              <h2 className="mb-3 text-xl font-extrabold" style={{ color: FM_INDIGO }}>3. When you browse the website</h2>
              <p className="text-[15px] leading-relaxed" style={{ color: FM_NAVY }}>
                Our hosting provider may record your IP address, browser, device, page requests and visit
                times. These records help us deliver pages, find errors and investigate misuse. Cookies
                are small files a website can store on your device. Essential cookies support features
                such as keeping a session open.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed" style={{ color: FM_NAVY }}>
                Where we offer optional analytics, you can change your choices through the cookie
                settings provided on the site. You can also clear or block cookies in your browser.
                Blocking essential cookies may affect how forms work.
              </p>
            </article>

            <article id="section-4" className="scroll-mt-36 rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_10px_30px_rgba(16,36,62,0.06)] sm:p-8">
              <h2 className="mb-3 text-xl font-extrabold" style={{ color: FM_INDIGO }}>4. When we handle records for a client</h2>
              <p className="text-[15px] leading-relaxed" style={{ color: FM_NAVY }}>
                A client may give us employee, supplier or customer records for bookkeeping, payroll
                support or reporting. When we act on the client’s instructions, the client decides why we
                process those records. Our agreement sets the scope of our work. For questions about
                those records, contact the client first or ask us to help route your request.
              </p>
            </article>

            <div className="rounded-2xl px-6 py-6 sm:px-8" style={{ backgroundColor: 'rgba(20,150,209,0.08)' }}>
              <h2 className="text-2xl font-extrabold" style={{ color: FM_INDIGO }}>How we use and share information</h2>
              <p className="mt-2 text-[15px] leading-relaxed" style={{ color: FM_NAVY }}>
                We use information for the purpose for which it was provided. We do not sell personal
                information. A request for a proposal does not sign you up for marketing.
              </p>
            </div>

            <article id="section-5" className="scroll-mt-36 rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_10px_30px_rgba(16,36,62,0.06)] sm:p-8">
              <h2 className="mb-3 text-xl font-extrabold" style={{ color: FM_INDIGO }}>5. Reasons for using information</h2>
              <p className="text-[15px] leading-relaxed" style={{ color: FM_NAVY }}>
                Where a legal basis is required, the reason depends on the activity. We may take steps
                you request before a contract, perform a contract with you or meet a legal duty. Where
                permitted, we rely on our legitimate interests in responding to business contacts,
                reviewing applications and keeping our systems safe, after considering the impact on you.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed" style={{ color: FM_NAVY }}>
                Where we ask for consent, the request explains the purpose. You can decline optional
                updates or withdraw permission later by emailing <MailLink />. This does not affect
                earlier lawful use or messages needed to deliver a service you requested.
              </p>
            </article>

            <article id="section-6" className="scroll-mt-36 rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_10px_30px_rgba(16,36,62,0.06)] sm:p-8">
              <h2 className="mb-3 text-xl font-extrabold" style={{ color: FM_INDIGO }}>6. Who may receive your information</h2>
              <p className="text-[15px] leading-relaxed" style={{ color: FM_NAVY }}>
                Relevant staff and service providers may handle information for hosting, email,
                scheduling, recruitment, IT support or client work. We may share relevant records with
                professional advisers or authorities when necessary to meet legal duties or protect legal
                rights.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed" style={{ color: FM_NAVY }}>
                If you choose WhatsApp, LinkedIn or another external service, its own privacy terms apply
                to information it collects. Avoid discussing confidential client records on public or
                social channels.
              </p>
            </article>

            <article id="section-7" className="scroll-mt-36 rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_10px_30px_rgba(16,36,62,0.06)] sm:p-8">
              <h2 className="mb-3 text-xl font-extrabold" style={{ color: FM_INDIGO }}>7. International access</h2>
              <p className="text-[15px] leading-relaxed" style={{ color: FM_NAVY }}>
                Our team in India may review information you send from another country. Providers may
                also store or access it in other countries. For client work, the agreed systems,
                locations and contract terms determine where people can access records. Contact us to ask
                which locations and transfer safeguards apply to your information or to request a copy of
                relevant safeguards.
              </p>
            </article>

            <article id="section-8" className="scroll-mt-36 rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_10px_30px_rgba(16,36,62,0.06)] sm:p-8">
              <h2 className="mb-3 text-xl font-extrabold" style={{ color: FM_INDIGO }}>8. How long we keep records</h2>
              <p className="text-[15px] leading-relaxed" style={{ color: FM_NAVY }}>
                We keep enquiries through the response and related follow-up, applications through the
                hiring process and technical records for operational and security needs. We ask
                separately before keeping a CV for future roles. Client retention follows the engagement
                terms and applicable law.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed" style={{ color: FM_NAVY }}>
                Legal duties, audits or disputes may require us to keep specific records longer. When the
                purpose and any required retention period end, we delete the information or remove
                identifying details.
              </p>
            </article>

            <div className="rounded-2xl px-6 py-6 sm:px-8" style={{ backgroundColor: FM_NAVY }}>
              <h2 className="text-2xl font-extrabold text-white">Your choices and privacy requests</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-white/75">
                You can use the contact details below to raise a concern, ask about your information or
                change a communication preference. You do not need to send identity documents with your
                first message.
              </p>
            </div>

            <article id="section-9" className="scroll-mt-36 rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_10px_30px_rgba(16,36,62,0.06)] sm:p-8">
              <h2 className="mb-3 text-xl font-extrabold" style={{ color: FM_INDIGO }}>9. What you can request</h2>
              <p className="text-[15px] leading-relaxed" style={{ color: FM_NAVY }}>
                Depending on the law that applies, you may request access, a copy, correction,
                completion, updating or deletion of your information. You may also be able to object,
                restrict use, request a portable copy or nominate someone to exercise rights on your
                behalf in certain circumstances.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed" style={{ color: FM_NAVY }}>
                To stop optional updates, use the unsubscribe option where provided or email us. To
                withdraw consent, tell us which activity you want to stop. We may still need to keep
                records required by law.
              </p>
            </article>

            <article id="section-10" className="scroll-mt-36 rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_10px_30px_rgba(16,36,62,0.06)] sm:p-8">
              <h2 className="mb-3 text-xl font-extrabold" style={{ color: FM_INDIGO }}>10. How to reach us</h2>
              <p className="text-[15px] leading-relaxed" style={{ color: FM_NAVY }}>
                Email <MailLink /> with the subject “Privacy request” or “Privacy complaint”. Include the
                email you used, the approximate date and the service or job involved. For example,
                “Please delete the CV I submitted in October for the accountant role.”
              </p>
              <div className="mt-5 rounded-xl px-4 py-4" style={{ backgroundColor: FM_GREY }}>
                <p className="font-bold" style={{ color: FM_NAVY }}>FinMate Business Solutions Pvt. Ltd.</p>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: '#556274' }}>
                  1502, ARC One, New Link Road, Andheri West, Mumbai 400053, Maharashtra, India
                </p>
                <p className="mt-2 text-sm" style={{ color: FM_NAVY }}>
                  Phone{' '}
                  <a href="tel:+919833943176" className="font-semibold" style={{ color: FM_BLUE }}>
                    +91 98339 43176
                  </a>
                </p>
              </div>
            </article>

            <article id="section-11" className="scroll-mt-36 rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_10px_30px_rgba(16,36,62,0.06)] sm:p-8">
              <h2 className="mb-3 text-xl font-extrabold" style={{ color: FM_INDIGO }}>11. What happens next</h2>
              <p className="text-[15px] leading-relaxed" style={{ color: FM_NAVY }}>
                We may ask for limited information to verify your identity or authority before releasing
                or changing records. We will review your request, explain any legal limits and respond
                within the applicable period. If a client controls the record, we may refer the request
                to that client.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed" style={{ color: FM_NAVY }}>
                If you are unhappy with the response, reply asking for a grievance review. You may also
                complain to the relevant authority where available, following any required internal
                steps.
              </p>
            </article>

            <article id="section-12" className="scroll-mt-36 rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_10px_30px_rgba(16,36,62,0.06)] sm:p-8">
              <h2 className="mb-3 text-xl font-extrabold" style={{ color: FM_INDIGO }}>12. Security and policy changes</h2>
              <p className="text-[15px] leading-relaxed" style={{ color: FM_NAVY }}>
                Please do not send bank details, passwords, identity documents or payroll records through
                a public form or social channel. Email <MailLink /> if you need a secure way to share
                records or want to report a concern. We may update this policy when our services or
                practices change. The date on this page identifies the latest version. Where required, we
                will give further notice or seek fresh consent.
              </p>
            </article>

            <p className="pt-2 text-center">
              <a href="#top" className="text-sm font-semibold" style={{ color: FM_BLUE }}>
                Back to top
              </a>
            </p>
          </div>
        </section>
      </main>
      <GlobalFooter />
    </div>
  )
}
