export const COMPANY_INFO = {
  brand: 'Handmath',
  legalName: 'Handmath Technologies India Private Limited',
  office:
    'Registered office · 20-A, Vijetri Vihar, Adarsh Nagar, Udaipur Shastri Circle, Udaipur, Girwa, Rajasthan, India 313001',
  cin: 'U62011RJ2026PTC113288',
  gstin: '08AAICH6322F1ZO',
  email: 'handmathtechnologies@gmail.com',
  phone: '+91 92571 09728',
  phoneRaw: '9257109728',
  phoneHref: 'tel:+919257109728',
  whatsappHref: 'https://wa.me/919257109728',
  logkaroUrl: 'https://logkaro.com',
  logkaroLoginUrl: 'https://logkaro.com/login',
  yatreeUrl: 'https://yatreedestination.com',
};

export const SERVICES_NAV = [
  {
    name: 'Custom software',
    path: '/software',
    desc: 'Connect enquiries, orders, stock, approvals and payments around the way your team works.',
  },
  {
    name: 'Automation & APIs',
    path: '/automation',
    desc: 'Move information between tools and flag the exceptions that need a human decision.',
  },
  {
    name: 'Websites & UI/UX',
    path: '/websites',
    desc: 'Design a clear path from a visitor’s first question to a useful enquiry.',
  },
  {
    name: 'Digital growth',
    path: '/growth',
    desc: 'Follow a campaign from the first click to a paying customer.',
  },
  {
    name: 'Owner reports',
    path: '/reports',
    desc: 'Turn daily entries into margins, outstanding balances and decisions.',
  },
  {
    name: 'Industries',
    path: '/industries',
    desc: 'Six examples of how we approach an owner’s daily question.',
  },
  {
    name: 'Build my software',
    path: '/build',
    desc: 'Turn your team’s workflow into a live project brief.',
  },
];

export const HOME_CAPABILITIES = [
  {
    num: '01',
    title: 'Custom software',
    description:
      'Connect enquiries, orders, stock, approvals and payments around the way your team works.',
    cta: 'Explore custom software',
    to: '/software',
  },
  {
    num: '02',
    title: 'Automation & APIs',
    description:
      'Move information between tools and flag the exceptions that need a human decision.',
    cta: 'Explore automation & APIs',
    to: '/automation',
  },
  {
    num: '03',
    title: 'Websites & UI/UX',
    description:
      'Design a clear path from a visitor’s first question to a useful enquiry.',
    cta: 'Explore websites & UI/UX',
    to: '/websites',
  },
  {
    num: '04',
    title: 'Digital growth',
    description:
      'Follow a campaign from the first click to a paying customer.',
    cta: 'Explore digital growth',
    to: '/growth',
  },
  {
    num: '05',
    title: 'LogKaro',
    description:
      'Explore the fleet operations product inspired by our founder’s taxi business.',
    cta: 'Explore LogKaro',
    href: 'https://logkaro.com',
  },
  {
    num: '06',
    title: 'Owner reports',
    description:
      'Turn daily entries into margins, outstanding balances and decisions.',
    cta: 'Explore owner reports',
    to: '/reports',
  },
];

export const FILMS = {
  question: {
    src: '/media/business.mp4',
    poster: '/media/business.webp',
    title: 'The question behind Handmath',
    meta: 'Sample film · 12 seconds · Silent, with on-screen text',
    transcript:
      'Show me how your business works. Which decisions still depend on a call? Let us build the answer into your software.',
  },
  firstCustomer: {
    src: '/media/start.mp4',
    poster: '/media/start.webp',
    title: 'Your first customer',
    meta: 'Sample film · 12 seconds · Silent, with on-screen text',
    transcript:
      'You just registered your startup. Which tools do you really need on day one? Start with your first customer.',
  },
};

export const SERVICE_PAGES = {
  software: {
    seoTitle: 'Custom software',
    seoDescription:
      'Connect enquiries, orders, stock, approvals and payments around the way your team works.',
    tag: 'Custom software',
    headlineBefore: 'Software that follows ',
    headlineAccent: 'your rules.',
    description:
      'Show us a real order, including the awkward parts. We map who enters it, who approves changes and what you need to know at closing time.',
    ctaLabel: 'Discuss Custom software',
    contactService: 'Custom software',
    workflow: {
      tag: 'Illustrative workflow',
      title: 'A custom order',
      rows: [
        { label: 'Quotation', value: 'Approved', tone: 'emerald' },
        { label: 'Advance', value: 'Received', tone: 'blue' },
        { label: 'Production', value: 'In progress', tone: 'indigo' },
        { label: 'Dispatch', value: 'Awaiting inspection', tone: 'amber' },
      ],
    },
    deliverablesTitle: 'What your custom system covers',
    deliverablesSubtitle:
      'Designed around your staff’s daily screens and the exact closing numbers you check at the end of the day.',
    deliverables: [
      {
        num: '01',
        title: 'Enquiry & Quotation Control',
        description:
          'Capture client requirements, track price revisions, manage rate approvals, and follow up on pending quotes without losing history.',
      },
      {
        num: '02',
        title: 'Order & Stage Tracking',
        description:
          'Follow every order from advance receipt through production or service execution, inspection holds, and final dispatch.',
      },
      {
        num: '03',
        title: 'Role-Based Team Permissions',
        description:
          'Give sales staff, factory supervisors, dispatch, and accounts only the screens and approval rights they need.',
      },
      {
        num: '04',
        title: 'Stock, Challans & Vendor Ledgers',
        description:
          'Connect material consumption, dispatch challans, vendor bills, and cash receipts directly to each active order.',
      },
      {
        num: '05',
        title: 'Exception & Override Alerts',
        description:
          'Flag price discounts, material shortages, delayed jobs, and unpaid invoices automatically before they become surprises.',
      },
      {
        num: '06',
        title: 'Owner Closing Reports',
        description:
          'Review daily sales, direct costs, contribution, and customer balances traced straight back to individual staff entries.',
      },
    ],
    beforeAfter: {
      tag: 'Operational shift',
      title: 'From scattered registers to one source of truth',
      beforeTitle: 'Before · Manual follow-up',
      beforeItems: [
        'Rates, advances, and order edits live in WhatsApp chats and notebooks.',
        'Owners call three people to learn whether an order is ready or paid.',
        'Discounts or part-deliveries slip past billing without an audit trail.',
      ],
      afterTitle: 'After · Handmath Custom ERP',
      afterItems: [
        'Every quotation, change request, and receipt sits against one order ID.',
        'Team members update their own stage on web or mobile PWA in seconds.',
        'Closing reports highlight overdue collections and real margins daily.',
      ],
    },
    stepsTitle: 'How it works',
    steps: [
      {
        num: '01',
        title: 'Map the exceptions',
        description:
          'What happens if a customer pays half now, changes the quantity or returns an item? We write down the rule for each case.',
      },
      {
        num: '02',
        title: 'Try the screens',
        description:
          'Walk a sample order through a clickable prototype. Staff can flag extra typing and the owner can check the final numbers.',
      },
      {
        num: '03',
        title: 'Plan the rollout',
        description:
          'Agree on data import, access rights, testing and training. Compare reports against the existing system before switching.',
      },
    ],
    faqs: [
      {
        question: 'Can we start with one department?',
        answer:
          'Yes. Start with one complete process, such as enquiry to collection. Define the data another department will need later.',
      },
      {
        question: 'What should I bring to the first call?',
        answer:
          'One typical transaction, a blank form or report, and the question you need answered. Please remove personal and confidential data.',
      },
      {
        question: 'Will my team need heavy training to use it?',
        answer:
          'No. Because we model the screens around your team’s actual sequence of work, staff usually see only the fields needed for their step.',
      },
      {
        question: 'Can the software run on mobile phones as well as office PCs?',
        answer:
          'Yes. We build responsive web applications and lightweight mobile PWAs so supervisors, field staff, and owners can approve or update from anywhere.',
      },
    ],
  },
  automation: {
    seoTitle: 'Automation & APIs',
    seoDescription:
      'Move information between tools and flag the exceptions that need a human decision.',
    tag: 'Automation & APIs',
    headlineBefore: 'Enter it once. ',
    headlineAccent: 'Keep it moving.',
    description:
      'A booking should reach dispatch without someone copying the details into another spreadsheet. We design connections between the tools you use and keep exceptions visible.',
    ctaLabel: 'Discuss Automation & APIs',
    contactService: 'Automation & APIs',
    workflow: {
      tag: 'Illustrative workflow',
      title: 'New booking',
      rows: [
        { label: 'Website form', value: 'Received', tone: 'blue' },
        { label: 'Duplicate check', value: 'Passed', tone: 'emerald' },
        { label: 'CRM record', value: 'Created', tone: 'indigo' },
        { label: 'Dispatch', value: 'Review needed', tone: 'amber' },
      ],
    },
    deliverablesTitle: 'Where manual handoffs slow teams down',
    deliverablesSubtitle:
      'Reliable integrations remove duplicate typing while keeping human review over discounts, mismatches, and edge cases.',
    deliverables: [
      {
        num: '01',
        title: 'Lead & Booking Capture',
        description:
          'Send website forms, ad leads, and WhatsApp enquiries directly into your CRM or dispatch queue with source attribution.',
      },
      {
        num: '02',
        title: 'Duplicate & Data Validation',
        description:
          'Check phone numbers, GST details, dates, and mandatory fields automatically before a record enters your main register.',
      },
      {
        num: '03',
        title: 'ERP, Sheets & Billing Sync',
        description:
          'Keep order confirmations, invoices, and payment statuses synchronized across your operational apps and spreadsheets.',
      },
      {
        num: '04',
        title: 'Approval & Escalation Rules',
        description:
          'Route orders to the right branch or notify a manager automatically when a rate, credit limit, or schedule needs sign-off.',
      },
      {
        num: '05',
        title: 'Scheduled Exports & Imports',
        description:
          'When legacy software lacks live webhooks, run dependable scheduled CSV/Excel imports with clear reconciliation summaries.',
      },
      {
        num: '06',
        title: 'Failure Logs & Exception Queue',
        description:
          'Never lose an update silently—failed syncs and payment mismatches land in a clean review queue for staff action.',
      },
    ],
    beforeAfter: {
      tag: 'Automation impact',
      title: 'Keep tools connected without losing oversight',
      beforeTitle: 'Before · Copy-paste operations',
      beforeItems: [
        'Staff re-type website enquiries into Excel, WhatsApp groups, and billing tools.',
        'Duplicate customer entries and missed follow-ups go unnoticed for days.',
        'Nobody knows if a payment sync or webhook silently failed overnight.',
      ],
      afterTitle: 'After · Connected workflows & alerts',
      afterItems: [
        'Enquiries flow from web form to CRM and dispatch in seconds after validation.',
        'Automated matching flags short payments and edge cases for human review.',
        'Every transfer keeps a timestamped audit log with one-click retry.',
      ],
    },
    stepsTitle: 'How it works',
    steps: [
      {
        num: '01',
        title: 'Connect the tools',
        description:
          'Check which systems offer API access, what permissions are required and how fields match across records.',
      },
      {
        num: '02',
        title: 'Set the rules',
        description:
          'Route an order to the right branch, request approval on a discount or flag a payment that does not match an invoice.',
      },
      {
        num: '03',
        title: 'Handle failures',
        description:
          'Keep a record of failed updates, prevent duplicate entries and let a staff member review unresolved cases.',
      },
    ],
    faqs: [
      {
        question: 'Can you connect my existing software?',
        answer:
          'We first check the vendor’s API, export options, permissions and fees. A scheduled file import may be enough when live access is unavailable.',
      },
      {
        question: 'What should I bring to the first call?',
        answer:
          'One typical transaction, a blank form or report, and the question you need answered. Please remove personal and confidential data.',
      },
      {
        question: 'What happens if an external API goes down temporarily?',
        answer:
          'We build retry queues and alert notifications so updates are never lost silently and staff can re-run or inspect exceptions immediately.',
      },
      {
        question: 'Do we need to replace all our current spreadsheets first?',
        answer:
          'Not at all. We often bridge your existing website, forms, and sheets first so your team saves hours right away without disrupting daily work.',
      },
    ],
  },
  websites: {
    seoTitle: 'Websites & UI/UX',
    seoDescription:
      'Design a clear path from a visitor’s first question to a useful enquiry.',
    tag: 'Websites & UI/UX',
    headlineBefore: 'A website with ',
    headlineAccent: 'a clear next step.',
    description:
      'We design websites and application screens around what people need to accomplish. A prospect should know what to ask for. A staff member should know what to enter next.',
    ctaLabel: 'Discuss Websites & UI/UX',
    contactService: 'Websites & UI/UX',
    workflow: {
      tag: 'Illustrative workflow',
      title: 'A visitor’s journey',
      rows: [
        { label: 'Search', value: 'Airport transfer', tone: 'slate' },
        { label: 'Landing page', value: 'Route details', tone: 'blue' },
        { label: 'Form', value: 'Pickup & date', tone: 'indigo' },
        { label: 'Sales desk', value: 'Quote request', tone: 'emerald' },
      ],
    },
    deliverablesTitle: 'What makes a business website convert',
    deliverablesSubtitle:
      'From clean responsive storefronts and interactive 3D product studios to focused staff dashboards.',
    deliverables: [
      {
        num: '01',
        title: 'Information Architecture',
        description:
          'Organize services, routes, and product catalogues around the exact questions buyers ask before picking up the phone.',
      },
      {
        num: '02',
        title: 'Actionable Enquiry Flows',
        description:
          'Replace vague "Contact us" boxes with short guided forms that capture route, quantity, city, or timeline cleanly.',
      },
      {
        num: '03',
        title: 'Interactive & 3D Product Studios',
        description:
          'Build bespoke WebGL showcases, interactive configurators, and visual lookbooks when customers need to inspect products live.',
      },
      {
        num: '04',
        title: 'Operational App UI/UX',
        description:
          'Simplify cluttered internal forms into step-by-step screens so office and field teams finish tasks without mistakes.',
      },
      {
        num: '05',
        title: 'Performance, SEO & Schema',
        description:
          'Fast page loads, semantic headings, clean mobile responsiveness, and structured JSON-LD metadata built in from launch.',
      },
      {
        num: '06',
        title: 'Measurement & Handover',
        description:
          'Wire analytics events for quote requests, phone taps, and WhatsApp enquiries so you know which pages drive business.',
      },
    ],
    beforeAfter: {
      tag: 'Design clarity',
      title: 'Turn passive brochures into guided customer paths',
      beforeTitle: 'Before · Generic brochure site',
      beforeItems: [
        'Visitors read generic slogans without understanding your exact services or process.',
        'Enquiries arrive without route, budget, or basic project details.',
        'Mobile layouts feel cramped and slow on standard cellular connections.',
      ],
      afterTitle: 'After · Purpose-built web experience',
      afterItems: [
        'Every landing page answers buyer questions and guides them to one clear action.',
        'Structured forms pass complete context straight to your sales or WhatsApp desk.',
        'Responsive React/Tailwind interfaces feel crisp across desktop, tablet, and phone.',
      ],
    },
    stepsTitle: 'How it works',
    steps: [
      {
        num: '01',
        title: 'Website structure',
        description:
          'Map the pages your customers look for, from a service description to an enquiry form that gathers the right details.',
      },
      {
        num: '02',
        title: 'Product design',
        description:
          'Test the smallest useful version of a screen. Show the fields needed for the current task and keep extra detail within reach.',
      },
      {
        num: '03',
        title: 'Development',
        description:
          'Scope responsive pages, content editing, performance checks and tracking for key actions before handover.',
      },
    ],
    faqs: [
      {
        question: 'Can we improve an existing website?',
        answer:
          'Yes. We can review a single customer journey, identify where visitors get stuck and prototype changes before discussing a rebuild.',
      },
      {
        question: 'What should I bring to the first call?',
        answer:
          'One typical transaction, a blank form or report, and the question you need answered. Please remove personal and confidential data.',
      },
      {
        question: 'Can you build interactive 3D or custom e-commerce experiences?',
        answer:
          'Yes—like our Royal Udaipur Pickles and KORA ATELIER WebGL showcases right above on this page, tailored to your brand and catalogue.',
      },
      {
        question: 'Will the website work cleanly on mobile phones?',
        answer:
          'Every layout is built mobile-first and tested across mobile, tablet, and desktop breakpoints before going live.',
      },
    ],
  },
  growth: {
    seoTitle: 'Digital growth',
    seoDescription:
      'Follow a campaign from the first click to a paying customer.',
    tag: 'Digital growth',
    headlineBefore: 'Which campaigns ',
    headlineAccent: 'win customers?',
    description:
      'We plan Google Ads, search content and measurement around the outcome your sales team can verify. Start with what happens after someone enquires.',
    ctaLabel: 'Discuss Digital growth',
    contactService: 'Digital growth',
    workflow: {
      tag: 'Illustrative workflow',
      title: 'Sample monthly funnel',
      rows: [
        { label: 'Ad spend', value: '₹30,000', tone: 'slate', mono: true },
        { label: 'Enquiries', value: '120', tone: 'blue', mono: true },
        { label: 'Qualified leads', value: '40', tone: 'indigo', mono: true },
        { label: 'New customers', value: '10', tone: 'emerald', mono: true },
        { label: 'Ad cost per customer', value: '₹3,000', tone: 'accent', mono: true },
      ],
    },
    deliverablesTitle: 'Measurement-first growth systems',
    deliverablesSubtitle:
      'We connect ad clicks and search traffic directly to real enquiries and verified customer bookings.',
    deliverables: [
      {
        num: '01',
        title: 'Intent-Grouped Search Ads',
        description:
          'Separate high-intent buyer searches by service, route, and city so budget goes toward people ready to enquire.',
      },
      {
        num: '02',
        title: 'Dedicated Landing Pages',
        description:
          'Match each campaign to a fast, focused landing page instead of dumping paid clicks onto a generic homepage.',
      },
      {
        num: '03',
        title: 'GA4 & Tag Manager Tracking',
        description:
          'Configure accurate conversion events for quote forms, phone calls, and WhatsApp taps without double-counting.',
      },
      {
        num: '04',
        title: 'Sales-Verified Lead Attribution',
        description:
          'Track which campaign and search keyword generated qualified leads vs junk calls using your sales team’s feedback.',
      },
      {
        num: '05',
        title: 'Search Content & Local SEO',
        description:
          'Build structured regional and service pages that capture organic demand without relying solely on ad spend.',
      },
      {
        num: '06',
        title: 'Acquisition Economics Review',
        description:
          'Compare customer acquisition cost against average order margin before increasing spend or adding new regions.',
      },
    ],
    beforeAfter: {
      tag: 'Marketing clarity',
      title: 'Measure paying customers, not vanity clicks',
      beforeTitle: 'Before · Unverified ad spend',
      beforeItems: [
        'Agencies report impressions and click counts without linking them to sales.',
        'All traffic lands on one generic page with low enquiry quality.',
        'Budget increases happen blindly even when lead-to-order conversion drops.',
      ],
      afterTitle: 'After · Closed-loop growth',
      afterItems: [
        'Every campaign tracks cost per qualified lead and confirmed customer.',
        'Focused landing pages match the buyer’s exact route, product, or city.',
        'Weekly economics reviews identify poor-fit terms before scaling spend.',
      ],
    },
    stepsTitle: 'How it works',
    steps: [
      {
        num: '01',
        title: 'Reach the right searches',
        description:
          'Group search terms by intent, city and service. Give each campaign a landing page that answers the customer’s question.',
      },
      {
        num: '02',
        title: 'Track real enquiries',
        description:
          'Plan GA4 and Tag Manager events for calls, forms and bookings. Separate a button click from a confirmed sale.',
      },
      {
        num: '03',
        title: 'Review the economics',
        description:
          'Compare acquisition cost with the margin a new customer brings in. Investigate poor lead quality before increasing spend.',
      },
    ],
    faqs: [
      {
        question: 'Do these figures represent a client campaign?',
        answer:
          'No. The example shows the calculation. Real performance depends on your market, budget, offer and follow-up.',
      },
      {
        question: 'What should I bring to the first call?',
        answer:
          'One typical transaction, a blank form or report, and the question you need answered. Please remove personal and confidential data.',
      },
      {
        question: 'Do you set up Google Analytics and conversion tracking too?',
        answer:
          'Yes. Measurement comes before ad scaling—we configure GA4, Google Tag Manager, and form/call attribution alongside your landing pages.',
      },
      {
        question: 'Can we start with one city or service line first?',
        answer:
          'Yes. Starting with your highest-margin service or core city lets us verify lead quality and unit economics before expanding.',
      },
    ],
  },
};

export const INDUSTRIES_USE_CASES = [
  {
    num: '01',
    title: 'Taxi fleets',
    description:
      'Which vehicle earned the most after fuel and driver pay? Link trips to direct costs and collections.',
    cta: 'Explore LogKaro',
    href: 'https://logkaro.com',
  },
  {
    num: '02',
    title: 'Manufacturing',
    description:
      'What did each finished unit cost? Divide batch cost by accepted output after rejects.',
    cta: 'Explore owner reports',
    to: '/reports',
  },
  {
    num: '03',
    title: 'Wholesale trading',
    description:
      'Which products earn a healthy margin after returns? Connect credit notes to the original sales.',
    cta: 'Explore owner reports',
    to: '/reports',
  },
  {
    num: '04',
    title: 'School transport',
    description:
      'Which routes have seats available? Compare assigned students against vehicle capacity by shift.',
    cta: 'Explore custom software',
    to: '/software',
  },
  {
    num: '05',
    title: 'Workshops',
    description:
      'Which jobs are waiting on parts? Route low-stock alerts to purchasing before promising a delivery date.',
    cta: 'Explore automation & APIs',
    to: '/automation',
  },
  {
    num: '06',
    title: 'Travel services',
    description:
      'Which search campaigns lead to confirmed bookings? Match enquiry sources with paid trips.',
    cta: 'Explore digital growth',
    to: '/growth',
  },
];

export const REPORT_EXAMPLES = [
  {
    id: 'taxi',
    tabLabel: 'Taxi fleet',
    copy: 'This LogKaro example brings bookings, trips and expenses together. See what one vehicle contributes before fixed costs, even when a customer still owes you money.',
    title: 'What did Car 07 contribute today?',
    rows: [
      { label: 'Trip revenue', value: 6500 },
      { label: 'Fuel', value: -1500 },
      { label: 'Driver pay', value: -1200 },
      { label: 'Other trip costs', value: -300 },
      { label: 'Trip contribution', value: 3500, highlight: true },
    ],
  },
  {
    id: 'factory',
    tabLabel: 'Factory',
    copy: 'Your team records materials, labour and the number of units that pass inspection. You see what each saleable unit costs to produce.',
    title: 'What did this batch cost per unit?',
    rows: [
      { label: 'Materials', value: 60000 },
      { label: 'Labour', value: 18000 },
      { label: 'Factory overhead', value: 12000 },
      { label: 'Saleable units', value: '750', isCount: true },
      { label: 'Cost per unit', value: 120, highlight: true },
    ],
  },
  {
    id: 'trading',
    tabLabel: 'Trading',
    copy: 'Your team enters sales, returns and stock movements. You see how much gross profit remains after accounting for the cost of the goods sold.',
    title: 'What was today’s gross profit?',
    rows: [
      { label: 'Sales before returns', value: 150000 },
      { label: 'Sales returns', value: -10000 },
      { label: 'Cost of goods sold', value: -105000 },
      { label: 'Gross profit', value: 35000, highlight: true },
    ],
  },
];

export const WORK_PROJECTS = [
  {
    id: 'unnati',
    type: 'Software',
    tag: 'Our first custom software client',
    title: 'Unnati Arts',
    industry: 'Marble & Stone Manufacturing',
    builtSummary:
      'Custom ERP built from enquiry and quotation to piece-level factory tracking, mobile approvals, dispatch challans, vendor/cash ledgers, and instant team alerts.',
    highlights: [
      'Enquiry & Quotation',
      'Piece-level Production',
      'Dispatch Challans',
      'Vendor & Cash Ledger',
      'Mobile PWA',
    ],
    description:
      'Every business on our Road to 100 has a name. We’re proud that Unnati Arts is the first. Thank you for choosing Handmath.',
    linkLabel: 'Read the founder’s letter',
    to: '/founder#letter',
    isFirstClient: true,
  },
  {
    id: 'logkaro',
    type: 'Software',
    tag: 'Fleet management · In development',
    title: 'LogKaro',
    description:
      'A booking changes hands between dispatch, the driver and billing. LogKaro connects the trip details so the owner can trace a balance back to its source.',
    behindWorkflow:
      'A ₹4,800 fare with ₹3,000 received leaves ₹1,800 due. In this example the trip can close while collection remains open.',
    ctaLabel: 'Visit LogKaro',
    href: 'https://logkaro.com',
    secondaryCtaLabel: 'Login to LogKaro',
    secondaryHref: 'https://logkaro.com/login',
    mock: {
      badge: 'CONCEPT PREVIEW · SAMPLE DATA',
      titlePrefix: 'LogKaro',
      titleAccent: '/ Trip 024',
      subtitle: 'Pickup · 07:30 · Car 07',
      rows: [
        { label: 'Trip fare', value: '₹4,800' },
        { label: 'Collected', value: '₹3,000' },
        { label: 'Balance due', value: '₹1,800', accent: true },
      ],
    },
  },
  {
    id: 'auto',
    type: 'Software',
    tag: 'Internal operations · Prototype',
    title: 'Auto',
    description:
      'An internal system for managing autos, drivers, batteries, platform accounts and settlements. Staff manage daily duties without requiring drivers to log in.',
    behindWorkflow:
      'With ₹1,500 of earnings and a 50% share, the company has ₹750. After a ₹120 meal allowance, ₹630 remains before other expenses. Any payment shortfall stays against the driver.',
    ctaLabel: 'Try an owner report',
    to: '/reports',
    mock: {
      badge: 'CONCEPT PREVIEW · SAMPLE DATA',
      titlePrefix: 'Auto',
      titleAccent: '/ Duty 08',
      subtitle: 'Auto 04 · End of shift',
      tone: 'emerald',
      rows: [
        { label: 'Trip earnings', value: '₹1,500' },
        { label: 'Company share · 50%', value: '₹750' },
        { label: 'Meal allowance', value: '−₹120' },
        { label: 'After meals', value: '₹630', accent: true },
      ],
    },
  },
  {
    id: 'yatree',
    type: 'Websites',
    tag: 'Travel website · Digital growth',
    title: 'Yatree Destination',
    description:
      'A traveller searches for a route, reviews the journey and requests a car. The website connects route discovery to a booking enquiry.',
    behindWorkflow:
      'A useful measurement plan tracks the route viewed, the enquiry source and whether the sales team confirmed a booking. This helps distinguish enquiries from actual trips.',
    ctaLabel: 'Visit Yatree',
    href: 'https://yatreedestination.com',
    mock: {
      badge: 'WEBSITE CONCEPT · PLACEHOLDER PHOTO',
      titlePrefix: 'Yatree Destination',
      image: '/media/fleet.webp',
      imageAlt: 'Taxis ready for departure',
      caption: 'Plan your outstation trip',
      tone: 'amber',
      rows: [{ label: 'Ahmedabad → Jaipur', value: 'One way', accent: true }],
    },
  },
];

export const BUILD_SECTORS = [
  { name: 'Transport', suggestedQuestion: 'What did each vehicle contribute today?' },
  { name: 'Manufacturing', suggestedQuestion: 'What did each saleable unit cost?' },
  { name: 'Trading', suggestedQuestion: 'How much gross profit did each product earn?' },
  { name: 'Travel', suggestedQuestion: 'Which routes converted into bookings?' },
  { name: 'Services', suggestedQuestion: 'Which invoices are overdue?' },
  { name: 'Other', suggestedQuestion: 'What is still outstanding today?' },
];

export const BUILD_MODULES = [
  { value: 'Enquiries and sales', defaultChecked: true },
  { value: 'Orders and dispatch', defaultChecked: false },
  { value: 'Stock and purchasing', defaultChecked: false },
  { value: 'Billing and collections', defaultChecked: true },
  { value: 'Staff and duties', defaultChecked: false },
  { value: 'Approvals and alerts', defaultChecked: false },
  { value: 'External integrations', defaultChecked: false },
];

export const CONTACT_SERVICES = [
  'Free startup support',
  'Custom software',
  'Automation & APIs',
  'Websites & UI/UX',
  'Digital growth',
  'LogKaro',
  'Owner reports',
  'Other',
];
