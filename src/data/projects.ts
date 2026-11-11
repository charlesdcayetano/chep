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
}

export const projects: Project[] = [
  {
    index: '01',
    name: 'LinkCoop',
    fullName: 'Cable Internet & Billing Management System',
    category: 'ISP & Billing System',
    description:
      'Comprehensive cable internet subscription and billing management platform developed for PVDCI Coop. Streamlines subscriber account registration, internet plan provisioning, automated monthly billing cycles, payment collection with official receipting, and real-time connectivity status tracking.',
    image: '/images/projects/linkcoop.png',
    screenshots: ['/images/projects/linkcoop.png'],
    live: 'https://linkcoop.site',
    status: 'In Active Production',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'JavaScript'],
    focus: [
      'Subscriber account management',
      'Cable & internet plan provisioning',
      'Automated monthly billing & invoicing',
      'Payment collection & receipting',
      'Account disconnection & status tracking',
      'Administrative analytics & reports',
    ],
    note: 'Active production system built for PVDCI Coop to power cooperative cable internet services.',
    badge: 'Linkcoop.site',
  },
  {
    index: '02',
    name: 'Hulamverde',
    fullName: 'Loan Management & Billing System',
    category: 'Financial & Lending Management',
    description:
      'End-to-end loan management and billing system developed for PVDCI Coop. Automates member loan applications, credit approval workflows, amortization scheduling, interest and penalty computations, payment tracking, and ledger accounting.',
    image: '/images/projects/hulamverde.png',
    screenshots: ['/images/projects/hulamverde.png'],
    status: 'In Active Production',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'JavaScript'],
    focus: [
      'Member loan applications & approval',
      'Automated amortization schedules',
      'Interest, penalty & balance computation',
      'Payment collection & billing logs',
      'Member credit history & ledger accounts',
      'Financial audit & collection reports',
    ],
    note: 'Enterprise financial management system developed for PVDCI Coop to streamline member lending operations.',
    badge: 'PVDCI Coop',
  },
  {
    index: '03',
    name: 'PVDCI IP Tracker',
    fullName: 'Subscriber & Modem NOC IP Tracking System',
    category: 'NOC & Network Operations',
    description:
      'Network Operations Center (NOC) and IP tracking platform engineered for PVDCI Coop. Centralizes subscriber IP address allocations, modem and ONT hardware assignments, subnet pool monitoring, and real-time connectivity status to streamline network operations and technical diagnostics.',
    image: '/images/projects/iptracker.png',
    screenshots: ['/images/projects/iptracker.png'],
    status: 'In Active Production',
    technologies: ['Laravel', 'React', 'MySQL', 'Tailwind CSS', 'PHP'],
    focus: [
      'Subscriber & modem IP mapping',
      'NOC connectivity diagnostics & monitoring',
      'Subnet pool allocation & conflict prevention',
      'Modem MAC address & hardware inventory',
      'Node & service area IP tracking',
      'NOC incident logs & diagnostic reports',
    ],
    note: 'Internal Network Operations Center (NOC) system built for PVDCI Coop to monitor modem connectivity and manage subscriber IP allocations.',
    badge: 'PVDCI Coop',
  },
  {
    index: '04',
    name: 'Cheap Resume',
    category: 'SaaS Application',
    description:
      'Real-time resume builder and ATS-oriented document platform. Features a split-screen live preview, dynamic section reordering, PDF compilation, shareable public URLs, and tailored formatting designed to pass applicant tracking systems.',
    image: '/images/projects/cheapresume.png',
    screenshots: ['/images/projects/cheapresume.png'],
    status: 'Open Source SaaS',
    technologies: ['Laravel 11', 'Vue 3', 'Inertia.js', 'Tailwind CSS', 'MySQL'],
    repo: 'https://github.com/charlesdcayetano/cheapresume',
    badge: 'Full-Stack',
    focus: [
      'Resume creation & customization',
      'Real-time split-screen preview',
      'Dynamic section reordering',
      'Clean PDF generation & export',
      'Shareable resume web links',
      'ATS-friendly formatting',
    ],
  },
  {
    index: '05',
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
      'Administrative audit workflows',
    ],
  },
  {
    index: '06',
    name: 'MediCore',
    category: 'Healthcare Management',
    description:
      'Clinical operations and medical records platform designed to modernize healthcare workflows. Handles digital patient health records (EHR), physician appointment scheduling, triage queues, and pharmacy inventory management.',
    image: '/images/projects/medicore.webp',
    screenshots: ['/images/projects/medicore.webp'],
    status: 'Clinical EHR System',
    technologies: ['Laravel', 'PHP', 'MySQL', 'REST APIs', 'Bootstrap'],
    repo: 'https://github.com/charlesdcayetano/medicore',
    badge: 'Full-Stack',
    focus: [
      'Electronic health records (EHR)',
      'Pharmacy inventory & dispensing',
      'Appointment scheduling & triage queues',
      'Physician availability management',
      'Patient treatment history logs',
      'Audit & departmental reporting',
    ],
    note: 'A healthcare workflow system built as a development project, not a currently deployed hospital system.',
  },
  {
    index: '07',
    name: 'CBMS',
    fullName: 'Booking Management System',
    category: 'Booking Platform',
    description:
      'High-performance reservation and scheduling management system. Provides real-time slot availability, automated booking confirmation, customer record handling, status transitions, and payment tracking with Redis caching.',
    image: '/images/projects/cbms.webp',
    screenshots: ['/images/projects/cbms.webp'],
    technologies: ['Laravel 11', 'PHP', 'MySQL', 'Redis', 'Tailwind CSS'],
    repo: 'https://github.com/charlesdcayetano/bms',
    badge: 'Full-Stack',
    focus: [
      'Real-time reservations & booking',
      'Automated calendar scheduling',
      'Capacity & availability management',
      'Customer profile & booking history',
      'Payment tracking & invoices',
      'Centralized admin dashboard',
    ],
  },
  {
    index: '08',
    name: 'Byahe Ta',
    category: 'Transit & Travel',
    description:
      'Interactive transit and commuter navigation utility for Western Visayas. Helps commuters check inter-city route details, estimated fare calculations, terminal locations, and scheduled departure times with Leaflet map visualization.',
    image: '/images/projects/byahe-ta.webp',
    screenshots: ['/images/projects/byahe-ta.webp'],
    technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Leaflet'],
    repo: 'https://github.com/charlesdcayetano/byahe-ta',
    badge: 'Full-Stack',
    focus: [
      'Route discovery & mapping',
      'Dynamic fare estimation',
      'Bus & van terminal directory',
      'Departure schedule tracking',
    ],
  },
  {
    index: '09',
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
    badge: 'Full-Stack',
    focus: [
      'Online clearance & certificate requests',
      'Automated appointment scheduling',
      'Real-time application tracking',
      'Administrative document processing',
      'Constituent registry & records',
    ],
  },
]
