import orbitHrShot from '../assets/projects/orbithr.webp'
import balajiOneShot from '../assets/projects/balajione.webp'
import invoiceShot from '../assets/projects/balajione-invoice.webp'

export type Project = {
  title: string
  date?: string
  /** Short tags shown on cards: tech stack, or product category for live products. */
  stack: string[]
  summary: string
  features: string[]
  accent: string
  /** Live site, shown as "Visit live site". */
  url?: string
  /** Screenshot shown on the card and in the dialog. */
  image?: string
}

export const identity = {
  name: 'Pratap Kumar Das',
  label: 'Developer · Entrepreneur · Solution Builder',
  headline: 'Building practical software solutions for real-world problems.',
  statement: 'I build software, understand business problems, and turn ideas into practical digital solutions.',
  location: 'Bhubaneswar, Odisha, India',
  phone: '+91 93485 32113',
  phoneHref: 'tel:+919348532113',
  email: 'pratapkudas111@gmail.com',
  emailHref: 'mailto:pratapkudas111@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pratap-kumar-das-08a5a7252',
  github: 'https://github.com/pratap-ku-das',
  resume: '/Pratap-Kumar-Das-Resume.pdf',
}

export const profileCards = [
  { index: '01', title: 'Software Developer', text: 'Building reliable software with a foundation in Java, SQL, modern web technologies, and hands-on development practice.' },
  { index: '02', title: 'Web Application Builder', text: 'Designing responsive interfaces and full-stack web experiences that turn requirements into usable products.' },
  { index: '03', title: 'Digital Transformation', text: 'Connecting operational knowledge with digital workflows, especially across solar operations and ERP thinking.' },
  { index: '04', title: 'Entrepreneur', text: 'Building BalajiOne Enterprises as a focused technology venture for software, web, AI-powered products, and business solutions.' },
]

export const ventureNodes = ['Software', 'Web apps', 'AI-powered products', 'Digital transformation', 'Business technology']

// Newest first: current roles, then past roles by end date.
export const experience = [
  {
    period: 'JUL 2026 — PRESENT', role: 'Founder', company: 'BalajiOne Enterprises',
    detail: 'Building a technology venture focused on innovative software, custom web applications, AI-powered products, and digital transformation services.',
  },
  {
    period: 'JUN 2025 — PRESENT', role: 'Head of Operations & Website Coordinator', company: 'SolarBee',
    detail: 'Connects solar business operations with web requirements; maintains service, pricing, contact, and franchise content using HTML, CSS, JavaScript, and Git.',
  },
  {
    period: 'MAY — AUG 2026', role: 'Software Engineer Intern', company: 'Veteran Ventures & Services Pvt. Ltd.',
    detail: 'Worked in a development team environment across application building, testing, maintenance, and real-world engineering practice.',
  },
  {
    period: 'JUL 2025 — APR 2026', role: 'Operation Executive', company: 'Pragati Ecosolar',
    detail: 'Built practical context in solar operations and the business workflows that surround service delivery.',
  },
  {
    period: 'OCT 2025', role: 'Frontend Development Intern', company: 'CodeAlpha',
    detail: 'Practised responsive interface development with HTML, CSS, and JavaScript in a virtual internship.',
  },
  {
    period: '2023 — 2024', role: 'Supervisor', company: 'Think Caffe Cultural Pvt. Ltd.',
    detail: 'Managed daily operations, coordinated teams, and resolved conflicts under pressure, improving customer retention and satisfaction by 15%.',
  },
]

// Shipped BalajiOne products, shown first with screenshots and live links.
export const liveProducts: Project[] = [
  {
    title: 'OrbitHR', url: 'https://hr.balajione.dev', image: orbitHrShot, accent: '#a78bfa',
    stack: ['HRMS', 'Payroll', 'Attendance'],
    summary: 'The people platform for modern India: one workspace for people, payroll, time, talent, and every moment in between.',
    features: [
      'Team dashboard with headcount, attendance, and engagement at a glance',
      'Payroll runs with disbursement tracking',
      'Attendance and leave requests with instant approvals',
      'Onboarding for new teammates',
      'Self-serve sign-up with a 14-day free trial',
    ],
  },
  {
    title: 'BalajiOne Invoice', url: 'https://invoice.balajione.dev', image: invoiceShot, accent: '#818cf8',
    stack: ['GST billing', 'Inventory', 'Android'],
    summary: 'A billing suite for Indian businesses: GST-compliant invoices in seconds, with taxes auto-calculated by state code.',
    features: [
      'GST-compliant invoicing with AI-assisted billing',
      'Live inventory tracking across multiple branches',
      'Auto-generated UPI payment QR codes',
      'Thermal POS receipt printing',
      'Android app and public API docs',
    ],
  },
  {
    title: 'BalajiOne', url: 'https://balajione.dev', image: balajiOneShot, accent: '#c6ff3d',
    stack: ['Studio website', 'AI', 'Product design'],
    summary: 'The home of BalajiOne Enterprises, an independent Indian digital product studio bringing strategy, design, AI, and engineering together.',
    features: [
      'Work, expertise, process, and studio sections',
      'Site-wide search with a ⌘K shortcut',
      'Built-in chat assistant',
      'Bold editorial design system',
    ],
  },
]

export const projects: Project[] = [
  {
    title: 'SolarOps ERP', stack: ['React', 'Node.js', 'PostgreSQL'], accent: '#86e6c4',
    summary: 'A system designed around the operational reality of solar project lifecycles.',
    features: ['Centralizes solar project lifecycles', 'Addresses operational bottlenecks', 'Automates financial tracking'],
  },
  {
    title: 'Invoice Management', stack: ['React', 'Tailwind CSS'], accent: '#a5b4fc',
    summary: 'A responsive workflow for accurate business invoicing and financial tracking.',
    features: ['Streamlined invoicing workflow', 'Responsive interface', 'Financial tracking support'],
  },
  {
    title: 'Age Calculator', date: 'Aug 2025', stack: ['HTML', 'CSS', 'JavaScript'], accent: '#f4ca8b',
    summary: 'An interactive web app that calculates precise age in years, months, and days.',
    features: ['Precise date calculation', 'Responsive UI', 'Clear output states'],
  },
  {
    title: 'Simple Calculator', stack: ['HTML', 'CSS', 'JavaScript'], accent: '#e6a0ba',
    summary: 'A clean calculator experience for everyday arithmetic.',
    features: ['Core arithmetic operations', 'Input validation', 'Clean user interface'],
  },
  {
    title: 'Image Gallery', stack: ['HTML', 'CSS', 'JavaScript'], accent: '#84c7f4',
    summary: 'A responsive image collection with an interactive viewing experience.',
    features: ['Responsive grid layout', 'Interactive image display', 'Device-friendly design'],
  },
  {
    title: 'Personal Portfolio', stack: ['HTML', 'CSS', 'JavaScript'], accent: '#c5a3ff',
    summary: 'A deployed portfolio focused on clear navigation and responsive presentation.',
    features: ['Project and skill showcase', 'Responsive layout', 'User-friendly navigation'],
  },
]

export const skillGroups = [
  { title: 'Core', items: ['Java Core', 'Python', 'SQL', 'HTML5', 'CSS', 'JavaScript'] },
  { title: 'Web', items: ['React', 'Next.js', 'Node.js', 'Express.js', 'Web application development', 'MERN stack development'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'AI tools'] },
  { title: 'Domain', items: ['Solar ERP', 'Digital transformation', 'Business operations', 'UI/UX design'] },
]

export const education = [
  { years: '2024 — AUG 2026', degree: 'Master of Computer Applications', school: 'Regional College of Management', place: 'Bhubaneswar, Odisha', meta: 'GPA 9.1 / 10' },
  { years: '2020 — 2024', degree: 'B.Sc. Mathematics', school: 'Berhampur University', place: 'Berhampur, Odisha', meta: 'GPA 7.0 / 10' },
  { years: '2018 — 2020', degree: '+2 / Higher Secondary', school: 'Khemundi College, Digapahandi', place: 'Odisha' },
]

export const certifications = [
  { name: 'Java OOPS', issuer: 'SkillUp', date: 'June 2025', text: 'Industry-relevant object-oriented programming concepts for software development.' },
  { name: 'Power BI Workshop', issuer: 'SkillUp', date: '', text: 'Power BI workshop by SkillUp.' },
]

export const interests = ['Art', 'Chess', 'Travel', 'Dance', 'eSports']
