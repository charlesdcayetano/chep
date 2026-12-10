export type Project = {
  index: string
  name: string
  fullName?: string
  category: string
  description: string
  technologies: string[]
  repo?: string
  live?: string
  image?: string
  screenshots?: string[]
  status?: string
  focus?: string[]
  note?: string
  badge?: string
  featuredCaseStudy?: boolean
}

export const projects: Project[] = [
  {
    index: '01',
    name: 'LinkCoop',
    fullName: 'Multi-Tenant Cooperative Financial & Operations Management Platform',
    category: 'Cooperative Financial & Billing',
    description:
      'Multi-tenant cooperative financial, ISP billing, and operations management platform with Spatie RBAC, automated member loan ledgers, QR Ph payment reconciliation, and real-time subscriber provisioning.',
    image: '/images/projects/linkcoop.png',
    screenshots: ['/images/projects/linkcoop.png'],
    live: 'https://linkcoop.site',
    status: 'In Active Production',
    technologies: ['Laravel 11', 'PHP 8.2', 'MySQL', 'Spatie RBAC', 'Tailwind CSS', 'QR Ph'],
    focus: [
      'Multi-tenant cooperative operations & Spatie RBAC',
      'Automated loan ledgers & amortization schedules',
      'QR Ph payment reconciliation & official receipting',
      'Cable & fiber subscriber billing cycles',
      'Branch-level financial audit trails',
      'Real-time account status & analytics',
    ],
    note: 'Live production platform at linkcoop.site powering cooperative financial and subscriber operations.',
    badge: 'linkcoop.site',
    featuredCaseStudy: true,
  },
  {
    index: '02',
    name: 'Dahonari',
    fullName: 'Paperless Lesson Plan Submission & Digital Review System',
    category: 'Academic & EdTech System',
    description:
      'Paperless lesson plan management system featuring 24/7 Word (.docx) file uploads, automated weekly Friday 5:00 PM cut-off timeliness tagging (Advance, On Time, Late), standardized file naming validation, and a multi-stage digital review workflow (Submitted → Opened → Checked) with full audit trails.',
    image: '/images/projects/dahonari.jpg',
    screenshots: ['/images/projects/dahonari.jpg'],
    status: 'All Systems Operational',
    technologies: ['Laravel 11', 'PHP 8.2', 'MySQL', 'Tailwind CSS', 'JavaScript'],
    focus: [
      '100% paperless .docx lesson plan submission portal',
      'Dual Status Engine: Advance (3+ days), On Time & Late auto-tagging',
      'Weekly Friday 5:00 PM cut-off cycle engine',
      'Digital review flow (Submitted → Opened → Checked)',
      'Standardized LP_G[Grade]_[Section]_[Subject]_W[Week]_[LastName].docx validation',
      'Full submission & review transparency audit trail',
    ],
    note: 'Paperless lesson plan workflow and digital review engine.',
    badge: 'EdTech · Paperless',
    featuredCaseStudy: true,
  },
  {
    index: '03',
    name: 'Chep Store',
    fullName: 'Store & POS Suite for Sari-Sari Stores, Minimarts & Local Merchants (chepstore.ph)',
    category: 'SaaS & Retail Operations',
    description:
      'All-in-one digital store management and POS suite with 34 store modules for sari-sari stores, minimarts, and local merchants on PC and mobile (PWA). Automates counter sales, FIFO batch expiry tracking, suki utang/partial-pay ledgers, GCash/Maya/E-Load float accounting, 4-digit Owner PIN Lock, delivery truck road POS, and 58mm/80mm thermal receipt printing.',
    image: '/images/projects/chep-store.jpg',
    screenshots: ['/images/projects/chep-store.jpg'],
    status: 'All Systems Operational',
    technologies: ['Laravel 11', 'PHP 8.2', 'MySQL', 'Tailwind CSS', 'JavaScript'],
    focus: [
      '34 store modules: Counter POS, Sukli & real-time profit calculator',
      'FIFO oldest-expiry-first inventory deduction & low-stock alerts',
      'Suki Utang Ledger with partial cash/GCash payments & credit limits',
      'Separate GCash, Maya & E-Load float + Cash Vault reconciliation',
      '4-digit Owner PIN Lock & multi-staff cashier accounts (PWA)',
      'Delivery Trucks road POS, barcode scanner & 58mm/80mm thermal receipts',
    ],
    note: 'Independent store management and POS platform built for Filipino local merchants (chepstore.ph).',
    badge: 'chepstore.ph · 34 Modules',
    featuredCaseStudy: true,
  },
  {
    index: '04',
    name: 'Chep HRMS',
    fullName: 'Multi-Branch Cooperative Human Capital & Statutory Payroll System',
    category: 'Enterprise HR & Payroll Operations',
    description:
      'Centralized multi-branch HRIS and statutory payroll platform engineered for cooperative operations across Panitan, Pres. Roxas, Pontevedra, Dao, Roxas, and Maayon. Unifies 201 staff masterfiles, branch-isolated RBAC, DTR/attendance, DOLE/SSS/PhilHealth/Pag-IBIG & TRAIN Law payroll calculations, 13th-month compliance, coop loans, and employee self-service approvals.',
    image: '/images/projects/chep-hrms.jpg',
    screenshots: ['/images/projects/chep-hrms.jpg'],
    status: 'All Systems Operational',
    technologies: ['Laravel 11', 'PHP 8.2', 'MySQL', 'Tailwind CSS', 'JavaScript'],
    focus: [
      'Multi-branch Executive HR Dashboard (Panitan, Pres. Roxas, Pontevedra, Dao, Roxas, Maayon)',
      'Branch-isolated RBAC (Super Admin, Branch Admin, Employee Self-Service)',
      'DOLE, SSS, PhilHealth, Pag-IBIG & TRAIN Law statutory payroll engine',
      'DTR, Attendance, Leave, Overtime, Undertime & Official Business workflows',
      '201 Document Vault, Memos, 13th-Month Compliance & Coop Loans integration',
      'Organization Units, Cost Centers, Positions & Recruitment tracking',
    ],
    note: 'Multi-branch Cooperative Human Capital & Payroll Engine.',
    badge: 'Multi-Branch HRMS',
    featuredCaseStudy: true,
  },
  {
    index: '05',
    name: 'PVDCI IP Tracker',
    fullName: 'Subscriber & Modem NOC Intelligence System',
    category: 'Network Operations & NOC',
    description:
      'Instant modem IP-to-subscriber intelligence platform for Network Operations Center (NOC) teams. Supports 32-bit indexed IPv4, CIDR (/24) subnet, MAC address, and serial lookups, visual 254-host NAP subnet maps, connection status tracking, and automatic IP reassignment audit history.',
    image: '/images/projects/iptracker.png',
    screenshots: ['/images/projects/iptracker.png'],
    status: 'All Systems Operational',
    technologies: ['Laravel 11', 'React', 'TypeScript', 'MySQL', 'Tailwind CSS'],
    focus: [
      '32-bit indexed IPv4, CIDR (/24), MAC & serial sub-millisecond search',
      'Visual 254-host subnet map across NAP boxes & distribution blocks',
      'Automatic IP reassignment & historical owner audit trail',
      'Active, Inactive, Suspended & Disconnected subscriber status tracking',
      'Centralized NOC operator directory by barangay, landmark & install date',
    ],
    note: 'Subscriber & Modem NOC IP Tracking System.',
    badge: 'NOC · IPv4 Intelligence',
    featuredCaseStudy: true,
  },
  {
    index: '04',
    name: 'Cheap Resume',
    fullName: 'Real-Time Split-Screen ATS-Friendly Resume Builder SaaS',
    category: 'SaaS Application',
    description:
      'Real-time split-screen ATS-friendly resume builder SaaS built with Laravel 11, Vue 3, and Inertia.js. Features live document preview, dynamic section reordering, instant PDF compilation, and shareable web profiles.',
    image: '/images/projects/cheapresume.png',
    screenshots: ['/images/projects/cheapresume.png'],
    status: 'Open Source SaaS',
    technologies: ['Laravel 11', 'Vue 3', 'Inertia.js', 'Tailwind CSS', 'MySQL'],
    repo: 'https://github.com/charlesdcayetano/cheapresume',
    badge: 'SaaS / Vue 3',
    featuredCaseStudy: true,
    focus: [
      'Real-time split-screen Vue 3 + Inertia.js preview',
      'ATS-friendly structured typography & layout',
      'Dynamic drag-and-drop section reordering',
      'High-resolution PDF compilation & export',
      'Shareable public resume URLs',
    ],
  },
  {
    index: '05',
    name: 'Chep-POS',
    fullName: 'Full-Screen POS & Inventory Management System for Retail & Sari-Sari Stores',
    category: 'Retail POS & Inventory',
    description:
      'Full-screen Point-of-Sale (POS) and real-time inventory management system engineered for retail shops and neighborhood sari-sari stores. Supports barcode scanning, fast keyboard checkout, low-stock alerts, and daily shift cash-drawer reconciliation.',
    image: '/images/projects/cbms.webp',
    screenshots: ['/images/projects/cbms.webp'],
    status: 'Retail POS System',
    technologies: ['Laravel 11', 'Vue 3', 'Tailwind CSS', 'MySQL', 'TypeScript'],
    repo: 'https://github.com/charlesdcayetano',
    badge: 'Retail POS',
    featuredCaseStudy: true,
    focus: [
      'Full-screen touch & keyboard-first cashier terminal',
      'Real-time SKU stock deduction & low-stock alerts',
      'Sari-sari & retail unit/bundle pricing engine',
      'Daily sales ledger & shift cash reconciliation',
      'Receipt printing & digital transaction history',
    ],
  },
  {
    index: '06',
    name: 'CSAS',
    fullName: 'Chep Smart Academic System',
    category: 'Academic Management',
    description:
      'Full-featured academic management platform built to centralize school administration. Automates student enrollment workflows, faculty class assignments, semester scheduling, grade recording, and scholastic transcript generation.',
    image: '/images/projects/csas.webp',
    screenshots: ['/images/projects/csas.webp'],
    status: 'Academic Platform',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    repo: 'https://github.com/charlesdcayetano/csas',
    badge: 'Full-Stack',
    focus: [
      'Student admission & enrollment',
      'Grading & academic evaluation',
      'Faculty loading & subject allocation',
      'Classroom & section scheduling',
      'Permanent scholastic records',
    ],
  },
  {
    index: '08',
    name: 'MediCore',
    fullName: 'Clinical EHR & Hospital Operations Platform',
    category: 'Healthcare Management',
    description:
      'Clinical operations and medical records platform designed to modernize healthcare workflows. Handles digital patient health records (EHR), physician appointment scheduling, triage queues, and pharmacy inventory management.',
    image: '/images/projects/medicore.webp',
    screenshots: ['/images/projects/medicore.webp'],
    status: 'Clinical EHR System',
    technologies: ['Laravel', 'PHP', 'MySQL', 'REST APIs', 'Bootstrap'],
    repo: 'https://github.com/charlesdcayetano/medicore',
    badge: 'HealthTech',
    focus: [
      'Electronic health records (EHR)',
      'Pharmacy inventory & dispensing',
      'Appointment scheduling & triage queues',
      'Physician availability management',
      'Patient treatment history logs',
    ],
  },
  {
    index: '09',
    name: 'Byahe Ta',
    fullName: 'Western Visayas Commuter & Transit Navigation Utility',
    category: 'Transit & Travel',
    description:
      'Interactive transit and commuter navigation utility for Western Visayas. Helps commuters check inter-city route details, estimated fare calculations, terminal locations, and scheduled departure times with Leaflet map visualization.',
    image: '/images/projects/byahe-ta.webp',
    screenshots: ['/images/projects/byahe-ta.webp'],
    technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Leaflet'],
    repo: 'https://github.com/charlesdcayetano/byahe-ta',
    badge: 'Geo / Transit',
    focus: [
      'Route discovery & Leaflet mapping',
      'Dynamic fare estimation',
      'Bus & van terminal directory',
      'Departure schedule tracking',
    ],
  },
  {
    index: '10',
    name: 'Barangay TAS',
    fullName: 'Barangay Timpas Appointment System',
    category: 'Public Service / GovTech',
    description:
      'Digital public service and appointment portal built for local government units. Enables residents to request barangay certificates, schedule in-person appointments, track application progress in real-time, and minimize civic office wait times.',
    image: '/images/projects/brgytas.png',
    screenshots: ['/images/projects/brgytas.png'],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    repo: 'https://github.com/charlesdcayetano/barangay-timpas-appointment',
    live: 'https://barangay-timpas-appointment.vercel.app/',
    badge: 'GovTech',
    focus: [
      'Online clearance & certificate requests',
      'Automated appointment scheduling',
      'Real-time application tracking',
      'Constituent registry & records',
    ],
  },
]
