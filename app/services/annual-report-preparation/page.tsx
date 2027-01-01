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
  title: "Transaction Advisory & Financial Reporting Services | FinMates",
  description:
    "Transaction advisory for growing companies. Prepare financial models, assess funding options and support due diligence for acquisitions.",
  ...pageCanonical("/services/annual-report-preparation"),
}

const faqs = [
    {
      question: "What does Transaction Advisory include?",
      answer:
        "We prepare financial models, assess funding options and support due diligence for acquisitions.",
    },
    {
      question: "Can you build a financial model for a transaction?",
      answer:
        "Yes. We prepare models that show the numbers behind a funding or acquisition decision.",
    },
    {
      question: "How do you assess funding options?",
      answer:
        "We review the available funding routes against the company's cash needs, ownership impact and repayment capacity.",
    },
    {
      question: "What due diligence support do you provide?",
      answer:
        "We review financial records, highlight issues and organise the information needed for an acquisition review.",
    },
    {
      question: "How long does a transaction review take?",
      answer:
        "The timeline depends on the quality of records and the scope of the deal. We agree the review plan with your team before work starts.",
    },
  ]

export default function Page() {
  return (
    <main>
      <JsonLd
        data={[
          buildServiceJsonLd({
            name: "Transaction Advisory",
            description:
              "Transaction advisory covering financial models, funding options and acquisition due diligence.",
            path: "/services/annual-report-preparation",
            serviceType: "Transaction Advisory",
          }),
          buildFaqPageJsonLd(faqs),
        ]}
      />
      <MagneticCursor/>
      <FinmatesHeader/>

      <section
        className="relative h-screen w-screen !bg-cover !bg-no-repeat"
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
                { label: "Transaction Advisory" },
              ]}
            />
            <h1 className="w-full text-center xl:text-6xl font-bold text-white md:text-start text-4xl lg:text-6xl">
            Transaction Advisory for Growing Businesses
            </h1>
            <h2 className="w-full text-center text-xl font-bold text-white md:text-start md:text-2xl lg:text-4xl">
            Prepare models, assess funding, and support acquisition diligence
            </h2>
            <p className="text-center text-lg text-white md:text-start md:text-xl">
              Prepare financial models, assess funding options and support due diligence for acquisitions.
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
                Result-Based Transaction Advisory Framework
              </h3>
              <h2 className="md:text-center text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold text-p-3  lg:ml-4 lg:text-start ">
                <div>
                  <span className="text-p-3">From Early Review to Decision-Ready Numbers in 30-60 Days</span>
                </div>
              </h2>
            </div>
          </div>

          <div className="mt-10 flex w-full flex-wrap items-center justify-center gap-5 lg:justify-start">
            {[
              {
                h1: "Who is this for?",
                h2: "Businesses preparing a funding or acquisition decision",
                h3: "Founders and finance teams that need models, funding options and diligence support before a deal.",
              },
              {
                h1: "What we do",
                h2: "Models, funding review and diligence support",
                h3: "Prepare financial models, assess funding options and support due diligence for acquisitions.",
              },
              {
                h1: "Results you get",
                h2: "Clearer numbers before a decision",
                h3: "A working model, a comparison of funding options and a list of diligence findings.",
              },
              {
                h1: "Timeline",
                h2: "30-60 day review cycle",
                h3: "We collect the records, build the model and complete the diligence review against an agreed plan.",
              },
              {
                h1: "Funding review",
                h2: "Options compared against the business",
                h3: "Funding routes are assessed for cash need, ownership impact and repayment capacity.",
              },
              {
                h1: "Acquisition diligence",
                h2: "Records reviewed before a deal",
                h3: "Financial records are checked so issues are visible before an acquisition moves forward.",
              },
            ].map((c, i) => (
              <div key={i} className="card-hover flex w-full flex-col items-center justify-center md:w-90">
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
            <h2 className="mb-5 text-center max-md:text-2xl sm:text-3xl md:text-4xl lg:text-5xl">Working Process</h2>
          </div>

          <div className="w-full">
            <WorkingProcessCarousel
              items={[
                {
                  title: "Scope and Records Review",
                  desc: "We confirm the transaction goal and collect the financial records needed for the model and diligence review.",
                  bg: "white",
                  titleClass: "text-p",
                  textClass: "text-black",
                  icon: "https://images.ctfassets.net/787ztwmlvqd6/2JNDfxLvjEDv8PdeGHWpHp/495c9a64bcd0eb83d12adc8d01d4758f/On-site_Integration.png",
                },
                {
                  title: "Financial Model Preparation",
                  desc: "We prepare a financial model that shows the numbers behind the funding or acquisition decision.",
                  bg: "bg-p",
                  titleClass: "text-white",
                  textClass: "text-white",
                  icon: "https://images.ctfassets.net/787ztwmlvqd6/76kHa28Zay2puSVnE9SjDa/e01a2a4096e1ec7f9d2a9dc053511fa8/Virtual_Collaboration_Excellence.png",
                },
                {
                  title: "Funding Option Assessment",
                  desc: "Available funding options are compared against cash needs, ownership impact and repayment capacity.",
                  bg: "white",
                  titleClass: "text-p",
                  textClass: "text-black",
                  icon: "https://images.ctfassets.net/787ztwmlvqd6/12ekMe75CifjdTIIVxMLgb/75544497a0891d6566a4c171a5ac320b/Strategic_Planning_Session.png",
                },
                {
                  title: "Acquisition Due Diligence Support",
                  desc: "We review the financial records, highlight issues and organise the information needed for the acquisition review.",
                  bg: "bg-p",
                  titleClass: "text-white",
                  textClass: "text-white",
                  icon: "https://images.ctfassets.net/787ztwmlvqd6/2KdsqtDnmh34VBLqtov3Q3/3e6a56641b43efac5434b55b0e38b5f0/Implementation_of_Financial_Strategies.png",
                },
                {
                  title: "Findings Review and Handover",
                  desc: "We walk through the model, funding comparison and diligence findings with your team before the decision.",
                  bg: "white",
                  titleClass: "text-p",
                  textClass: "text-black",
                  icon: "https://images.ctfassets.net/787ztwmlvqd6/CiWSNzjD54hOLmCfnfHG7/cb1e11a49eb6295113f4ea56d0d27be3/Continuous_Monitoring_and_Feedback.png",
                },
              ]}
            />
          </div>
        </div>
      </section>

       {/* FAQ Section */}
       <section className="md:py-20 md:pt-48 bg-white">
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
                      className="w-3/4 h-full object-contain"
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
              Have Questions? Explore our FAQs or Reach Out to Our Transaction Advisory Experts.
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

