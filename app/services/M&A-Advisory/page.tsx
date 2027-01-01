import type { Metadata } from "next"
import WorkingProcessCarousel from "@/components/working-process-carousel"
import { HelpCircle } from "lucide-react"
import MagneticCursor from "@/components/MagneticCursor"
import Header from "@/components/header"
import Footer from "@/components/footer"
import FinmatesHeader from "@/components/header2"
import ServiceFaqAccordion from "@/components/services/ServiceFaqAccordion"
import QuickContactCTA from "@/components/home/quick-contact-cta"
import PageBreadcrumbs from "@/components/seo/PageBreadcrumbs"
import JsonLd from "@/components/seo/JsonLd"
import { pageCanonical } from "@/lib/seo"
import { buildFaqPageJsonLd, buildServiceJsonLd } from "@/lib/seo-schemas"

export const metadata: Metadata = {
  title: "Accounting & Compliance Services in India | FinMates",
  description:
    "Accounting and compliance support for growing companies in India. Keep accounts up to date, reconcile balances, process payroll and track filing deadlines.",
  ...pageCanonical("/services/M&A-Advisory"),
}

const faqs = [
    {
      question: "What does Accounting & Compliance support include?",
      answer:
        "We keep accounts up to date, reconcile balances, process payroll and track filing deadlines so your finance records stay current."
    },
    {
      question: "Can you reconcile bank and ledger balances?",
      answer:
        "Yes. We review account balances, match supporting records and highlight differences that need a decision from your team."
    },
    {
      question: "Do you support payroll processing?",
      answer:
        "Yes. We help process payroll records and keep the related accounting entries aligned with your books."
    },
    {
      question: "How do you track filing deadlines?",
      answer:
        "We maintain a filing calendar for the compliance items in scope and remind your team before each due date."
    },
    {
      question: "Is this suitable for growing businesses?",
      answer:
        "Yes. The support is set up around your current books, payroll cycle and filing calendar, and can expand as the business grows."
    },
  ]

export default function Page() {
  return (
    <main>
      <JsonLd
        data={[
          buildServiceJsonLd({
            name: "Accounting & Compliance",
            description:
              "Accounting and compliance support for growing companies in India.",
            path: "/services/M&A-Advisory",
            serviceType: "Mergers and Acquisitions Advisory",
          }),
          buildFaqPageJsonLd(faqs),
        ]}
      />
      <MagneticCursor/>
      <FinmatesHeader/>

      <section
        className="relative h-screen w-screen !bg-cover !bg-no-repeat pt-16"
        style={{
          background:
            'linear-gradient(to right, rgb(17, 24, 39), rgba(12, 98, 197, 0.3)), url("https://images.ctfassets.net/787ztwmlvqd6/A8gYZuZpaevEwYOxtNza9/d9e36e16fd127391179015450269ab9e/WhatsApp_Image_2024-01-19_at_11.30.39.jpeg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative m-auto flex h-full w-full max-w-8xl items-center justify-center gap-10 px-6 py-20 max-md:flex-col md:px-10 md:py-20">
          <div className="top-50 absolute -left-30 z-0 h-110 w-110 rounded-full bg-blue-900"></div>
          <div className="relative z-10 w-full max-w-5xl space-y-5 md:space-y-8">
            <PageBreadcrumbs
              className="mb-2 justify-center md:justify-start"
              variant="light"
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "Accounting & Compliance" },
              ]}
            />
            <h1 className="w-full text-center xl:text-5xl font-bold text-white md:text-start text-3xl lg:text-5xl">
            Accounting & Compliance for Growing Businesses
            </h1>
            <h2 className="w-full text-center text-xl font-bold text-white md:text-start md:text-2xl lg:text-3xl">
            Keep accounts current, reconciled, and ready for filing
            </h2>
            <p className="text-center text-lg text-white md:text-start md:text-xl">
              Keep accounts up to date, reconcile balances, process payroll and track filing deadlines.
            </p>
            <div className="flex justify-center md:items-center md:justify-start">
              <button className="rounded-md bg-[#008bd0] px-8 py-4 font-bold text-white">Lets Connect</button>
            </div>
          </div>
        </div>
      </section>

      <section className="h-full w-full">
        <div className="m-auto flex h-full w-full max-w-7xl flex-col items-center px-6 py-20 max-md:flex-col md:px-10 md:py-20">
          <div className="flex w-full flex-col lg:flex-row lg:justify-between">
            <div className="w-full flex-col items-center justify-center">
              <h3 className="mb-5 text-center text-lg text-p-3 md:ml-5 lg:text-start">
              Result-Based Accounting & Compliance Framework
              </h3>
              <h2 className="text-center text-3xl font-bold text-p-3 md:text-3xl lg:ml-4 lg:text-start lg:text-4xl">
                <div>
                  <span className="text-p-3">From Delayed Books to Current Records in 30-60 Days</span>
                </div>
              </h2>
            </div>
          </div>

          <div className="mt-10 flex w-full flex-wrap items-center justify-center gap-5 lg:justify-start">
            {[
              {
                h1: "Who is this for?",
                h2: "Businesses that need current books",
                h3: "Growing companies that want accounts updated, balances reconciled and filing dates tracked.",
              },
              {
                h1: "What we do",
                h2: "Accounts, payroll and filing follow-through",
                h3: "Keep accounts up to date, reconcile balances, process payroll and track filing deadlines.",
              },
              {
                h1: "Results you get",
                h2: "Cleaner records and fewer missed dates",
                h3: "Up-to-date books, clearer balances and a visible list of upcoming filings.",
              },
              {
                h1: "Timeline",
                h2: "30-60 day setup cycle",
                h3: "We review the current books, close open items and set a repeatable monthly routine.",
              },
              {
                h1: "Reconciliations",
                h2: "Balances checked against source records",
                h3: "Bank, ledger and payroll balances are reviewed so differences are identified early.",
              },
              {
                h1: "Filing support",
                h2: "Deadlines tracked with your team",
                h3: "We follow the filing calendar and share what is due, what is ready and what still needs input.",
              },
            ].map((c, i) => (
              <div key={i} className="card-hover flex w-full flex-col items-center justify-center md:w-96">
                <div className="flex min-h-[250px] w-full flex-col items-start justify-start gap-5 rounded-md border border-solid border-gray-300 p-5 md:mx-5">
                  <h2 className="text-center text-lg font-bold text-p-3 md:text-start">{c.h1}</h2>
                  <h3 className="text-center text-base text-p-3 md:text-start">{c.h2}</h3>
                  <p className="text-center text-sm text-p-3 md:text-start">{c.h3}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="h-full w-full">
        <div className="m-auto flex h-full w-full max-w-full flex-col items-center px-6 py-20 md:px-5 md:py-20">
          <div className="my-10 w-full md:w-2/3">
            <h2 className="mb-5 text-center max-md:text-3xl lg:text-5xl">Working Process</h2>
          </div>

          <div className="w-full">
            <WorkingProcessCarousel
              items={[
                {
                  title: "Books Review and Clean-up",
                  desc: "We review the current accounts, identify missing entries and bring the books up to date.",
                  bg: "white",
                  titleClass: "text-p",
                  textClass: "text-black",
                  icon: "https://images.ctfassets.net/787ztwmlvqd6/JMDycRqpAqYL3VZVwwpEj/69bd7de29ae7651b2cdc3eb0aa18d15a/Deal_Assistance.png"
                },
                {
                  title: "Balance Reconciliation",
                  desc: "Bank, ledger and related balances are matched to supporting records, and differences are listed for review.",
                  bg: "bg-p",
                  titleClass: "text-white",
                  textClass: "text-white",
                  icon: "https://images.ctfassets.net/787ztwmlvqd6/5k4yypwCed3pCenzgkWYq4/03c61dd839e571f0975b611ff47cc4dc/Automation_Integration.png",
                },
                {
                  title: "Payroll Processing Support",
                  desc: "Payroll records are processed and posted so salary entries stay aligned with the accounts.",
                  bg: "white",
                  titleClass: "text-p",
                  textClass: "text-black",
                  icon: "https://images.ctfassets.net/787ztwmlvqd6/77J4RnOj3CgwASKuSsw53N/19df2aadcd89b2c83e52a974bd070ed1/CFO_Services.jpg"
                },
                {
                  title: "Monthly Close Support",
                  desc: "We help close the month with updated accounts, reconciled balances and a short list of open items.",
                  bg: "bg-p",
                  titleClass: "text-white",
                  textClass: "text-white",
                  icon: "https://images.ctfassets.net/787ztwmlvqd6/3sf52Bhc7niv7vRhYmdsCa/7ad61e92248f55f5602e45f548948410/Business_Plans_and_Fundraising.png"
                },
                {
                  title: "Filing Deadline Tracking",
                  desc: "Upcoming filing dates are tracked and shared so returns and compliance items are prepared before the due date.",
                  bg: "white",
                  titleClass: "text-p",
                  textClass: "text-black",
                  icon: "https://images.ctfassets.net/787ztwmlvqd6/6GNhiP0vHQqyWwm2nxhdIh/3b419e4e3e40bbfbf16b50c6b5c7e524/Direct___Indirect_Tax__M_A_Advisory.jpg"
                },
                {
                  title: "Ongoing Compliance Follow-up",
                  desc: "We keep the accounting and filing routine in place and flag items that still need your team's input.",
                  bg: "bg-p",
                  titleClass: "text-white",
                  textClass: "text-white",
                  icon: "https://images.ctfassets.net/787ztwmlvqd6/6wQi5jkJJCo2WGlNYx6Pxa/94a49538a9c83a98f4a73f0b0e18689c/Automation_Digital_Transformation_of_Process__Future-Ready_Finance_Solutions.jpg"
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* <section className="h-full w-full bg-neutral-50">
        <div className="m-auto flex h-full w-full max-w-8xl items-center gap-10 px-6 py-20 max-md:flex-col md:px-10 md:py-20">
          <div className="flex w-full flex-wrap items-center justify-center rounded-2xl bg-white p-2 shadow-xl md:w-1/3">
            <div
              className="flex w-1/2 items-center justify-evenly rounded-2xl border-0 py-10 aria-checked:shadow-card md:w-1/2"
              aria-checked="true"
            >
              <img
                src="https://images.ctfassets.net/787ztwmlvqd6/4ZWU7rthD8ZtCqV6WhRqRs/62ff94896f5a9ad5cf8cebf51d9c97eb/image.png"
                className="w-full object-contain"
                style={{ height: 40, width: 100 }}
                alt="Client Logo"
              />
            </div>
          </div>

          <div className="w-full md:w-2/3">
            <div className="h-full w-full">
              <div>
                <div className="h-full w-full space-y-10">
                  <div className="space-y-5">
                    <p className="md:!text-lg">
                      Thanks to FinMates' SME IPO Listing services, we confidently took the leap into the public domain.
                      Their expert guidance ensured compliance and success throughout the process, propelling our
                      business to new heights. Exceptional service!
                    </p>
                    <p className="md:!text-lg">
                      <em>Bodhitree Multmedia Limited</em>
                    </p>
                  </div>

                  <div className="flex w-full items-center gap-5">
                    <img
                      width={48}
                      height={48}
                      className="h-12 w-12 overflow-hidden rounded-full object-cover object-center"
                      src="https://images.ctfassets.net/787ztwmlvqd6/4YYF82Qm2WipKaV02T9fR/6f294771bfd0af91daf8d7e2a3b9e660/man.png"
                      alt="Avatar"
                    />
                    <div className="space-y-2">
                      <h4 className="font-medium italic">Mautik Tolia</h4>
                      <p className="text-sm">MD</p>
                    </div>
                  </div>

                  <div className="border-1 mr-10 flex items-center gap-3 pt-5 md:mr-0">
                    <button className="rounded-full bg-p-2 p-4">
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        className="text-white"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M13.293 6.293 7.586 12l5.707 5.707 1.414-1.414L10.414 12l4.293-4.293z"></path>
                      </svg>
                    </button>
                    <button className="rounded-full bg-p-2 p-4">
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        className="text-white"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M10.707 17.707 16.414 12l-5.707-5.707-1.414 1.414L13.586 12l-4.293 4.293z"></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

       {/* FAQ Section */}
       <section className="py-20 pt-48 bg-white">
        <div className="max-w-7xl  mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left Side - Illustration */}
            <div className="relative">
                {/* Vector Illustration */}
               
                  {/* Person with notepad/tablet */}
                  <div className="flex justify-center md:mb-8">
                    <img
                      src="/images/faqs.jpeg?height=300&width=250"
                      alt="Professional with tablet and notepad"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  
                  {/* Magnifying glass in background */}
                  {/* <div className="absolute bottom-8 left-4 opacity-20">
                    <div className="w-24 h-24 rounded-full border-4 border-blue-300">
                      <div className="absolute -bottom-2 -right-2 w-8 h-1 bg-blue-300 transform rotate-45 rounded-full"></div>
                    </div>
                  </div> */}
               
              
            </div>

            {/* Right Side - FAQ Content */}
            <div className="space-y-8">
              {/* Section Label */}
              <div className="text-xl font-semibold uppercase tracking-wider" style={{ color: "#0070f3" }}>
                FAQ
              </div>

              {/* Main Heading */}
              <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-bold leading-tight" style={{ color: "#002244" }}>
              Have Questions? Explore our FAQs or Reach Out to Our Financial Experts.
              </h2>

              {/* FAQ Accordion List */}
              <ServiceFaqAccordion faqs={faqs} />

              {/* Bottom Contact Section */}
              <div className="flex items-center space-x-3 pt-6">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                    <HelpCircle className="w-5 h-5" style={{ color: "#007BFF" }} />
                  </div>
                </div>
                <div className="text-gray-600">
                  <span>If you have more questions </span>
                  <button
                    className="font-bold hover:underline transition-colors duration-200"
                    style={{ color: "#002244" }}
                  >
                    Contact Us
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <QuickContactCTA  />  
      

      <Footer/>
    </main>
  )
}
