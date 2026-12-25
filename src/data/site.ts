export const brand = {
  name: 'NN BILL',
  headline: ['ONE PLATFORM.', 'EVERY BUSINESS.'],
  tagline: 'Built around your business, not the other way around.',
  philosophy: "The software should adapt to the business. The business shouldn't have to adapt to the software.",
  description:
    'An adaptive business management platform designed to support different businesses through configurable tools, workflows and experiences.',
  email: 'hello@nnbill.com',
  emailNote: 'Placeholder — connect your real address',
  instagram: 'https://instagram.com/nnbill',
  instagramNote: 'Placeholder — replace with your real profile',
  formEndpoint: '', // e.g. 'https://your-project.supabase.co/rest/v1/leads' — wire when backend is ready
}

export const navLinks = [
  { label: 'Product', href: '#product' },
  { label: 'Features', href: '#features' },
  { label: 'Industries', href: '#industries' },
  { label: 'Vision', href: '#vision' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
]

export type IndustryKey = 'restaurant' | 'retail' | 'grocery' | 'salon' | 'services'

export const industries: { key: IndustryKey; label: string; short: string }[] = [
  { key: 'restaurant', label: 'Restaurant', short: 'Orders, tables & billing' },
  { key: 'retail', label: 'Retail', short: 'Products, stock & sales' },
  { key: 'grocery', label: 'Grocery', short: 'Quantities & quick billing' },
  { key: 'salon', label: 'Salon', short: 'Appointments & services' },
  { key: 'services', label: 'Services', short: 'Clients & invoicing' },
]

export const industryShowcase = [
  { key: 'restaurant', label: 'Restaurants & cafes', desc: 'Orders, menus, tables and billing in one flow.' },
  { key: 'retail', label: 'Retail shops', desc: 'Products, checkout and sales — clearly connected.' },
  { key: 'grocery', label: 'Grocery stores', desc: 'Fast billing, quantities and everyday stock.' },
  { key: 'fashion', label: 'Fashion & clothing', desc: 'Sizes, variants and seasonal inventory.' },
  { key: 'salon', label: 'Salons & wellness', desc: 'Appointments, services and loyal clients.' },
  { key: 'electronics', label: 'Electronics stores', desc: 'High-value items, warranties and stock.' },
  { key: 'services', label: 'Service businesses', desc: 'Quotes, invoices and client relationships.' },
  { key: 'other', label: 'Other businesses', desc: 'A flexible foundation built to adapt.' },
] as const

export const features = [
  {
    num: '01',
    title: 'Smart Billing',
    desc: 'Create clear, professional bills in moments. Designed to keep checkout fast and your records accurate.',
    tag: 'Core concept',
  },
  {
    num: '02',
    title: 'Inventory Management',
    desc: 'Know what you have, what’s moving and what needs attention — without spreadsheets holding it together.',
    tag: 'Planned',
  },
  {
    num: '03',
    title: 'Customer Management',
    desc: 'Keep the people behind every sale close. Understand relationships, not just transactions.',
    tag: 'Planned',
  },
  {
    num: '04',
    title: 'Expense Tracking',
    desc: 'See where money goes as clearly as where it comes from. A calmer view of your business health.',
    tag: 'Planned',
  },
  {
    num: '05',
    title: 'Business Analytics',
    desc: 'Turn daily activity into decisions. Simple insights that help you steer with confidence.',
    tag: 'Planned',
  },
  {
    num: '06',
    title: 'Invoice Management',
    desc: 'From draft to paid — invoices that look professional and stay organized.',
    tag: 'Core concept',
  },
  {
    num: '07',
    title: 'Team Management',
    desc: 'Bring your people in with the right access. Built for businesses that grow beyond one person.',
    tag: 'Planned',
  },
  {
    num: '08',
    title: 'Business Customization',
    desc: 'Shape the workspace around how you actually work. Because your workflow isn’t generic.',
    tag: 'Core vision',
  },
]

export const pricing = [
  {
    name: 'Free',
    price: 'Planned',
    note: 'Launching soon',
    desc: 'For getting started with the essentials.',
    items: ['Basic billing', 'Business profile', 'Basic invoice management'],
    highlight: false,
  },
  {
    name: 'Pro',
    price: 'Planned',
    note: 'Launching soon',
    desc: 'For businesses ready to run smarter.',
    items: ['Advanced billing', 'Inventory tools', 'Customer management', 'Business insights'],
    highlight: true,
  },
  {
    name: 'Business',
    price: 'Planned',
    note: 'Launching soon',
    desc: 'For teams and growing operations.',
    items: ['Multiple users', 'Advanced management', 'Expanded business tools', 'Priority direction'],
    highlight: false,
  },
]

export const partners = [
  { name: 'DMart', logo: '/partners/dmart.svg' },
  { name: 'Reliance', logo: '/partners/reliance.svg' },
  { name: 'Vishal Mart', logo: '/partners/vishalmart.svg' },
  { name: 'Bawarchi', logo: '/partners/bawarchi.svg' },
  { name: 'Café Coffee Day', logo: '/partners/cafe-coffee-day.svg' },
  { name: "Haldiram's", logo: '/partners/haldirams.svg' },
  { name: 'Blue Tokai Coffee', logo: '/partners/blue-tokai.svg' },
  { name: "Domino's", logo: '/partners/dominos.svg' },
  { name: 'Barbeque Nation', logo: '/partners/barbeque-nation.svg' },
  { name: 'Swiggy', logo: '/partners/swiggy.svg' },
  { name: 'Zomato', logo: '/partners/zomato.svg' },
  { name: 'bigbasket', logo: '/partners/bigbasket.svg' },
  { name: 'Saravana Bhavan', logo: '/partners/saravana-bhavan.svg' },
  { name: 'Third Wave Coffee', logo: '/partners/third-wave-coffee.svg' },
]

export const faqs = [
  {
    q: 'What is NN Bill?',
    a: 'NN Bill is an adaptive business management platform being designed to support different kinds of businesses through configurable tools, workflows and experiences. It’s built around the idea that software should fit the business — not the other way around.',
  },
  {
    q: 'Which businesses is it designed for?',
    a: 'NN Bill is being shaped for a wide range of businesses — including restaurants, retail, grocery, salons, service providers and more. The goal is one flexible platform that can adapt to different ways of working.',
  },
  {
    q: 'Is NN Bill available yet?',
    a: 'Not yet. NN Bill is currently in development. This website shares the product vision and direction. You can join the early access list to follow the journey.',
  },
  {
    q: 'Will it support mobile devices?',
    a: 'Yes — the experience is being designed to work beautifully across desktop, tablet and mobile so you can stay connected to your business wherever you are.',
  },
  {
    q: 'Will there be a free plan?',
    a: 'A free plan is planned. Final pricing and plan details will be confirmed closer to launch.',
  },
  {
    q: 'Can businesses customize their workspace?',
    a: 'That’s at the heart of NN Bill. The vision is a configurable workspace where modules and workflows can be shaped around how your business actually operates.',
  },
  {
    q: 'Where will NN Bill be available?',
    a: 'NN Bill is being built with a global audience in mind. Availability details will be shared as we get closer to launch.',
  },
]
