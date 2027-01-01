export type CountryFaq = {
  question: string
  answer: string
}

export type CountryService = {
  icon: 'book' | 'landmark' | 'building' | 'scan' | 'wallet' | 'calculator' | 'dashboard' | 'check' | 'briefcase'
  title: string
  body: string
  href?: string
}

export type CountryCompliance = {
  area: string
  need: string
  help: string
  icon: 'percent' | 'landmark' | 'receipt' | 'clipboard'
}

export type CountryPageContent = {
  slug: 'uk' | 'usa' | 'canada' | 'australia'
  path: string
  name: string
  shortName: string
  locale: string
  phoneCountry: string
  defaultCountry: string
  metaTitle: string
  metaDescription: string
  keywords: string[]
  heroHighlight: string
  heroBody: string
  heroOps: string[]
  heroImage: string
  heroImageAlt: string
  trustLead: string
  whyImage: string
  whyImageAlt: string
  whyHeading: string
  whyParagraphs: string[]
  servicesHeading: string
  servicesLead: string
  services: CountryService[]
  structuresHeading: string
  structures: { title: string; body: string }[]
  complianceHeading: string
  compliance: CountryCompliance[]
  teamHeading: string
  teamBody: string
  industriesHeading: string
  leadershipSubheading: string
  whyChooseHeading: string
  whyUs: string[]
  enquiryHeading: string
  disclaimer: string
  faqs: CountryFaq[]
}

const sharedServicesTail: CountryService[] = [
  {
    icon: 'wallet',
    title: 'Accounts Payable & Receivable',
    body: 'Vendor bills, approvals, payment runs, collections follow-up and ageing analysis to protect your cash.',
  },
  {
    icon: 'calculator',
    title: 'Payroll Processing Support',
    body: 'Payroll calculations, payslips and input files prepared for your approval, with the workings your local payroll process needs.',
  },
  {
    icon: 'dashboard',
    title: 'Monthly Management Accounts & MIS',
    body: 'P&L, balance sheet, cash flow and KPI dashboards delivered on a fixed calendar, in the format your board or lenders expect.',
  },
  {
    icon: 'check',
    title: 'Audit-Ready Financial Statements',
    body: 'Trial balances, schedules and supporting files prepared so your accountant or auditor can finish faster and with fewer queries.',
  },
  {
    icon: 'briefcase',
    title: 'Virtual CFO',
    body: 'Budgeting, cash-flow forecasting, bank-facility and fundraising support from an experienced CFO, without a full-time CFO cost.',
    href: '/services/cfo-services',
  },
]

export const countryPages: CountryPageContent[] = [
  {
    slug: 'uk',
    path: '/global/uk',
    name: 'United Kingdom',
    shortName: 'UK',
    locale: 'en_GB',
    phoneCountry: 'gb',
    defaultCountry: 'United Kingdom',
    metaTitle: 'Outsourced Accounting & VAT Support in the UK | FinMates Global',
    metaDescription:
      'Outsourced bookkeeping, VAT workings, management accounts and virtual CFO support for UK businesses. Dedicated team, monthly MIS. Book a free consultation.',
    keywords: [
      'outsourced accounting services UK',
      'bookkeeping outsourcing UK',
      'VAT return support UK',
      'management accounts UK',
      'virtual CFO UK',
    ],
    heroHighlight: 'UK Businesses',
    heroBody:
      'A dedicated finance team that keeps your books review-ready, your VAT workings accurate and your reporting clear, so you can focus on growing your business in the UK.',
    heroOps: ['Bookkeeping', 'VAT Support', 'Management Accounts', 'Monthly MIS'],
    heroImage: '/global/market-uk.jpg',
    heroImageAlt: 'London skyline representing UK accounting and finance support',
    trustLead: 'UK company and reporting support',
    whyImage: '/global/market-uk.jpg',
    whyImageAlt: 'London skyline representing the UK finance and compliance landscape',
    whyHeading: 'UK compliance expects clean books. Is your finance function ready?',
    whyParagraphs: [
      'UK companies work to VAT, payroll, Companies House and corporation tax deadlines. VAT-registered businesses keep digital records and file returns with HMRC, and year-end accounts need a trial balance and schedules that tie back to the ledger.',
      'For most owners and finance heads, delayed or incomplete bookkeeping becomes a filing risk, not just an admin problem.',
      'FinMates Global gives UK companies a structured alternative to building an in-house team. Our dedicated accountants in India handle day-to-day finance work, while senior reviewers make sure what reaches your management, accountant and tax advisor is accurate and on time.',
    ],
    servicesHeading: 'Accounting and finance services for UK companies',
    servicesLead: 'Built around UK reporting and compliance needs',
    services: [
      {
        icon: 'book',
        title: 'Bookkeeping & Accounting',
        body: 'Daily posting, bank and card reconciliations and ledger reviews on the software you already use, organised to support VAT returns and year-end accounts.',
      },
      {
        icon: 'landmark',
        title: 'VAT Support',
        body: 'VAT workings, input and output reconciliation and return-ready data, so your HMRC filings are based on numbers that tie to your books.',
      },
      {
        icon: 'building',
        title: 'Corporation Tax-Ready Accounts',
        body: 'Books structured for corporation tax, with clear profit, disallowable items and the schedules your advisor needs to compute and file.',
      },
      {
        icon: 'scan',
        title: 'Making Tax Digital Readiness',
        body: 'Clean digital records, chart-of-accounts tidy-up and coordination with the software you use so VAT figures can be submitted from complete data.',
      },
      ...sharedServicesTail,
    ],
    structuresHeading: 'Limited company, group or India-linked: structured correctly',
    structures: [
      {
        title: 'UK limited companies',
        body: 'Day-to-day books, VAT records and year-end schedules kept ready for your accountant and Companies House filings.',
      },
      {
        title: 'VAT-registered businesses',
        body: 'Sales, purchases and adjustments tracked so each VAT return is supported by reconciled workings.',
      },
      {
        title: 'Multi-entity groups',
        body: 'Consistent charts of accounts, intercompany reconciliations and consolidation-ready reporting.',
      },
      {
        title: 'India-linked businesses',
        body: 'UK entities with Indian parents or subsidiaries benefit from one team that understands both sets of books.',
      },
    ],
    complianceHeading: 'UK compliance snapshot',
    compliance: [
      {
        area: 'VAT',
        icon: 'percent',
        need: 'The standard VAT rate is 20%. VAT-registered businesses keep digital records and file returns with HMRC, usually each quarter.',
        help: 'Reconciled workings and return-ready data every period',
      },
      {
        area: 'Corporation tax',
        icon: 'landmark',
        need: 'Companies pay corporation tax on taxable profits. The small profits rate is 19% and the main rate is 25%, with marginal relief between the published thresholds.',
        help: 'Tax-ready books and schedules for your advisor',
      },
      {
        area: 'Companies House',
        icon: 'receipt',
        need: 'Limited companies file annual accounts and a confirmation statement. Late or incomplete records make those filings harder.',
        help: 'Year-end packs prepared from a closed, reviewed ledger',
      },
      {
        area: 'Payroll',
        icon: 'clipboard',
        need: 'Employers run PAYE, report to HMRC and keep payroll records that match the books.',
        help: 'Payroll workings and ledger postings prepared for your approval',
      },
    ],
    teamHeading: 'Your dedicated team, working with UK hours',
    teamBody:
      'Your team is based in India, which sits about 4.5 to 5.5 hours ahead of the UK, so there is a practical working-day overlap. Calls and approvals can happen in your business hours, and transactions are processed so your books stay current.',
    industriesHeading: 'Industries we support in the UK',
    leadershipSubheading:
      'UK clients entrust us with books, VAT workings and year-end schedules. These are the founders accountable for that work.',
    whyChooseHeading: 'Why UK businesses choose FinMates Global',
    whyUs: [
      'Led by Chartered Accountants with over 40 years of combined founder experience in finance, accounting and business advisory.',
      'CA-led quality control, not just data entry.',
      'Built for compliance: books designed around VAT, payroll, Companies House and corporation tax needs.',
      'Confidential by design: NDAs, role-based access, secure file exchange.',
      'Room to grow: add CFO advisory, fundraising or Indian-market support through the wider FinMates team.',
    ],
    enquiryHeading: 'Get your UK books in order',
    disclaimer:
      'FinMates Global provides accounting and compliance-support services. UK statutory filings, audits and representation before HMRC are carried out by appropriately qualified professionals where required. Tax information on this page is general and not a substitute for advice on your specific situation.',
    faqs: [
      {
        question: 'Why should a UK company outsource accounting?',
        answer:
          'Outsourcing gives you a qualified team and monthly reporting without the cost of building the function in-house, and it keeps records consistent when staff change.',
      },
      {
        question: 'Do you prepare VAT returns for UK businesses?',
        answer:
          'We prepare reconciled VAT workings and return-ready data. Submission is coordinated with your accountant or tax advisor where a locally authorised person needs to file.',
      },
      {
        question: 'What does outsourced accounting cost in the UK?',
        answer:
          'Fees depend on transaction volume, number of entities and services. We give a fixed monthly quote after a short discovery call.',
      },
      {
        question: 'Is my financial data secure?',
        answer:
          'Yes. We work under NDAs with role-based access, maker-checker review and secure file exchange, and you retain ownership of your accounting system.',
      },
      {
        question: 'Can you support Companies House year-end work?',
        answer:
          'Yes. We prepare the trial balance, schedules and supporting files your accountant uses for statutory accounts. We do not replace your UK accountant or auditor.',
      },
      {
        question: 'Can you work on our existing software?',
        answer:
          'Yes. We work with QuickBooks Online, Xero, Zoho Books, Sage, Odoo, TallyPrime, Microsoft Excel and Power BI, and can migrate you to a cloud system if needed.',
      },
      {
        question: 'Do you provide audit services?',
        answer:
          'We prepare audit-ready financial statements and supporting schedules. Where a UK audit is required, it is performed by an appropriately registered auditor, and we coordinate with yours.',
      },
      {
        question: 'How quickly can we start?',
        answer:
          'After the discovery call and scope sign-off, onboarding typically takes 2 to 4 weeks depending on the state of your books.',
      },
    ],
  },
  {
    slug: 'usa',
    path: '/global/usa',
    name: 'United States',
    shortName: 'USA',
    locale: 'en_US',
    phoneCountry: 'us',
    defaultCountry: 'United States',
    metaTitle: 'Outsourced Accounting & Bookkeeping in the USA | FinMates Global',
    metaDescription:
      'Outsourced bookkeeping, month-end close, sales-tax support workings and virtual CFO for US businesses. Dedicated team, monthly MIS. Book a free consultation.',
    keywords: [
      'outsourced accounting services USA',
      'bookkeeping outsourcing USA',
      'month-end close USA',
      'virtual CFO USA',
      'accounting outsourcing United States',
    ],
    heroHighlight: 'US Businesses',
    heroBody:
      'A dedicated finance team that keeps your books review-ready, your month-end close on schedule and your reporting clear, so you can focus on growing your business in the United States.',
    heroOps: ['Bookkeeping', 'Month-End Close', 'Sales Tax Support', 'Monthly MIS'],
    heroImage: '/global/market-us.jpg',
    heroImageAlt: 'United States skyline representing US accounting and finance support',
    trustLead: 'US company and reporting support',
    whyImage: '/global/market-us.jpg',
    whyImageAlt: 'United States skyline representing the US finance and reporting landscape',
    whyHeading: 'US reporting moves quickly. Is your finance function ready?',
    whyParagraphs: [
      'US companies close books for management, lenders, investors and tax filings. Federal income tax, state taxes and sales tax all depend on records that reconcile. Sales tax is set by states and localities, so the books need a clear trail of where revenue was earned.',
      'For most owners and finance heads, a delayed close or incomplete ledger becomes a reporting and tax risk, not just an admin problem.',
      'FinMates Global gives US companies a structured alternative to building an in-house team. Our dedicated accountants in India handle day-to-day finance work, while senior reviewers make sure what reaches your management, CPA and tax advisor is accurate and on time.',
    ],
    servicesHeading: 'Accounting and finance services for US companies',
    servicesLead: 'Built around US reporting and close needs',
    services: [
      {
        icon: 'book',
        title: 'Bookkeeping & Accounting',
        body: 'Daily posting, bank and card reconciliations and ledger reviews on the software you already use, organised for a clean month-end close.',
      },
      {
        icon: 'landmark',
        title: 'Sales Tax Support Workings',
        body: 'Revenue and exemption records organised by the states you trade in, so your advisor can prepare sales-tax filings from numbers that tie to the books.',
      },
      {
        icon: 'building',
        title: 'Tax-Ready Year-End Books',
        body: 'A reviewed trial balance, schedules and supporting files for your CPA, covering federal and state filing needs.',
      },
      {
        icon: 'scan',
        title: 'Month-End Close',
        body: 'Accruals, reconciliations and close checklists completed on a fixed calendar, with exceptions raised before the pack is issued.',
      },
      ...sharedServicesTail,
    ],
    structuresHeading: 'LLC, corporation or group: structured correctly',
    structures: [
      {
        title: 'LLCs and corporations',
        body: 'Books kept in the form your CPA expects, with equity, distributions and intercompany items clearly separated.',
      },
      {
        title: 'Multi-state businesses',
        body: 'Revenue and cost records organised so state filings and management reporting start from the same ledger.',
      },
      {
        title: 'Multi-entity groups',
        body: 'Consistent charts of accounts, intercompany reconciliations and consolidation-ready reporting.',
      },
      {
        title: 'India-linked businesses',
        body: 'US entities with Indian parents or subsidiaries benefit from one team that understands both sets of books.',
      },
    ],
    complianceHeading: 'US compliance snapshot',
    compliance: [
      {
        area: 'Federal income tax',
        icon: 'landmark',
        need: 'The federal corporate income tax rate is generally 21%. Pass-through entities are taxed differently. Your CPA computes and files the return.',
        help: 'Tax-ready books and schedules for your CPA',
      },
      {
        area: 'Sales tax',
        icon: 'percent',
        need: 'There is no single national sales tax. Rates, nexus and filing frequency depend on the states and localities where you sell.',
        help: 'Sales records and workings organised for your advisor',
      },
      {
        area: 'State filings',
        icon: 'receipt',
        need: 'Many companies also deal with state income tax, franchise tax or annual reports, depending on where they are formed and operate.',
        help: 'Entity-level books that support those filings',
      },
      {
        area: 'Payroll',
        icon: 'clipboard',
        need: 'Employers withhold and report payroll taxes, and contractor payments may need year-end information returns.',
        help: 'Payroll workings and ledger postings prepared for your approval',
      },
    ],
    teamHeading: 'Your dedicated team, working around US hours',
    teamBody:
      'Your team is based in India. US business hours fall later than the Indian working day, so we schedule calls in your hours and process the books so updates are ready for your team. A named finance manager remains your point of contact.',
    industriesHeading: 'Industries we support in the USA',
    leadershipSubheading:
      'US clients entrust us with books, close packs and tax-ready schedules. These are the founders accountable for that work.',
    whyChooseHeading: 'Why US businesses choose FinMates Global',
    whyUs: [
      'Led by Chartered Accountants with over 40 years of combined founder experience in finance, accounting and business advisory.',
      'CA-led quality control, not just data entry.',
      'Built for reporting: books designed around month-end close, CPA review and tax-ready schedules.',
      'Confidential by design: NDAs, role-based access, secure file exchange.',
      'Room to grow: add CFO advisory, fundraising or Indian-market support through the wider FinMates team.',
    ],
    enquiryHeading: 'Get your US books in order',
    disclaimer:
      'FinMates Global provides accounting and compliance-support services. US tax filings, audits and representation are carried out by appropriately licensed professionals where required. Tax information on this page is general and not a substitute for advice on your specific situation.',
    faqs: [
      {
        question: 'Why should a US company outsource accounting?',
        answer:
          'Outsourcing gives you a qualified team and monthly reporting without the cost of building the function in-house, and it keeps records consistent when staff change.',
      },
      {
        question: 'Do you file US tax returns?',
        answer:
          'We prepare the books, close and supporting schedules. Federal and state returns are filed by your CPA or tax advisor.',
      },
      {
        question: 'What does outsourced accounting cost in the USA?',
        answer:
          'Fees depend on transaction volume, number of entities and services. We give a fixed monthly quote after a short discovery call.',
      },
      {
        question: 'Is my financial data secure?',
        answer:
          'Yes. We work under NDAs with role-based access, maker-checker review and secure file exchange, and you retain ownership of your accounting system.',
      },
      {
        question: 'Can you support sales-tax filings?',
        answer:
          'We organise revenue and exemption records so your advisor can prepare state sales-tax filings. We do not replace a US sales-tax specialist.',
      },
      {
        question: 'Can you work on our existing software?',
        answer:
          'Yes. We work with QuickBooks Online, Xero, Zoho Books, Sage, Odoo, TallyPrime, Microsoft Excel and Power BI, and can migrate you to a cloud system if needed.',
      },
      {
        question: 'Do you provide audit services?',
        answer:
          'We prepare audit-ready financial statements and supporting schedules. Where a US audit or review is required, it is performed by a licensed CPA firm, and we coordinate with yours.',
      },
      {
        question: 'How quickly can we start?',
        answer:
          'After the discovery call and scope sign-off, onboarding typically takes 2 to 4 weeks depending on the state of your books.',
      },
    ],
  },
  {
    slug: 'canada',
    path: '/global/canada',
    name: 'Canada',
    shortName: 'Canada',
    locale: 'en_CA',
    phoneCountry: 'ca',
    defaultCountry: 'Canada',
    metaTitle: 'Outsourced Accounting & GST/HST Support in Canada | FinMates Global',
    metaDescription:
      'Outsourced bookkeeping, GST/HST workings, management accounts and virtual CFO support for Canadian businesses. Dedicated team, monthly MIS. Book a free consultation.',
    keywords: [
      'outsourced accounting services Canada',
      'bookkeeping outsourcing Canada',
      'GST HST support Canada',
      'virtual CFO Canada',
      'accounting outsourcing Canada',
    ],
    heroHighlight: 'Canadian Businesses',
    heroBody:
      'A dedicated finance team that keeps your books review-ready, your GST/HST workings accurate and your reporting clear, so you can focus on growing your business in Canada.',
    heroOps: ['Bookkeeping', 'GST/HST Support', 'Management Accounts', 'Monthly MIS'],
    heroImage: '/global/why-global-building.jpg',
    heroImageAlt: 'Business district representing Canadian accounting and finance support',
    trustLead: 'Canadian company and reporting support',
    whyImage: '/global/why-global-building.jpg',
    whyImageAlt: 'Business district representing the Canadian finance and compliance landscape',
    whyHeading: 'Canadian filings depend on clean books. Is your finance function ready?',
    whyParagraphs: [
      'Canadian companies work to GST/HST, payroll and corporate tax deadlines. GST/HST rates vary by province, and the CRA expects registered businesses to file from records that reconcile to the ledger. Year-end accounts need a trial balance and schedules your accountant can use.',
      'For most owners and finance heads, delayed or incomplete bookkeeping becomes a filing risk, not just an admin problem.',
      'FinMates Global gives Canadian companies a structured alternative to building an in-house team. Our dedicated accountants in India handle day-to-day finance work, while senior reviewers make sure what reaches your management, accountant and tax advisor is accurate and on time.',
    ],
    servicesHeading: 'Accounting and finance services for Canadian companies',
    servicesLead: 'Built around Canadian reporting and compliance needs',
    services: [
      {
        icon: 'book',
        title: 'Bookkeeping & Accounting',
        body: 'Daily posting, bank and card reconciliations and ledger reviews on the software you already use, organised to support GST/HST returns and year-end accounts.',
      },
      {
        icon: 'landmark',
        title: 'GST/HST Support',
        body: 'GST/HST workings, input tax credit review and return-ready data, so filings are based on numbers that tie to your books.',
      },
      {
        icon: 'building',
        title: 'Corporate Tax-Ready Accounts',
        body: 'Books structured for federal and provincial corporate tax, with the schedules your advisor needs to compute and file.',
      },
      {
        icon: 'scan',
        title: 'Month-End Close',
        body: 'Accruals, reconciliations and close checklists completed on a fixed calendar, with exceptions raised before the pack is issued.',
      },
      ...sharedServicesTail,
    ],
    structuresHeading: 'Corporation, group or India-linked: structured correctly',
    structures: [
      {
        title: 'Canadian corporations',
        body: 'Day-to-day books and year-end schedules kept ready for your accountant and corporate tax filings.',
      },
      {
        title: 'GST/HST registrants',
        body: 'Taxable supplies and input tax credits tracked so each return is supported by reconciled workings.',
      },
      {
        title: 'Multi-entity groups',
        body: 'Consistent charts of accounts, intercompany reconciliations and consolidation-ready reporting.',
      },
      {
        title: 'India-linked businesses',
        body: 'Canadian entities with Indian parents or subsidiaries benefit from one team that understands both sets of books.',
      },
    ],
    complianceHeading: 'Canada compliance snapshot',
    compliance: [
      {
        area: 'GST/HST',
        icon: 'percent',
        need: 'GST/HST is charged on taxable supplies. The rate depends on the province, and registered businesses file returns with the CRA on their assigned frequency.',
        help: 'Reconciled workings and return-ready data every period',
      },
      {
        area: 'Corporate tax',
        icon: 'landmark',
        need: 'Corporations file federal and provincial returns. Rates and deadlines depend on the company and where it operates.',
        help: 'Tax-ready books and schedules for your advisor',
      },
      {
        area: 'Year-end accounts',
        icon: 'receipt',
        need: 'Accountants and lenders expect a closed ledger, reconciliations and supporting schedules at year end.',
        help: 'Year-end packs prepared from a reviewed ledger',
      },
      {
        area: 'Payroll',
        icon: 'clipboard',
        need: 'Employers withhold and remit source deductions and keep payroll records that match the books.',
        help: 'Payroll workings and ledger postings prepared for your approval',
      },
    ],
    teamHeading: 'Your dedicated team, working around Canadian hours',
    teamBody:
      'Your team is based in India. Canadian business hours fall later than the Indian working day, so we schedule calls in your hours and process the books so updates are ready for your team. A named finance manager remains your point of contact.',
    industriesHeading: 'Industries we support in Canada',
    leadershipSubheading:
      'Canadian clients entrust us with books, GST/HST workings and year-end schedules. These are the founders accountable for that work.',
    whyChooseHeading: 'Why Canadian businesses choose FinMates Global',
    whyUs: [
      'Led by Chartered Accountants with over 40 years of combined founder experience in finance, accounting and business advisory.',
      'CA-led quality control, not just data entry.',
      'Built for compliance: books designed around GST/HST, payroll and corporate tax needs.',
      'Confidential by design: NDAs, role-based access, secure file exchange.',
      'Room to grow: add CFO advisory, fundraising or Indian-market support through the wider FinMates team.',
    ],
    enquiryHeading: 'Get your Canadian books in order',
    disclaimer:
      'FinMates Global provides accounting and compliance-support services. Canadian statutory filings, audits and representation before the CRA are carried out by appropriately qualified professionals where required. Tax information on this page is general and not a substitute for advice on your specific situation.',
    faqs: [
      {
        question: 'Why should a Canadian company outsource accounting?',
        answer:
          'Outsourcing gives you a qualified team and monthly reporting without the cost of building the function in-house, and it keeps records consistent when staff change.',
      },
      {
        question: 'Do you prepare GST/HST returns for Canadian businesses?',
        answer:
          'We prepare reconciled GST/HST workings and return-ready data. Filing is coordinated with your accountant or tax advisor where required.',
      },
      {
        question: 'What does outsourced accounting cost in Canada?',
        answer:
          'Fees depend on transaction volume, number of entities and services. We give a fixed monthly quote after a short discovery call.',
      },
      {
        question: 'Is my financial data secure?',
        answer:
          'Yes. We work under NDAs with role-based access, maker-checker review and secure file exchange, and you retain ownership of your accounting system.',
      },
      {
        question: 'Can you support year-end accounts?',
        answer:
          'Yes. We prepare the trial balance, schedules and supporting files your accountant uses. We do not replace your Canadian accountant or auditor.',
      },
      {
        question: 'Can you work on our existing software?',
        answer:
          'Yes. We work with QuickBooks Online, Xero, Zoho Books, Sage, Odoo, TallyPrime, Microsoft Excel and Power BI, and can migrate you to a cloud system if needed.',
      },
      {
        question: 'Do you provide audit services?',
        answer:
          'We prepare audit-ready financial statements and supporting schedules. Where a Canadian audit or review is required, it is performed by an appropriately licensed professional, and we coordinate with yours.',
      },
      {
        question: 'How quickly can we start?',
        answer:
          'After the discovery call and scope sign-off, onboarding typically takes 2 to 4 weeks depending on the state of your books.',
      },
    ],
  },
  {
    slug: 'australia',
    path: '/global/australia',
    name: 'Australia',
    shortName: 'Australia',
    locale: 'en_AU',
    phoneCountry: 'au',
    defaultCountry: 'Australia',
    metaTitle: 'Outsourced Accounting & GST Support in Australia | FinMates Global',
    metaDescription:
      'Outsourced bookkeeping, BAS support workings, management accounts and virtual CFO for Australian businesses. Dedicated team, monthly MIS. Book a free consultation.',
    keywords: [
      'outsourced accounting services Australia',
      'bookkeeping outsourcing Australia',
      'BAS support Australia',
      'GST accounting Australia',
      'virtual CFO Australia',
    ],
    heroHighlight: 'Australian Businesses',
    heroBody:
      'A dedicated finance team that keeps your books review-ready, your BAS workings accurate and your reporting clear, so you can focus on growing your business in Australia.',
    heroOps: ['Bookkeeping', 'BAS & GST Support', 'Management Accounts', 'Monthly MIS'],
    heroImage: '/global/market-australia.jpg',
    heroImageAlt: 'Australian skyline representing Australian accounting and finance support',
    trustLead: 'Australian company and reporting support',
    whyImage: '/global/market-australia.jpg',
    whyImageAlt: 'Australian skyline representing the Australian finance and compliance landscape',
    whyHeading: 'Australian reporting runs on a fixed cycle. Is your finance function ready?',
    whyParagraphs: [
      'Australian companies work to BAS, GST, payroll and company tax deadlines. GST-registered businesses report through the Business Activity Statement, and those figures need to reconcile to the ledger. Year-end accounts need a trial balance and schedules your accountant can use.',
      'For most owners and finance heads, delayed or incomplete bookkeeping becomes a filing risk, not just an admin problem.',
      'FinMates Global gives Australian companies a structured alternative to building an in-house team. Our dedicated accountants in India handle day-to-day finance work, while senior reviewers make sure what reaches your management, accountant and tax advisor is accurate and on time.',
    ],
    servicesHeading: 'Accounting and finance services for Australian companies',
    servicesLead: 'Built around Australian reporting and compliance needs',
    services: [
      {
        icon: 'book',
        title: 'Bookkeeping & Accounting',
        body: 'Daily posting, bank and card reconciliations and ledger reviews on the software you already use, organised to support BAS lodgement and year-end accounts.',
      },
      {
        icon: 'landmark',
        title: 'BAS & GST Support',
        body: 'GST workings, reconciliations and BAS-ready data, so lodgements are based on numbers that tie to your books.',
      },
      {
        icon: 'building',
        title: 'Company Tax-Ready Accounts',
        body: 'Books structured for company tax, with the schedules your advisor needs to compute and file.',
      },
      {
        icon: 'scan',
        title: 'Payroll & Super Support',
        body: 'Payroll calculations and superannuation workings prepared for your approval, with postings that match the ledger.',
      },
      ...sharedServicesTail.filter((service) => service.title !== 'Payroll Processing Support'),
    ],
    structuresHeading: 'Company, group or India-linked: structured correctly',
    structures: [
      {
        title: 'Australian companies',
        body: 'Day-to-day books, BAS records and year-end schedules kept ready for your accountant and tax filings.',
      },
      {
        title: 'GST-registered businesses',
        body: 'Sales, purchases and adjustments tracked so each BAS is supported by reconciled workings.',
      },
      {
        title: 'Multi-entity groups',
        body: 'Consistent charts of accounts, intercompany reconciliations and consolidation-ready reporting.',
      },
      {
        title: 'India-linked businesses',
        body: 'Australian entities with Indian parents or subsidiaries benefit from one team that understands both sets of books.',
      },
    ],
    complianceHeading: 'Australia compliance snapshot',
    compliance: [
      {
        area: 'GST and BAS',
        icon: 'percent',
        need: 'GST is 10% for registered businesses. GST, PAYG and related amounts are reported through the Business Activity Statement on the cycle the ATO assigns.',
        help: 'Reconciled workings and BAS-ready data every period',
      },
      {
        area: 'Company tax',
        icon: 'landmark',
        need: 'Company tax is generally 25% for eligible base-rate entities and 30% otherwise. Your advisor computes and lodges the return.',
        help: 'Tax-ready books and schedules for your advisor',
      },
      {
        area: 'Payroll and super',
        icon: 'receipt',
        need: 'Employers withhold PAYG, pay superannuation and keep payroll records that match the books.',
        help: 'Payroll and super workings prepared for your approval',
      },
      {
        area: 'Year-end reporting',
        icon: 'clipboard',
        need: 'Accountants, lenders and, where applicable, ASIC reporting all depend on a closed and reconciled ledger.',
        help: 'Year-end packs prepared from reviewed books',
      },
    ],
    teamHeading: 'Your dedicated team, working with Australian hours',
    teamBody:
      'Your team is based in India, which sits behind Australian business hours. The Australian morning overlaps with the Indian afternoon, so calls and approvals can happen in your day, and transactions are processed so your books stay current.',
    industriesHeading: 'Industries we support in Australia',
    leadershipSubheading:
      'Australian clients entrust us with books, BAS workings and year-end schedules. These are the founders accountable for that work.',
    whyChooseHeading: 'Why Australian businesses choose FinMates Global',
    whyUs: [
      'Led by Chartered Accountants with over 40 years of combined founder experience in finance, accounting and business advisory.',
      'CA-led quality control, not just data entry.',
      'Built for compliance: books designed around GST, BAS, payroll and company tax needs.',
      'Confidential by design: NDAs, role-based access, secure file exchange.',
      'Room to grow: add CFO advisory, fundraising or Indian-market support through the wider FinMates team.',
    ],
    enquiryHeading: 'Get your Australian books in order',
    disclaimer:
      'FinMates Global provides accounting and compliance-support services. Australian statutory filings, audits and representation before the ATO are carried out by appropriately registered professionals where required. Tax information on this page is general and not a substitute for advice on your specific situation.',
    faqs: [
      {
        question: 'Why should an Australian company outsource accounting?',
        answer:
          'Outsourcing gives you a qualified team and monthly reporting without the cost of building the function in-house, and it keeps records consistent when staff change.',
      },
      {
        question: 'Do you prepare BAS figures for Australian businesses?',
        answer:
          'We prepare reconciled GST workings and BAS-ready data. Lodgement is coordinated with your registered BAS or tax agent where required.',
      },
      {
        question: 'What does outsourced accounting cost in Australia?',
        answer:
          'Fees depend on transaction volume, number of entities and services. We give a fixed monthly quote after a short discovery call.',
      },
      {
        question: 'Is my financial data secure?',
        answer:
          'Yes. We work under NDAs with role-based access, maker-checker review and secure file exchange, and you retain ownership of your accounting system.',
      },
      {
        question: 'Can you support payroll and superannuation?',
        answer:
          'We prepare payroll and superannuation workings for your approval and post them to the ledger. We do not replace your Australian payroll obligations.',
      },
      {
        question: 'Can you work on our existing software?',
        answer:
          'Yes. We work with QuickBooks Online, Xero, Zoho Books, Sage, Odoo, TallyPrime, Microsoft Excel and Power BI, and can migrate you to a cloud system if needed.',
      },
      {
        question: 'Do you provide audit services?',
        answer:
          'We prepare audit-ready financial statements and supporting schedules. Where an Australian audit is required, it is performed by a registered company auditor, and we coordinate with yours.',
      },
      {
        question: 'How quickly can we start?',
        answer:
          'After the discovery call and scope sign-off, onboarding typically takes 2 to 4 weeks depending on the state of your books.',
      },
    ],
  },
]

export function getCountryPage(slug: string) {
  return countryPages.find((country) => country.slug === slug)
}
