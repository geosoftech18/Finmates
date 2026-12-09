# FinMates Global — `/global` Page Content Draft

**Purpose:** Self-contained content source for `/global`. Give this file to an AI agent to rewrite or recreate **copy only** that fits the **existing UI structure**. Do not invent new sections, remove sections, or change layout patterns unless explicitly asked.

**Route:** `/global`  
**Primary component:** `components/global/GlobalLanding.tsx`  
**FAQ data:** `lib/global-faqs.ts` → `globalFaqs`  
**Form:** `components/global/GlobalEnquiryForm.tsx` (`market="global"`)

**Brand tokens (do not change):**
- Green accent: `#2faf4a`
- Navy: `#0b1f3a` / `#002244`

**SEO (from `app/global/page.tsx`):**
- Title: `Offshore Accounting & Finance Outsourcing | FinMates Global`
- Description: `Dedicated finance teams in India for global businesses. Bookkeeping, AP/AR, reporting, compliance support and virtual CFO. Book a free call.`

---

## Page rules for content agents

1. Keep the **same section order** and **same field shapes** listed below.
2. Preserve links that already exist in the UI (`#enquiry`, `/services/cfo-services`, `/services/F&A-outsourcing`, `/services/direct-tax`, `/global/uae`, `/contact-us`).
3. Do **not** invent unconfirmed claims. Avoid bracketed `[confirm]` style placeholders in published copy.
4. Keep tone: professional, clear, CA-led, international outsourcing to India.
5. Match approximate length of each field so typography and cards still fit.

---

## 1. Hero

**UI pattern:** Light hero. Left copy + CTAs + trust strip. Right: professional image + floating ops card. Cityscape background.

| Field | Current content |
|---|---|
| Breadcrumb | Home → Global |
| Eyebrow | Finance & Accounting Outsourcing |
| H1 | Your Global Finance Team **in India.** *(“in India.” is green)* |
| Subcopy | Accurate books, on-time reporting and CFO-level insight for growing businesses around the world. |
| Primary CTA | Book a Free Consultation → `#enquiry` |
| Secondary CTA | Get a Custom Proposal → `#enquiry` |

### Trust strip (4 items — bold + rest)

| Bold | Rest |
|---|---|
| 16+ | Years of Finance Experience |
| CA-led | Team |
| Dedicated | Team Model |
| Confidential | by Design |

### Floating ops card

| Field | Content |
|---|---|
| Card title | Finance Operations |
| Items (4) | Bookkeeping · Reporting & MIS · Tax & Compliance · Virtual CFO |

### Assets (do not rename unless updating UI)

- `/global/hero-cityscape.png`
- `/global/hero-professional.png`

---

## 2. Why India

**UI pattern:** Left chevron-framed image. Right: eyebrow + H2 + 2 paragraphs + 4 icon points with vertical dividers.

| Field | Current content |
|---|---|
| Eyebrow | Why Global Businesses Choose India |
| H2 | A Smarter, More Flexible Way to Run Finance. |
| Paragraph 1 | Hiring, training and retaining a finance team in a high-cost market is slow and expensive, and a single resignation can stall your month-end. Outsourcing to a qualified team in India gives you the same discipline at a fraction of the in-house overhead, with people who work only on your books. |
| Paragraph 2 | FinMates Global is the international finance and accounting outsourcing arm of FinMates, the Mumbai-based finance firm trusted by Indian businesses for more than 16 years. We bring that same CA-led rigour to companies in the UAE and beyond. |

### Why points (4 — keep short line breaks)

1. Lower cost, / higher capability  
2. A team / that stays  
3. Scale up / or down easily  
4. Extended / working hours / with global overlap  

### Asset

- `/global/why-india-section.png`

---

## 3. Services (`#services`)

**UI pattern:** Eyebrow + H2 + intro with links. Grid of 9 centered icon cards (desktop). Mobile carousel. Footer note about systems.

| Field | Current content |
|---|---|
| Eyebrow | What We Deliver |
| H2 | International finance outsourcing services |
| Intro | From day-to-day books to [Virtual CFO](/services/cfo-services) leadership — plus [F&A outsourcing](/services/F&A-outsourcing) and [tax support](/services/direct-tax) through the wider FinMates team. |
| Footer note | Systems we work on: the accounting software you already use. If you have none, we will help you choose and set one up. |

### Services (exactly 9)

| Title | Body | Optional href |
|---|---|---|
| Bookkeeping & Accounting | Daily transaction posting, bank and card reconciliations, ledger reviews and clean books you can rely on, on your accounting software. | — |
| Accounts Payable | Invoice capture, three-way matching, approval workflows, vendor reconciliations and scheduled payment runs. | — |
| Accounts Receivable & Collections | Invoicing, ageing reports, structured follow-ups and cash application to bring your working capital back faster. | — |
| Month-End Close & Management Reporting | Reliable closes, P&L, balance sheet, cash-flow statements and MIS dashboards delivered on a fixed calendar. | — |
| Payroll Processing Support | Payroll inputs, calculations, payslips and journal entries prepared for your review and approval. | — |
| Budgeting, FP&A & Cash-Flow Forecasting | Budgets, rolling forecasts and variance analysis that turn the numbers into decisions. | — |
| Tax & Compliance Support | Indirect tax workings (VAT, sales tax or GST), schedules and filing-ready data, coordinated with your licensed local tax advisor where local law requires. | — |
| Financial Statements & Audit Support | Trial balances, schedules and statements prepared to your reporting framework, with documentation ready for your auditors. | — |
| Virtual CFO & Finance Leadership | Experienced CFO guidance on cash, profitability, fundraising and growth, without a full-time CFO salary. | `/services/cfo-services` |

---

## 4. Dedicated team

**UI pattern:** Dark navy band. Left copy. Right: 4 skewed portrait cards (desktop). Mobile carousel with arrows/dots.

| Field | Current content |
|---|---|
| Eyebrow | Your Dedicated Team |
| H2 | People. Process. / CFO-Level Oversight. |
| Body | A named team that works on your books every day, with quality review by a Chartered Accountant. |

### Roles (exactly 4)

| Title | Body | Image | Optional href |
|---|---|---|---|
| Accountant / Senior Accountant | Day-to-day bookkeeping, AP, AR and reconciliations. | `/global/team-accountant.jpg` | — |
| Finance Manager / Controller | Month-end close, reporting, process control and your main point of contact. | `/global/team-manager.jpg` | — |
| CA Reviewer | Independent quality review before numbers reach you. | `/global/team-ca-reviewer.jpg` | — |
| Virtual CFO | Strategy, forecasting, fundraising readiness and board-level reporting. | `/global/team-cfo.jpg` | `/services/cfo-services` |

---

## 5. Engagement models

**UI pattern:** Left eyebrow + H2 + short body + CTA. Right: 4 model columns with dividers.

| Field | Current content |
|---|---|
| Eyebrow | Engagement Models |
| H2 | A model that fits / your business. |
| Body | Flexible engagement options, from a dedicated team to project-based support. |
| CTA | Compare Models → `#enquiry` |

### Models (exactly 4)

| Name | Best for | How |
|---|---|---|
| Dedicated team | Companies needing full finance function coverage | Named full-time team working only on your business |
| Shared team | Small and growing businesses | Fixed scope delivered by a pooled team, priced on volume |
| Project-based | Clean-ups, audits, migrations, due diligence | Defined deliverables and timeline |
| Hybrid | Businesses with an existing in-house team | We handle transactions and reporting; you keep control of strategy |

---

## 6. Process / How we start

**UI pattern:** Centered eyebrow + H2. 5 steps in a horizontal flow with icons (desktop).

| Field | Current content |
|---|---|
| Eyebrow | How We Get You Started |
| H2 | From First Call to a Running Finance Team |

### Steps (exactly 5, in order)

| Title | Body |
|---|---|
| Discovery call | We learn your structure, systems, volumes and pain points. No obligation. |
| Process and systems review | We map current workflows, access and risks, and agree the scope and service levels. |
| Transition plan | Documentation, access setup, data hand-over and a pilot period. Typical onboarding: 2 to 4 weeks. |
| Go-live | Your dedicated team takes over day-to-day work on an agreed calendar. |
| Monthly review | A standing review call covers results, issues and improvements. |

---

## 7. Industries

**UI pattern:** Left copy + CTA. Right: 4 skewed image cards. Full industry list is SEO/hidden (`#all-industries`).

| Field | Current content |
|---|---|
| Eyebrow | Industries We Support |
| H2 | Finance Expertise Across Industries |
| Body | Each engagement is shaped around the finance headaches that actually show up in your sector. |
| CTA | View All Industries → `#all-industries` |

### Featured cards (exactly 4 — shown in UI)

| Name | Line | Image |
|---|---|---|
| Real estate & construction | Project-wise accounting and escrow tracking. | `/global/industry-real-estate.jpg` |
| Trading & distribution | Inventory costing and supplier reconciliations. | `/global/industry-trading.jpg` |
| E-commerce & retail | Channel margins, returns and cash timing. | `/global/industry-ecommerce.jpg` |
| Manufacturing | COGS, inventory and production cost visibility. | `/global/industry-manufacturing.jpg` |

### Full industries list (featured + additional)

1. Real estate & construction — Project-wise accounting and escrow tracking.  
2. Trading & distribution — Inventory costing and supplier reconciliations.  
3. E-commerce & retail — Channel margins, returns and cash timing.  
4. Manufacturing — COGS, inventory and production cost visibility.  
5. Professional services & consultancies — Utilisation, retainers and project profitability.  
6. Hospitality & F&B — Outlet P&L, cost control and seasonal cash.  
7. Logistics & freight — Working capital cycles and vendor credit terms.  
8. Healthcare — Receivables, compliance costs and clinic reporting.  
9. Technology & SaaS — Revenue recognition and subscription metrics.  

---

## 8. Markets

**UI pattern:** Left copy + CTA. Right: country image cards. Only UAE is Live and links to `/global/uae`.

| Field | Current content |
|---|---|
| Eyebrow | Markets We Serve |
| H2 | A Global Delivery Model. |
| Body | United Arab Emirates is live — accounting, VAT and corporate tax support for mainland and free-zone companies. More markets are on the way. |
| CTA | Explore UAE → `/global/uae` |

### Markets (exactly 6)

| Name | Status | Image | Href |
|---|---|---|---|
| United Arab Emirates | Live | `/global/market-uae.jpg` | `/global/uae` |
| Wider GCC | Coming Soon | `/global/market-gcc.jpg` | — |
| United Kingdom | Coming Soon | `/global/market-uk.jpg` | — |
| United States | Coming Soon | `/global/market-us.jpg` | — |
| Singapore | Coming Soon | `/global/market-singapore.jpg` | — |
| Australia | Coming Soon | `/global/market-australia.jpg` | — |

**Asset used in markets connectivity context:** `/global/global-connectivity.png` (also used in confidentiality background)

---

## 9. Confidentiality & Control

**UI pattern:** Full-bleed navy section over connectivity map. Eyebrow + H2 + short body + 4 icon labels.

| Field | Current content |
|---|---|
| Eyebrow | Confidentiality & Control |
| H2 | Your financial data deserves disciplined care. |
| Body | Your financial data is among your most sensitive assets. We handle it that way. |

### Items (exactly 4 — label shown; detail is tooltip/title)

| Label | Detail |
|---|---|
| NDA-led engagement | Non-disclosure agreements with the firm and every team member. |
| Role-based access | Role-based, least-privilege access to your systems and files; you own the accounts and can revoke access anytime. |
| Maker-checker review | Maker-checker review on every deliverable. |
| Secure document exchange | Secure document exchange and backed-up working files. |

### Asset

- Background: `/global/global-connectivity.png`

---

## 10. Why FinMates Global

**UI pattern:** Soft radial background. Building fade on right. Eyebrow + H2. 4 left-aligned columns with icons/dividers.

| Field | Current content |
|---|---|
| Eyebrow | Why Finmates Global |
| H2 | Finance expertise that goes beyond the numbers. |

### Points (exactly 4)

| Title | Body |
|---|---|
| Backed by 16+ years of FinMates | The same founders and CA-led team behind our CFO, F&A and tax practices. |
| Finance leadership, not just data entry | Our virtual CFO practice means your numbers come with advice. |
| Transparent by default | Fixed scope, written service levels and monthly reporting on what was done. |
| One brand, one standard | FinMates Global works with FinMates’ India teams, so you can add tax, fundraising or CFO support later without changing providers. |

### Asset

- `/global/why-global-building.jpg`

---

## 11. FAQ (`#faq`)

**UI pattern:** Split layout — left eyebrow/heading + bubbles image; right chevron accordion. Data lives in `lib/global-faqs.ts`.

| Field | Current content |
|---|---|
| Eyebrow | Frequently Asked Questions |
| Heading | Frequently asked questions |

### FAQs (exactly 8)

| Question | Answer |
|---|---|
| What does finance and accounting outsourcing include? | It covers the recurring finance work in your business: bookkeeping, payables, receivables, reconciliations, month-end close and reporting, with optional tax support, budgeting and virtual CFO services. |
| Why outsource accounting to India? | India has a deep pool of qualified accountants, strong English-language skills and a mature outsourcing industry. That combination delivers accurate work at a lower total cost than hiring locally. |
| How much does it cost? | Pricing depends on transaction volume, complexity and team size. We quote a clear monthly fee after the discovery call. |
| How do you keep my data safe? | Through NDAs, role-based access, maker-checker review, secure file exchange and your ownership of all system accounts. |
| Which accounting software do you work on? | We work on the software you already use. If you have none, we will help you choose and set one up. |
| Can you work in my time zone? | Yes. We schedule regular calls within your business hours, and India’s time zone provides practical overlap with the Middle East and Asia-Pacific. |
| Will I have a dedicated team? | Yes, on the dedicated team model. Other models use a shared team with a named lead. |
| Can you file taxes in my country? | We prepare the workings and filing-ready data. Where local law requires a locally licensed professional to file or represent you, we coordinate with them. |

### Asset

- `/global/faq-bubbles.jpg`

---

## 12. Enquiry (`#enquiry`)

**UI pattern:** Navy section + green wave. Left: H2, body, Book a call CTA, desk graphic. Right: white form card. Disclaimer under section.

| Field | Current content |
|---|---|
| H2 | Ready to build your finance team in India? |
| Body | Tell us about your business and we will respond within one business day. |
| CTA | Book a 30-minute call → `/contact-us` |
| Form heading | Submit your enquiry |
| Form market | `global` |
| Disclaimer | FinMates Global provides accounting, advisory and compliance-support services. Local statutory filings and audits are performed or signed off by appropriately licensed professionals where required by law. |

### Form fields (UI contract — keep labels)

Required-style fields shown in UI:
- Full name*
- Work email*
- Phone / WhatsApp*
- Company name*
- Country*
- Industry*
- Service needed*
- Approximate monthly transactions
- Message
- Privacy consent checkbox
- Submit: Submit enquiry

### Asset

- `/global/enquiry-desk.jpg`

---

## Section order checklist (must stay in this order)

1. Hero  
2. Why India  
3. Services  
4. Dedicated team  
5. Engagement models  
6. Process  
7. Industries  
8. Markets  
9. Confidentiality  
10. Why FinMates Global  
11. FAQ  
12. Enquiry  

---

## Output format for content rewrites

When rewriting, return content as:

```md
## [Section name]
### Fields
- eyebrow:
- h1/h2:
- body:
### Lists
- item:
```

Keep counts exact (e.g. 9 services, 4 roles, 5 steps, 8 FAQs). Do not add or remove cards unless asked.
