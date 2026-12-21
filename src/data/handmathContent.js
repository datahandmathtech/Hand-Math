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
    to: '/logkaro',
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
    to: '/logkaro',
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
    ctaLabel: 'Explore LogKaro',
    to: '/logkaro',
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
