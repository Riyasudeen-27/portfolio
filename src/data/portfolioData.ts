import misBiSuiteImg from '../assets/work/mis_bi_suite.webp'
import aviationDelaysImg from '../assets/work/aviation_delays.webp'
import flightSimulatorImg from '../assets/work/flight_simulator.webp'
import hospitalSystemImg from '../assets/work/hospital_system.webp'

export interface ProjectItem {
  id: string
  index: string
  title: string
  subtitle: string
  year: string
  category: string
  image: string
  imageAlt: string
  summary: string
  tools: string[]
  challenge: string
  approach: string[]
  outcome: string
  metrics: { label: string; value: string }[]
}

export interface ExperienceItem {
  id: string
  role: string
  company: string
  location: string
  period: string
  current?: boolean
  summary: string
  highlights: string[]
}

export interface SkillGroup {
  id: string
  index: string
  category: string
  tagline: string
  skills: string[]
  context: string
}

export interface ServiceItem {
  id: string
  index: string
  title: string
  description: string
  stack: string
  deliverable: string
}

export const PROFILE = {
  brandMark: 'RIYASUDEEN',
  shortMark: 'RR',
  fullName: 'Riyasudeen R',
  roleLabel: 'MIS COORDINATOR & DATA ANALYST',
  heroHeadlineTop: 'Turning scattered data',
  heroHeadlineItalic: 'into clarity.',
  heroSupport:
    'Five years across MIS reporting, Power BI, SQL, and ERP reconciliation — delivering audit-ready analytics leadership can act on.',
  location: 'Doha, Qatar',
  visaStatus: 'Qatar Residence Visa — Transferable',
  language: 'English (Professional Working Proficiency)',
  phone: '+974 7196 7869',
  phoneHref: 'tel:+97471967869',
  email: 'riyasudeen2707@gmail.com',
  emailHref: 'mailto:riyasudeen2707@gmail.com',
  linkedin: 'https://www.linkedin.com/in/riyasudeen27',
  linkedinLabel: 'linkedin.com/in/riyasudeen27',
  github: 'https://github.com/Riyasudeen-27',
  githubLabel: 'github.com/Riyasudeen-27',
  resumeUrl: '/riyasudeen-master-resume.pdf',
  externalPortfolio:
    'https://muse.ai/s/website-portfolio-xgxs6x0y87xbaxm4/zf88auepeUV8EL_w0SaRk2Ii3OiRm8HIay2uuHTbLD0',
} as const

export const IMPACT_STATS = [
  { value: '5', suffix: '+', label: 'Years in Data & MIS' },
  { value: '8', suffix: '', label: 'Power BI Dashboards' },
  { value: '30', prefix: '+', suffix: '%', label: 'Leadership Visibility' },
  { value: '15', suffix: 'd', label: 'Faster Issue Resolution' },
  { value: '20', suffix: '', label: 'Team Members Mentored' },
  { value: '100', suffix: '%', label: 'QC Record Accuracy' },
] as const

export const MARQUEE_ITEMS = [
  'MIS REPORTING',
  'POWER BI & DAX',
  'SQL ANALYTICS',
  'ERP RECONCILIATION',
  'EXECUTIVE DASHBOARDS',
  'DATA GOVERNANCE',
  'WORKFLOW AUTOMATION',
  'AUDIT READINESS',
] as const

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'marmi',
    role: 'Data Entry Clerk — LPO & ERP Specialist',
    company: 'Marmi Engineering Co. W.L.L.',
    location: 'Doha, Qatar',
    period: 'Aug 2026 — Present',
    current: true,
    summary:
      'Safeguarding procurement and accounting integrity inside an active ERP environment across construction and fit-out projects.',
    highlights: [
      'Enter and verify purchase orders, supplier pricing, requisitions, quotations, and invoices across the ERP system and Excel tracking ledgers before procurement delays occur.',
      'Audit pricing and quotation terms line by line prior to issuing Local Purchase Orders — maintaining a zero-discrepancy standard.',
      'Reconcile vendor, catalog, and procurement data between ERP and accounting systems to preserve single-source integrity for both teams.',
      'Coordinate directly with procurement and accounting stakeholders to resolve queries across live construction and fit-out scopes.',
      'Maintain confidential, audit-ready digital archives for invoices, quotations, and receipts.',
    ],
  },
  {
    id: 'cognizant-sr',
    role: 'Senior Process Executive — Data',
    company: 'Cognizant Technology Solutions',
    location: 'Coimbatore, India',
    period: 'Jan 2023 — May 2026',
    summary:
      'Owned centralized MIS reporting, executive Power BI dashboards, KPI governance, audit readiness, and analyst mentorship across 4+ operational projects.',
    highlights: [
      'Built and owned a centralized MIS tracker integrating production and quality data from 4+ operational projects for daily, weekly, and monthly leadership reviews.',
      'Developed 8 interactive Power BI dashboards for KPI monitoring and performance tracking — raising leadership reporting visibility by 30% and cutting issue resolution time by 15 days.',
      'Tracked operational KPIs and data quality thresholds, flagged deviations, ran root cause analysis, and closed corrective actions with internal teams and vendors while automating manual steps.',
      'Coordinated full audit cycles ensuring data accuracy and secure record keeping under global EPMO governance standards.',
      'Trained and mentored 20 team members on data collection protocols, reporting standards, and quality controls.',
    ],
  },
  {
    id: 'cognizant-jr',
    role: 'Process Executive — Data',
    company: 'Cognizant Technology Solutions',
    location: 'Coimbatore, India',
    period: 'Jul 2021 — Dec 2022',
    summary:
      'Executed high-volume data operations with zero-defect accuracy, strict SOP adherence, and cross-departmental SLA coordination.',
    highlights: [
      'Processed high-volume operational transactions at 100% record accuracy while adhering rigorously to SOPs and QC checklists.',
      'Coordinated cross-department correspondence to meet turnaround-time (TAT) deadlines and escalated non-standard cases to protect quality and compliance.',
      'Managed documentation and scheduling workflows supporting a high-volume back-office delivery team.',
    ],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mis-bi-suite',
    index: '01',
    title: 'Enterprise MIS & Power BI Suite',
    subtitle: 'Centralized multi-project reporting architecture',
    year: '2023–2026',
    category: 'Enterprise BI & Governance',
    image: misBiSuiteImg,
    imageAlt: 'Minimal dark architectural glass and brushed brass sculpture representing layered KPI analytics',
    summary:
      'A unified MIS tracking backbone integrating production and quality data from 4+ operational projects into 8 interactive Power BI executive dashboards.',
    tools: ['Power BI', 'DAX', 'Advanced Excel', 'Power Query', 'SQL', 'EPMO Standards'],
    challenge:
      'Production and quality metrics lived across disconnected project sheets, slowing down leadership reviews and delaying root-cause intervention.',
    approach: [
      'Consolidated daily, weekly, and monthly operational feeds from 4+ projects into a single standardized MIS tracker.',
      'Modeled DAX KPIs and designed 8 interactive Power BI views built specifically for rapid executive scanning and drill-down.',
      'Embedded automated validation checks and audit-ready logs aligned with global EPMO governance standards.',
    ],
    outcome:
      'Leadership visibility improved by 30%, issue resolution cycles dropped by 15 days, and 20 team members adopted the standardized reporting framework.',
    metrics: [
      { label: 'Dashboards', value: '8' },
      { label: 'Visibility Lift', value: '+30%' },
      { label: 'Faster Resolution', value: '15 Days' },
    ],
  },
  {
    id: 'aviation-delays',
    index: '02',
    title: 'Analysis of Flight Delays in the Aviation Domain',
    subtitle: 'Multi-dimensional operational delay & cancellation intelligence',
    year: '2024',
    category: 'Aviation Analytics & BI',
    image: aviationDelaysImg,
    imageAlt: 'Elevated dusk photograph of airport control tower with warm gold aircraft trajectory arcs across dark skies',
    summary:
      'End-to-end delay and carrier performance analysis comparing weekday vs. weekend trends, JetBlue monthly cancellations, and zero-delay long-haul corridors.',
    tools: ['Excel', 'MySQL', 'Power BI', 'Tableau'],
    challenge:
      'Understanding why airline delays cluster across specific routes, timeframes, and states requires harmonizing noisy schedule and status logs.',
    approach: [
      'Structured and queried flight-status records in MySQL and cleaned inconsistencies across carrier, route, and time dimensions.',
      'Evaluated weekday vs. weekend delay variance, JetBlue Airways monthly cancellation behavior, and week-, state-, and city-wise performance.',
      'Isolated standout carriers recording zero delays across 2,500–3,000 mile long-haul segments and translated findings into stakeholder dashboards.',
    ],
    outcome:
      'Delivered clear, decision-ready visualizations highlighting root operational bottlenecks and improving data collection standards.',
    metrics: [
      { label: 'Long-Haul Focus', value: '2.5–3K mi' },
      { label: 'BI Layers', value: 'Power BI + Tableau' },
      { label: 'Data Engine', value: 'MySQL + Excel' },
    ],
  },
  {
    id: 'flight-simulator',
    index: '03',
    title: 'Airline Flight Simulator — Reservation Optimization',
    subtitle: 'Schedule management, fare logic & booking analytics',
    year: '2020',
    category: 'Full-Stack Data Systems',
    image: flightSimulatorImg,
    imageAlt: 'Macro photograph of a sleek matte-black aircraft horizon instrument with warm bronze accents',
    summary:
      'Interactive airline reservation simulator handling flight schedules, fare tariffs, passenger inquiries, bookings, and cancellations backed by pattern analysis.',
    tools: ['PHP', 'JavaScript', 'MySQL'],
    challenge:
      'Managing passenger inquiries, changing fare tiers, and cancellations manually creates booking friction and hides demand inefficiencies.',
    approach: [
      'Built a structured MySQL schema connecting schedules, fare tariffs, passenger records, bookings, and cancellation logs.',
      'Engineered an accessible browser interface enabling fast schedule lookups, inquiries, and reservation management.',
      'Analyzed booking and cancellation patterns to guide better resource allocation and schedule planning.',
    ],
    outcome:
      'Streamlined passenger-record operations and demonstrated data-driven optimization for reservation capacity and customer experience.',
    metrics: [
      { label: 'Core Modules', value: '5 Workflows' },
      { label: 'Stack', value: 'PHP / JS / MySQL' },
      { label: 'Year', value: '2020' },
    ],
  },
  {
    id: 'hospital-system',
    index: '04',
    title: 'Hospital Management System',
    subtitle: 'Patient records, room allocation & billing operations',
    year: '2019',
    category: 'Operations Software',
    image: hospitalSystemImg,
    imageAlt: 'Minimal dark basalt stone architectural atrium lit by warm indirect linear amber light',
    summary:
      'Centralized healthcare operations system organizing inpatient and outpatient records, room assignments, and billing inside an intuitive desktop workflow.',
    tools: ['VB.NET', 'Microsoft Access'],
    challenge:
      'Front-desk and nursing staff needed fast, accurate retrieval of patient records, room status, and billing details without paper bottlenecks.',
    approach: [
      'Modeled relational tables in Microsoft Access connecting patient profiles, inpatient/outpatient visits, room allocation, and billing.',
      'Designed a clean VB.NET interface prioritizing speed, clarity, and minimal training overhead for busy hospital staff.',
    ],
    outcome:
      'Unified fragmented administrative tasks into a single reliable workflow that improved record accuracy and patient care responsiveness.',
    metrics: [
      { label: 'Focus', value: 'Records & Billing' },
      { label: 'Stack', value: 'VB.NET / Access' },
      { label: 'Year', value: '2019' },
    ],
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'mis',
    index: '01',
    category: 'MIS Reporting',
    tagline: 'Structured executive cadence across every cycle.',
    skills: [
      'Management Reporting',
      'Operational Reporting',
      'Daily / Weekly / Monthly Cycles',
      'Quarterly & Annual Reviews',
      'Reporting Standards',
      'EPMO Governance',
    ],
    context:
      'Turned multi-project operational feeds into repeatable leadership reviews covering 4+ live workstreams at Cognizant.',
  },
  {
    id: 'bi',
    index: '02',
    category: 'Business Intelligence',
    tagline: 'Visual storytelling built for fast executive action.',
    skills: ['Power BI', 'DAX', 'Tableau', 'Interactive Dashboards', 'KPI Scorecards', 'Data Modeling'],
    context:
      'Built 8 interactive Power BI dashboards that lifted leadership visibility by 30% and shortened resolution time by 15 days.',
  },
  {
    id: 'excel',
    index: '03',
    category: 'Excel (Advanced)',
    tagline: 'Precision formulas, automation & clean trackers.',
    skills: ['Power Query', 'Pivot Tables', 'Advanced Formulas', 'Dynamic Trackers', 'Data Manipulation', 'Reconciliation Models'],
    context:
      'Daily command center for procurement verification, exception flagging, and multi-sheet operational consolidation.',
  },
  {
    id: 'analysis',
    index: '04',
    category: 'Data Analysis',
    tagline: 'Finding the signal behind operational variance.',
    skills: ['KPI Monitoring', 'Trend Analysis', 'Performance Analysis', 'Gap Analysis', 'Root Cause Analysis', 'Exception Flagging'],
    context:
      'From JetBlue route cancellation patterns to live vendor discrepancies — every anomaly is traced to root cause and closed.',
  },
  {
    id: 'db',
    index: '05',
    category: 'Databases & Code',
    tagline: 'Reliable querying and analytical scripting.',
    skills: ['SQL', 'Microsoft SQL Server', 'MySQL', 'Microsoft Access', 'Python', 'C++'],
    context:
      'Structured querying, relational modeling, and Python-backed analytics reinforced during NoviTech R&D training.',
  },
  {
    id: 'quality',
    index: '06',
    category: 'Data Quality & ERP',
    tagline: 'Zero-discrepancy reconciliation & audit rigor.',
    skills: ['ERP Systems', 'LPO & Procurement Data', 'Data Validation', 'Reconciliation', 'Integrity Checks', 'Audit Support'],
    context:
      'Keeping procurement, vendor pricing, and accounting books matched line-by-line across live construction and fit-out projects in Doha.',
  },
  {
    id: 'leadership',
    index: '07',
    category: 'Stakeholder & Ops',
    tagline: 'Calm execution across vendors, teams & deadlines.',
    skills: ['Stakeholder Coordination', 'Vendor Management', 'Training & Mentoring', 'Process Improvement', 'Workflow Automation', 'PowerPoint & Word'],
    context:
      'Mentored 20 analysts on data standards while maintaining direct coordination across procurement, finance, and leadership.',
  },
]

export const SERVICES: ServiceItem[] = [
  {
    id: 'power-bi',
    index: '01',
    title: 'Executive Power BI Dashboards',
    description:
      'Interactive KPI command centers with clean DAX measures, drill-down views, and executive-ready storytelling that turn raw tables into clear decisions.',
    stack: 'Power BI · DAX · Power Query · SQL',
    deliverable: 'Interactive BI Suite',
  },
  {
    id: 'mis-systems',
    index: '02',
    title: 'Centralized MIS Reporting',
    description:
      'Standardized daily, weekly, monthly, and quarterly reporting backbones unifying scattered team spreadsheets into one reliable source of truth.',
    stack: 'Advanced Excel · Power Query · SOP Design',
    deliverable: 'Automated MIS Tracker',
  },
  {
    id: 'sql-automation',
    index: '03',
    title: 'SQL Analytics & Automation',
    description:
      'Clean relational queries, validation pipelines, and repetitive reporting automation that slash manual turnaround time and eliminate copy-paste errors.',
    stack: 'SQL Server · MySQL · Python · Excel',
    deliverable: 'Automated Pipeline',
  },
  {
    id: 'erp-reconciliation',
    index: '04',
    title: 'ERP & Procurement Reconciliation',
    description:
      'Line-by-line verification of purchase orders, vendor quotations, catalogs, and invoices across ERP and accounting ledgers with zero-discrepancy discipline.',
    stack: 'ERP Systems · LPO Control · Excel Auditing',
    deliverable: 'Matched Ledger Pack',
  },
  {
    id: 'kpi-governance',
    index: '05',
    title: 'KPI Governance & Audit Readiness',
    description:
      'Structured QC checklists, deviation tracking, root cause logs, and confidential digital archiving aligned with enterprise governance standards.',
    stack: 'EPMO Standards · QC · Root Cause Analysis',
    deliverable: 'Audit-Ready Framework',
  },
  {
    id: 'full-time',
    index: '06',
    title: 'Full-Time & Contract Analytics Roles',
    description:
      'Available in Doha, Qatar on a transferable residence visa for MIS Coordinator, Data Analyst, BI Specialist, and ERP Operations roles.',
    stack: 'Doha On-Site · Hybrid · Remote',
    deliverable: 'Immediate Discussion',
  },
]

export const WHY_WORK_ITEMS = [
  {
    index: '01',
    title: 'Precision + Clarity',
    detail: 'Clean numbers mean nothing until leadership can read them in ten seconds and act.',
  },
  {
    index: '02',
    title: 'Built around your operations',
    detail: 'Every tracker and dashboard mirrors the actual procurement, quality, or SLA workflow.',
  },
  {
    index: '03',
    title: 'Audit-ready by default',
    detail: 'Records stay structured, traceable, and compliant under enterprise governance.',
  },
  {
    index: '04',
    title: 'Zero-discrepancy standard',
    detail: 'Line-by-line validation catches pricing, data, and reporting gaps before they escalate.',
  },
  {
    index: '05',
    title: 'Impact you can measure',
    detail: '+30% visibility, 15 days faster resolution, and 100% transaction accuracy in production.',
  },
  {
    index: '06',
    title: 'Calm, accountable delivery',
    detail: 'Experienced coordinating cross-functional teams, vendors, and executives to deadline.',
  },
] as const

export const ACHIEVEMENTS = [
  {
    label: 'IMPACT',
    title: '+30% Leadership Visibility',
    meta: 'Cognizant · Built Power BI Dashboards',
  },
  {
    label: 'VELOCITY',
    title: '15 Days Faster Issue Resolution',
    meta: 'Centralized MIS & Root Cause Tracking',
  },
  {
    label: 'QUALITY',
    title: '100% Record Accuracy',
    meta: 'High-volume SOP & QC transaction cycles',
  },
  {
    label: 'LEADERSHIP',
    title: '20 Team Members Mentored',
    meta: 'Reporting standards & data quality training',
  },
  {
    label: 'CERTIFICATION',
    title: 'Project Genius — Generative AI',
    meta: 'Cognizant · March 2024',
  },
  {
    label: 'INTERNSHIP',
    title: 'Data Analytics Internship',
    meta: 'NoviTech R&D Pvt Ltd · Aug – Sep 2024',
  },
  {
    label: 'GOVERNANCE',
    title: 'Global EPMO Audit Cycles',
    meta: 'Full audit coordination & secure records',
  },
  {
    label: 'EDUCATION',
    title: 'BSc in Computer Technology',
    meta: 'Kongunadu Arts & Science College · 7.9 / 10.0',
  },
] as const
