export type PortfolioCategory =
  | 'Business Systems'
  | 'Dashboards'
  | 'Automation'
  | 'AI Solutions'
  | 'Data Analytics';

export const PORTFOLIO_FILTERS: readonly ('All' | PortfolioCategory)[] = [
  'All',
  'Business Systems',
  'Dashboards',
  'Automation',
  'AI Solutions',
  'Data Analytics',
] as const;

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  category: string;
  visualType?: 'Actual Screenshot' | 'Illustrative Workflow Diagram';
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: PortfolioCategory;
  categories: PortfolioCategory[];
  projectType: string;
  client: string;
  technologies: string[];
  status: string;
  icon?: string;
  iconText: string;
  thumbnail: string;
  thumbnailLabel?: string;
  gallery: GalleryImage[];
  galleryCategories: string[];
  problem: string;
  solution: string;
  keyFeatures: ProjectFeature[];
  results: string[];
  demoUrl?: string;
  demoLabel?: string;
  githubUrl?: string;
  ctaNote?: string;
  featured: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'madar-electronics',
    slug: 'madar-electronics',
    title: 'Madar Electronics — AI Sales Intelligence System',
    shortDescription:
      'Multi-branch electronics retail ERP & AI sales intelligence platform with 13 operational modules, granular RBAC, and bilingual LTR/RTL support.',
    fullDescription:
      'A full-stack Next.js 15 and Supabase business management and AI sales intelligence system built for multi-branch electronics retail operations in Egypt (Smouha Flagship & Sidi Gaber Hub, EGP). Unifies executive KPIs, sales, orders, customer directories, returns, product catalogs, branch inventory, stock movements, suppliers, analytics, an RLS-scoped AI Business Assistant backed by a RAG knowledge base, and granular staff/role administration.',
    category: 'Business Systems',
    categories: ['Business Systems', 'Dashboards', 'AI Solutions', 'Data Analytics'],
    projectType: 'Custom Business Systems & Automation',
    client: 'Madar Electronics (Demo / Portfolio System)',
    technologies: [
      'Next.js 15 (App Router)',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Supabase PostgreSQL',
      'Row-Level Security (RLS)',
      'AI Analytics & RAG KB',
      'Lucide Icons',
    ],
    status: 'Completed & Verified Locally',
    icon: './assets/images/madar-logo.svg',
    iconText: 'ME',
    thumbnail: './assets/screenshots/madar/01-executive-dashboard.png',
    thumbnailLabel: 'Actual Application Screenshot',
    galleryCategories: [
      'System Overview',
      'Sales & Operations',
      'Products & Inventory',
      'Intelligence & Analytics',
      'Administration',
    ],
    gallery: [
      {
        src: './assets/screenshots/madar/01-executive-dashboard.png',
        alt: 'Madar Electronics Executive Dashboard',
        caption: 'Executive Dashboard — Consolidated EGP revenue, branch comparison, and live operational diagnostics.',
        category: 'System Overview',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/madar/08-branches-overview.png',
        alt: 'Madar Electronics Branch Management',
        caption: 'Multi-Branch Overview — Smouha Flagship and Sidi Gaber Hub performance, stock, and order throughput.',
        category: 'System Overview',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/madar/02-sales-management.png',
        alt: 'Madar Electronics Sales Management',
        caption: 'Sales Management — Channel breakdown, gross revenue, discounts, and payment mix.',
        category: 'Sales & Operations',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/madar/03-orders-management.png',
        alt: 'Madar Electronics Orders Management',
        caption: 'Orders Management — Searchable order ledger with branch scoping, fulfillment status, and line-item totals.',
        category: 'Sales & Operations',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/madar/04-customers-directory.png',
        alt: 'Madar Electronics Customers Directory',
        caption: 'Customers Directory — Corporate, SME, and retail customer profiles with order count and lifetime spend.',
        category: 'Sales & Operations',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/madar/05-returns-management.png',
        alt: 'Madar Electronics Returns Management',
        caption: 'Returns Management — Return reason tracking, approval statuses, and refund impact monitoring.',
        category: 'Sales & Operations',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/madar/06-products-catalog.png',
        alt: 'Madar Electronics Products Catalog',
        caption: 'Products & Categories — Electronics SKU catalog with unit cost, selling price, and live margin percentages.',
        category: 'Products & Inventory',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/madar/07-inventory-stock.png',
        alt: 'Madar Electronics Branch Inventory and Stock Movements',
        caption: 'Inventory & Stock Movements — Per-branch quantity on hand, reorder alerts, and auditable movement logs.',
        category: 'Products & Inventory',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/madar/09-suppliers-directory.png',
        alt: 'Madar Electronics Suppliers Directory',
        caption: 'Suppliers Directory — Hardware and electronics distributor contacts linked to catalog SKUs.',
        category: 'Products & Inventory',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/madar/10-business-analytics.png',
        alt: 'Madar Electronics Sales and Business Analytics',
        caption: 'Sales & Business Analytics — Category revenue mix, margin tracking, and branch-level performance metrics.',
        category: 'Intelligence & Analytics',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/madar/11-ai-business-assistant.png',
        alt: 'Madar Electronics AI Business Assistant',
        caption: 'AI Business Assistant — RLS-scoped analytical Q&A computing live metrics and actionable restock recommendations.',
        category: 'Intelligence & Analytics',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/madar/12-admin-users-rbac.png',
        alt: 'Madar Electronics User Management and Audit Logs',
        caption: 'Staff & User Administration — Provisioning, branch assignment, active status enforcement, and audit logs.',
        category: 'Administration',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/madar/13-admin-roles-matrix.png',
        alt: 'Madar Electronics Roles and Permissions Matrix',
        caption: 'Granular RBAC Matrix — Module-by-action permission controls across Owner, Manager, Sales, and Inventory roles.',
        category: 'Administration',
        visualType: 'Actual Screenshot',
      },
    ],
    problem:
      'Multi-branch electronics retailers struggle with disconnected sales sheets, delayed visibility into branch stock shortages, inconsistent return tracking, and no secure way for managers to ask analytical questions across live sales and inventory data without risking unauthorized branch access.',
    solution:
      'Architected a unified 13-module Next.js 15 & Supabase platform backed by an 11-table relational PostgreSQL schema with strict Row-Level Security (RLS). Added bilingual English/Arabic (LTR/RTL) support, light/dark themes, a granular module-action RBAC matrix, and an RLS-scoped AI Business Assistant paired with a structured RAG knowledge base covering company catalog, discount/return policies, and KPI definitions.',
    keyFeatures: [
      {
        title: '13 Integrated Business Modules',
        description:
          'Executive Dashboard, Sales, Orders, Customers, Returns, Products, Inventory, Branches, Suppliers, Analytics, AI Assistant, Users, and Roles.',
      },
      {
        title: 'RLS-Scoped AI Business Assistant & RAG KB',
        description:
          'Answers executive questions directly from permitted database metrics (zero fabricated figures) alongside a 3-document RAG policy & metrics glossary.',
      },
      {
        title: 'Granular RBAC & Audit Governance',
        description:
          'Database-backed role and permission matrix (view, create, edit, delete, export, approve) across 14 modules with immediate staff deactivation checks.',
      },
      {
        title: 'Bilingual LTR/RTL & Multi-Branch Inventory',
        description:
          'Instant English/Arabic mirroring with per-branch reorder alerts and auditable IN/OUT/RETURN stock movements.',
      },
    ],
    results: [
      'All 13 operational and administrative modules implemented and verified with zero TypeScript errors.',
      '11-table PostgreSQL schema with server-side Supabase Auth and RLS boundaries enforced in middleware and queries.',
      'Screenshots captured directly from the running Next.js 15 application using an isolated fictional demo dataset.',
    ],
    featured: true,
  },
  {
    id: 'al-ofok-erp',
    slug: 'al-ofok-food-distribution',
    title: 'Al OFUK — Food Distribution Management System',
    shortDescription:
      'Full-stack B2B food wholesale ERP enforcing deterministic stock reservations, 5% discount approval gates, and customer credit limits.',
    fullDescription:
      'A production-oriented B2B wholesale distribution management system engineered for high-volume FMCG and food distribution in Egypt. Powered by React, Vite, Tailwind CSS, and Supabase PostgreSQL with Row-Level Security (RLS) to safeguard stock integrity, gross margins, and receivables.',
    category: 'Business Systems',
    categories: ['Business Systems'],
    projectType: 'Custom Business Systems & Automation',
    client: 'Al OFUK Food Distribution (Private Codebase)',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'PostgreSQL', 'Supabase RLS', 'REST API'],
    status: 'Live Staging / Deployed on Vercel',
    icon: './assets/images/al-ofok-logo.jpg',
    iconText: 'AO',
    thumbnail: './assets/images/al-ofok-screenshot.png',
    thumbnailLabel: 'Actual Application Screenshot',
    galleryCategories: ['Overview', 'Sales & Invoicing'],
    gallery: [
      {
        src: './assets/images/al-ofok-screenshot.png',
        alt: 'Al OFUK Executive Dashboard',
        caption: 'Executive Dashboard — Live gross margins, fleet fulfillment KPIs, and collections ratio.',
        category: 'Overview',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/al-ofok/02-sales-orders-and-invoices.png',
        alt: 'Al OFUK Sales Orders and Invoices',
        caption: 'Sales Orders & Invoicing — Order reservation workflow, credit exposure checks, and discount controls.',
        category: 'Sales & Invoicing',
        visualType: 'Actual Screenshot',
      },
    ],
    problem:
      'Disconnected Excel sheets and WhatsApp ordering caused field representatives to sell depleted stock, apply unauthorized discounts that eroded margins, and extend unmonitored credit to overdue wholesale accounts.',
    solution:
      'Engineered a unified cloud web ERP backed by Supabase PostgreSQL RLS that enforces Available Stock = Physical On-Hand - Reserved Stock, routes discounts above 5% for managerial approval, checks customer credit exposure in real time, and records every movement in an immutable double-entry ledger.',
    keyFeatures: [
      {
        title: 'Deterministic Stock Reservation',
        description: 'Eliminates phantom sales by locking inventory quantities the moment an order is submitted.',
      },
      {
        title: 'Automated 5% Discount Gate',
        description: 'Halts orders exceeding the 5% discount ceiling until executive management approves.',
      },
      {
        title: 'Real-Time Credit Exposure Check',
        description: 'Validates unpaid invoices plus pending orders against each customer credit ceiling.',
      },
      {
        title: 'Immutable Double-Entry Movement Ledger',
        description: 'Maintains a complete auditable stock trail preventing silent inventory drift.',
      },
    ],
    results: [
      'Deployed live on Vercel with full end-to-end SDLC documentation, ERD, and RLS security specifications.',
      'Repository intentionally kept private to protect client business logic.',
    ],
    demoUrl: 'https://al-ofok-food-distribution.vercel.app/',
    demoLabel: 'Open Live App',
    featured: true,
  },
  {
    id: 'al-amal-desktop',
    slug: 'al-amal-desktop-erp',
    title: 'Al Amal Distribution Management System (Desktop ERP)',
    shortDescription:
      'Native Windows Electron ERP with CEO consolidated controls, territory-isolated field rep views, FEFO batch expiry alerts, and interactive web demo.',
    fullDescription:
      'An enterprise Windows desktop ERP application built with Electron, React 18, TypeScript, Tailwind CSS, Recharts, and Supabase PostgreSQL RLS. Designed for Egyptian food distribution operations with strict route isolation across North Cairo, Giza, and East Cairo plus a live interactive browser demo.',
    category: 'Business Systems',
    categories: ['Business Systems', 'Data Analytics'],
    projectType: 'Windows Desktop ERP (Electron + Web Demo)',
    client: 'Al Amal Food Distribution (Personal / Portfolio System)',
    technologies: ['Electron', 'React 18', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Supabase RLS'],
    status: 'Completed & Interactive Demo Live',
    icon: './assets/images/al-amal-logo.png',
    iconText: 'AA',
    thumbnail: './assets/screenshots/al-amal/01-ceo-executive-dashboard.png',
    thumbnailLabel: 'Actual Application Screenshot',
    galleryCategories: ['Executive & Roles', 'Commercial & Inventory', 'Profit Analytics'],
    gallery: [
      {
        src: './assets/screenshots/al-amal/01-ceo-executive-dashboard.png',
        alt: 'Al Amal CEO Executive Dashboard',
        caption: 'CEO Executive Dashboard — Company-wide revenue, treasury balance, and route performance.',
        category: 'Executive & Roles',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/al-amal/02-rep-route-isolated-dashboard.png',
        alt: 'Al Amal Rep Route Isolated Dashboard',
        caption: 'Field Representative View — Territory-isolated dashboard enforced via PostgreSQL RLS.',
        category: 'Executive & Roles',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/al-amal/03-customers-credit-governance.png',
        alt: 'Al Amal Customers and Credit Governance',
        caption: 'Customers & Credit Governance — Credit limits, outstanding balances, and collection statuses.',
        category: 'Commercial & Inventory',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/al-amal/04-products-inventory-catalog.png',
        alt: 'Al Amal Products and Inventory Catalog',
        caption: 'Central Warehouse & Batch Expiry — Live inventory levels and FEFO expiration alerts.',
        category: 'Commercial & Inventory',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/al-amal/05-sales-invoicing-management.png',
        alt: 'Al Amal Sales Invoicing Management',
        caption: 'Sales & Invoicing — Fast order entry, invoice tracking, and payment reconciliation.',
        category: 'Commercial & Inventory',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/al-amal/06-reports-and-profit-analytics.png',
        alt: 'Al Amal Reports and Profit Analytics',
        caption: 'Reports & Profit Analytics — Margin tracking, OPEX breakdown, and cash treasury summaries.',
        category: 'Profit Analytics',
        visualType: 'Actual Screenshot',
      },
    ],
    problem:
      'Wholesale food distributors needed desktop-speed transaction entry and strict territory isolation so field representatives only access their assigned routes while executives monitor company-wide cash flow, profitability, and expiring warehouse batches.',
    solution:
      'Built a native Electron + React 18 desktop ERP with PostgreSQL Row-Level Security isolating North Cairo, Giza, and East Cairo routes, combined with batch expiration triggers (<30 days), treasury/OPEX reconciliation, and an automated unit test suite (auth, financial, inventory).',
    keyFeatures: [
      {
        title: 'Multi-Role Access & Route Isolation',
        description: 'Switchable CEO, Sales Manager, Accountant, Warehouse Keeper, and Field Rep views.',
      },
      {
        title: 'FEFO Batch & Expiry Monitoring',
        description: 'Automated dispatch warnings for food batches nearing expiration.',
      },
      {
        title: 'Cash Treasury & OPEX Reconciliation',
        description: 'Tracks invoice cash collections against operating expenses and net profit.',
      },
      {
        title: 'Automated Financial & Auth Test Suite',
        description: 'Includes dedicated auth.test, financial.test, and inventory.test verification scripts.',
      },
    ],
    results: [
      'Packaged as a standalone Windows NSIS desktop installer (.exe) and published as an authentic interactive web demo.',
      'Verified across all user roles with zero console errors in the live browser demo.',
    ],
    demoUrl: './demos/al-amal-erp/index.html',
    demoLabel: 'Launch Interactive Demo',
    githubUrl: 'https://github.com/Moazawad2002/al-amal-desktop',
    featured: true,
  },
  {
    id: 'egypt-multi-branch-erp',
    slug: 'enterprise-multi-branch-erp',
    title: 'Enterprise Multi-Branch ERP & Analytics Backend',
    shortDescription:
      'Centralized ERP connecting Cairo, Alexandria, and Mansoura hubs with strict server-side branch scoping, NUMERIC(14,2) financial precision, and 13 modules.',
    fullDescription:
      'A full-stack multi-branch distribution ERP and analytics architecture engineered with PostgreSQL 16, Express.js, Prisma ORM, TypeScript, Electron, and Docker Compose. Enforces server-side branch scoping across Cairo (CAI), Alexandria (ALX), and Mansoura (MNS) with consolidated executive branch comparison, receivables aging, commissions, and audit logging.',
    category: 'Business Systems',
    categories: ['Business Systems', 'Data Analytics'],
    projectType: 'Multi-Branch ERP & Analytics Platform',
    client: 'Personal / Enterprise Architecture Project',
    technologies: ['PostgreSQL 16', 'Express.js', 'Prisma ORM', 'TypeScript', 'React', 'Electron', 'Docker Compose'],
    status: 'Completed & Interactive Demo Live (Simulated Demo Backend)',
    iconText: 'EM',
    thumbnail: './assets/screenshots/egypt-erp/01-multi-branch-executive-console.svg',
    thumbnailLabel: 'Illustrative Architecture & Console Visual',
    galleryCategories: ['Architecture & Console'],
    gallery: [
      {
        src: './assets/screenshots/egypt-erp/01-multi-branch-executive-console.svg',
        alt: 'Enterprise Multi-Branch Executive Console',
        caption: 'Multi-Branch Executive Console — Consolidated Cairo, Alexandria, and Mansoura KPIs and P&L comparison.',
        category: 'Architecture & Console',
        visualType: 'Illustrative Workflow Diagram',
      },
      {
        src: './assets/screenshots/egypt-erp/02-system-architecture-topology.svg',
        alt: 'Enterprise Multi-Branch System Architecture',
        caption: 'System Architecture Topology — Server-side branch scoping, Express/Prisma API, and PostgreSQL 16 NUMERIC precision.',
        category: 'Architecture & Console',
        visualType: 'Illustrative Workflow Diagram',
      },
    ],
    problem:
      'Growing regional distributors operating multiple branches suffer from fragmented spreadsheets, cross-branch data tampering risks, and floating-point financial rounding discrepancies.',
    solution:
      'Designed a centralized Express.js + Prisma + PostgreSQL 16 backend enforcing 403 Forbidden on cross-branch tampering and NUMERIC(14,2) monetary precision across all ledgers, paired with a React/Electron desktop UI and an interactive browser demo backed by an isolated client-side demo API.',
    keyFeatures: [
      {
        title: 'Strict Server-Side Branch Scoping',
        description: 'Enforces regional isolation across Cairo, Alexandria, and Mansoura with CEO consolidation.',
      },
      {
        title: 'NUMERIC(14,2) Financial Precision',
        description: 'Eliminates floating-point rounding drift across invoices, taxes, commissions, and receivables.',
      },
      {
        title: '13 Operational & Analytical Modules',
        description: 'Covers branch comparison, sales invoices, warehouses, receivables aging, commissions, and audit logs.',
      },
      {
        title: 'Dockerized Deployment & Full SDLC Docs',
        description: 'Includes Docker Compose setup, KPI dictionary, security model, and database schema documentation.',
      },
    ],
    results: [
      'Interactive browser demo verified across CEO login, all 3 branches, comparison, invoices, inventory, aging, commissions, and audit log.',
      'Public demo transparently uses an isolated simulated API with fictional data (no production database connected).',
    ],
    demoUrl: './demos/egypt-multi-branch-erp/index.html',
    demoLabel: 'Launch Interactive Demo',
    githubUrl: 'https://github.com/Moazawad2002/egypt-distribution-erp',
    featured: true,
  },
  {
    id: 'al-amal-gas-dms',
    slug: 'google-apps-script-dms',
    title: 'Google Apps Script Distribution Management System',
    shortDescription:
      'Zero-infrastructure cloud ERP running on Google Workspace, turning Google Sheets into an auditable relational database with concurrency locks.',
    fullDescription:
      'A modular serverless distribution management system engineered on Google Apps Script (V8) and Google Sheets API. Built for SMEs seeking structured financial governance, sequential document numbering, role authentication, and audit trails without recurring SaaS or server hosting costs.',
    category: 'Business Systems',
    categories: ['Business Systems'],
    projectType: 'Serverless Cloud DMS (Google Workspace)',
    client: 'Al Amal Distribution (Personal / Serverless Architecture)',
    technologies: ['Google Apps Script (V8)', 'Google Sheets API', 'JavaScript', 'HTML Service', 'LockService'],
    status: 'Completed Codebase (Demo Deployment Architecture Prepared)',
    icon: './assets/images/al-amal-logo.png',
    iconText: 'GS',
    thumbnail: './assets/screenshots/dms/01-gas-engine-architecture.svg',
    thumbnailLabel: 'Illustrative System Architecture Diagram',
    galleryCategories: ['Architecture & Schema'],
    gallery: [
      {
        src: './assets/screenshots/dms/01-gas-engine-architecture.svg',
        alt: 'Google Apps Script Engine Architecture',
        caption: 'Modular Backend Architecture — Separation across Config.gs, Auth.gs, Database.gs, Users.gs, Utils.gs, and Audit.gs.',
        category: 'Architecture & Schema',
        visualType: 'Illustrative Workflow Diagram',
      },
      {
        src: './assets/screenshots/dms/02-relational-sheets-schema.svg',
        alt: 'Relational Google Sheets Schema',
        caption: 'Relational Sheets Schema — Normalized tables, sequential codes (INV, PO, RCP, RET), and immutable audit logs.',
        category: 'Architecture & Schema',
        visualType: 'Illustrative Workflow Diagram',
      },
    ],
    problem:
      'Small and medium distributors often cannot justify costly ERP subscriptions or dedicated cloud servers, yet still require multi-user controls, sequential invoicing, and auditability.',
    solution:
      'Architected a clean modular Google Apps Script backend with session-based auth, LockService concurrency protection preventing simultaneous write collisions, automated sequential numbering, a 5% discount ceiling, and immutable audit logging.',
    keyFeatures: [
      {
        title: 'Modular .gs Backend Architecture',
        description: 'Clean separation across Config.gs, Auth.gs, Database.gs, Users.gs, Utils.gs, and Audit.gs.',
      },
      {
        title: 'Multi-User Concurrency Locking',
        description: 'Uses Google Apps Script LockService to prevent row overwrites under concurrent use.',
      },
      {
        title: 'Automated Sequential Document IDs & Audit Trail',
        description: 'Generates standardized INV, PO, RCP, and RET codes while logging every financial change.',
      },
    ],
    results: [
      'Complete modular Apps Script codebase published on GitHub with zero server hosting overhead.',
      'Isolated demo spreadsheet architecture prepared for future public /exec deployment.',
    ],
    githubUrl: 'https://github.com/Moazawad2002/al-amal-dms',
    featured: false,
  },
  {
    id: 'premium-sales-intelligence',
    slug: 'premium-sales-intelligence-excel',
    title: 'Premium Sales Intelligence Dashboard — Excel BI',
    shortDescription:
      'Executive Excel BI model with automated Power Query ETL, multi-dimensional slicers, Pareto 80/20 margin analysis, and DSO receivables aging.',
    fullDescription:
      'An executive-grade Microsoft Excel business intelligence workbook engineered for C-level visibility into wholesale and distribution performance. Replaces days of manual spreadsheet compilation with one-click Power Query (M) data refresh, dynamic array formulas, gross margin decomposition, Pareto 80/20 concentration, and color-coded receivables aging buckets.',
    category: 'Dashboards',
    categories: ['Dashboards', 'Data Analytics'],
    projectType: 'Executive Excel BI & Financial Model',
    client: 'Personal / Commercial Showcase Model',
    technologies: ['Microsoft Excel', 'Power Query (M)', 'DAX & Data Modeling', 'Dynamic Arrays', 'Financial Analytics'],
    status: 'Completed & Verified',
    iconText: 'BI',
    thumbnail: './assets/screenshots/excel/01-executive-dashboard-overview.png',
    thumbnailLabel: 'Actual Excel Workbook Screenshot',
    galleryCategories: ['Interactive Preview', 'Executive Overview', 'Analytics & Slicers'],
    gallery: [
      {
        src: './assets/images/sales-dashboard_excel.gif',
        alt: 'Premium Sales Intelligence Interactive Slicer Preview',
        caption: 'Live Workbook Interaction — Dynamic multi-slicer filtering updating KPIs and charts in real time.',
        category: 'Interactive Preview',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/excel/01-executive-dashboard-overview.png',
        alt: 'Excel Executive Dashboard Overview',
        caption: 'Executive Overview — Top-line revenue, gross margin, net profit, and branch performance indicators.',
        category: 'Executive Overview',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/excel/02-kpi-summary-insights.png',
        alt: 'Excel KPI Summary Insights',
        caption: 'KPI Summary & Margin Decomposition — Automated comparison across product categories and sales reps.',
        category: 'Executive Overview',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/excel/03-analytical-charts-suite.png',
        alt: 'Excel Analytical Charts Suite',
        caption: 'Analytical Charts Suite — Pareto 80/20 concentration, monthly trend lines, and receivables aging.',
        category: 'Analytics & Slicers',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/excel/04-slicer-drilldown-state.png',
        alt: 'Excel Slicer Drilldown State',
        caption: 'Multi-Dimensional Slicer Drilldown — Instant slice by region, representative, and product line.',
        category: 'Analytics & Slicers',
        visualType: 'Actual Screenshot',
      },
    ],
    problem:
      'Executives spent hours manually merging regional sales spreadsheets each month, creating reporting delays that hid margin erosion, underperforming SKUs, and overdue customer receivables.',
    solution:
      'Built an automated Excel BI workbook using Power Query (M) ETL pipelines, XLOOKUP/FILTER/UNIQUE dynamic arrays, and interactive slicers that refresh all executive visuals and aging schedules in a single click.',
    keyFeatures: [
      {
        title: 'Automated Power Query (M) ETL',
        description: 'Ingests, cleans, and merges raw sales records with zero manual copy-pasting.',
      },
      {
        title: 'Gross Margin & Pareto 80/20 Analysis',
        description: 'Identifies the top 20% of SKUs and wholesale accounts generating 80% of net margin.',
      },
      {
        title: 'Receivables Aging & DSO Monitoring',
        description: 'Tracks Current, 31–60, 61–90, and >90 day buckets to flag bad-debt exposure early.',
      },
      {
        title: 'Interactive Executive Slicers',
        description: 'Filters every KPI card and chart dynamically by branch, sales rep, and product category.',
      },
    ],
    results: [
      'Complete workbook reconciled against source datasets with zero formula errors.',
      'Original commercial .xlsx model is protected; custom tailored versions are available on request.',
    ],
    demoUrl: 'https://www.fiverr.com/s/VrD0ogx',
    demoLabel: 'Request a Custom Dashboard',
    githubUrl: 'https://github.com/Moazawad2002/premium-sales-intelligence-dashboard',
    ctaNote:
      'Need a dashboard tailored to your business? I can build a customized Excel or Power BI solution using your own business data, KPIs, and reporting requirements.',
    featured: true,
  },
  {
    id: 'sales-executive-dashboard',
    slug: 'sales-executive-dashboard',
    title: 'Sales Executive Performance Dashboard',
    shortDescription:
      'Interactive quota, branch profitability, and sales commission dashboard built on 3,000 multi-branch sales rows with an 80% cash collection gate.',
    fullDescription:
      'An interactive web-based sales performance and incentive analytics dashboard tracking 3,190,000 EGP in monthly team targets across Cairo, Alexandria, and Mansoura branches (backed by 3,000 regional sales records). Automates 2% net sales commission calculations conditioned on achieving >80% cash collection.',
    category: 'Dashboards',
    categories: ['Dashboards', 'Data Analytics'],
    projectType: 'Interactive Web Analytics Dashboard',
    client: 'Personal / Field Sales Analytics Project',
    technologies: ['React', 'TypeScript', 'Recharts', 'Tailwind CSS', 'Excel Datasets (3,000 Rows)', 'Financial Modeling'],
    status: 'Completed & Live Demo Deployed',
    iconText: 'SE',
    thumbnail: './assets/screenshots/sales-executive/02-executive-performance-overview.png',
    thumbnailLabel: 'Actual Application Screenshot',
    galleryCategories: ['Overview & Personas', 'Branch & Trend Analytics'],
    gallery: [
      {
        src: './assets/screenshots/sales-executive/01-multi-branch-login-personas.png',
        alt: 'Sales Executive Dashboard Multi-Branch Personas',
        caption: 'Role & Branch Persona Switcher — Toggle between executive and regional branch perspectives.',
        category: 'Overview & Personas',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/sales-executive/02-executive-performance-overview.png',
        alt: 'Sales Executive Performance Overview',
        caption: 'Executive Performance Overview — Target attainment, cash collection ratio, and commission eligibility.',
        category: 'Overview & Personas',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/sales-executive/03-branch-profitability-leaderboard.png',
        alt: 'Branch Profitability Leaderboard',
        caption: 'Branch Profitability & Rep Leaderboard — Objective ranking across Cairo, Alexandria, and Mansoura.',
        category: 'Branch & Trend Analytics',
        visualType: 'Actual Screenshot',
      },
      {
        src: './assets/screenshots/sales-executive/04-monthly-trend-regional-share.png',
        alt: 'Monthly Trend and Regional Share',
        caption: 'Monthly Trend & Regional Revenue Share — Visualizes revenue pacing and regional mix.',
        category: 'Branch & Trend Analytics',
        visualType: 'Actual Screenshot',
      },
    ],
    problem:
      'Sales managers lacked transparent quota tracking and frequently paid commissions on uncollected credit invoices, straining company cash flow.',
    solution:
      'Built an interactive React + Recharts analytics dashboard consolidating Cairo, Alexandria, and Mansoura sales datasets with automated 2% tiered commission calculations gated by an 80% cash collection threshold.',
    keyFeatures: [
      {
        title: 'Target vs. Actual Quota Attainment',
        description: 'Tracks 3.19M EGP monthly team quotas with live branch and representative progress bars.',
      },
      {
        title: '80% Cash Collection Commission Gate',
        description: 'Aligns sales incentives with liquidity by conditioning commission release on actual cash collected.',
      },
      {
        title: 'Multi-Branch Leaderboard & Trends',
        description: 'Compares profitability, regional revenue share, and monthly sales velocity across 3 hubs.',
      },
    ],
    results: [
      'Live interactive demo publicly accessible on GitHub Pages with full multi-branch filtering.',
    ],
    demoUrl: 'https://moazawad2002.github.io/sales-executive-dashboard/',
    demoLabel: 'Open Live Demo',
    githubUrl: 'https://github.com/Moazawad2002/sales-executive-dashboard',
    featured: true,
  },
  {
    id: 'company-knowledge-rag',
    slug: 'company-knowledge-assistant-rag',
    title: 'Company Knowledge Assistant (RAG)',
    shortDescription:
      '14-node n8n RAG automation ingesting corporate policy PDFs from Google Drive into Supabase pgvector with Gemini Embeddings and AI Q&A.',
    fullDescription:
      'A complete Retrieval-Augmented Generation (RAG) workflow engineered in n8n ("Nexa Solutions RAG Assistant") with two automated pipelines: (1) Document Ingestion from Google Drive across 5 corporate policy PDFs (HR, Expense, IT Guidelines, Training, and Vacation Policies) chunked and embedded into Supabase Vector Store via Google Gemini Embeddings; and (2) an interactive Form-triggered AI Agent powered by OpenRouter LLM retrieving grounded policy answers.',
    category: 'AI Solutions',
    categories: ['AI Solutions', 'Automation'],
    projectType: 'Custom Business Systems & Automation',
    client: 'Internal / Applied AI Automation Project',
    technologies: [
      'n8n',
      'Supabase Vector Store (pgvector)',
      'Google Gemini Embeddings',
      'OpenRouter Chat Model',
      'LangChain AI Agent',
      'Google Drive API',
    ],
    status: 'Completed & Tested (13 Successful Executions Verified)',
    iconText: 'RG',
    thumbnail: './assets/screenshots/automation/rag-knowledge-assistant.png',
    thumbnailLabel: 'Illustrative Workflow Diagram',
    galleryCategories: ['Workflow Architecture'],
    gallery: [
      {
        src: './assets/screenshots/automation/rag-knowledge-assistant.png',
        alt: 'Company Knowledge Assistant RAG Illustrative Workflow Diagram',
        caption: 'Illustrative Workflow Diagram (Based on Verified 14-Node n8n Export) — Google Drive PDF ingestion + Supabase pgvector semantic retrieval.',
        category: 'Workflow Architecture',
        visualType: 'Illustrative Workflow Diagram',
      },
    ],
    problem:
      'Employees repeatedly ask HR, Finance, and IT teams questions already answered inside scattered PDF policy handbooks, creating avoidable support overhead and inconsistent answers.',
    solution:
      'Built a dual-pipeline n8n RAG workflow that automatically detects new policy PDFs in Google Drive, extracts and chunks text with a Recursive Character Text Splitter, stores Google Gemini embeddings in Supabase pgvector, and serves grounded answers through an OpenRouter-powered AI Agent triggered by an internal Q&A form.',
    keyFeatures: [
      {
        title: 'Automated Google Drive PDF Ingestion',
        description: 'Google Drive Trigger → Download File → Extract from File → Default Data Loader → Recursive Character Text Splitter.',
      },
      {
        title: 'Semantic Vector Storage (Supabase + Gemini)',
        description: 'Generates dense embeddings with Google Gemini and indexes chunks in Supabase Vector Store.',
      },
      {
        title: 'Grounded Employee Q&A Agent',
        description: 'On Form Submission → AI Agent + OpenRouter Chat Model retrieves relevant policy chunks before answering.',
      },
      {
        title: 'Verified Execution History',
        description: 'Tested across 5 real corporate policy PDFs (HR, Expense, IT, Training, Vacation) with 13 successful runs in n8n logs.',
      },
    ],
    results: [
      '14 nodes configured and verified in local n8n SQLite backup with 13 successful test executions.',
      'Ingested and queried 5 structured corporate policy PDFs without manual re-indexing.',
    ],
    featured: true,
  },
  {
    id: 'ai-business-ops-assistant',
    slug: 'ai-business-operations-assistant',
    title: 'AI Business Operations Assistant',
    shortDescription:
      '8-node n8n Telegram AI Agent connected to live business tools via MCP Client, with JavaScript structuring and automated Google Sheets logging.',
    fullDescription:
      'A conversational AI business operations workflow built in n8n that receives operational requests via Telegram, reasons over live connected tools using an MCP (Model Context Protocol) Client and OpenRouter LLM, structures outputs via custom JavaScript nodes, logs operational records to Google Sheets, and replies automatically in Telegram.',
    category: 'AI Solutions',
    categories: ['AI Solutions', 'Automation'],
    projectType: 'Custom Business Systems & Automation',
    client: 'Internal / Applied AI Automation Project',
    technologies: [
      'n8n',
      'Telegram Bot API',
      'LangChain AI Agent',
      'MCP Client Tool',
      'OpenRouter Chat Model',
      'Google Sheets API',
      'JavaScript',
    ],
    status: 'Completed & Tested (8 Successful Executions Verified)',
    iconText: 'AI',
    thumbnail: './assets/screenshots/automation/ai-business-ops-assistant.png',
    thumbnailLabel: 'Illustrative Workflow Diagram',
    galleryCategories: ['Workflow Diagram', 'Actual n8n Screenshot'],
    gallery: [
      {
        src: './assets/screenshots/automation/ai-business-ops-assistant.png',
        alt: 'AI Business Operations Assistant Illustrative Workflow Diagram',
        caption: 'Illustrative Workflow Diagram (Based on Verified 8-Node n8n Export) — Telegram Trigger, AI Agent + MCP Client, Google Sheets logging, and automated reply.',
        category: 'Workflow Diagram',
        visualType: 'Illustrative Workflow Diagram',
      },
      {
        src: './assets/screenshots/automation/n8n-telegram-trigger-actual.png',
        alt: 'Actual n8n Telegram Trigger Node Screenshot',
        caption: 'Actual n8n Screenshot — Telegram Trigger node configuration capturing incoming operational messages.',
        category: 'Actual n8n Screenshot',
        visualType: 'Actual Screenshot',
      },
    ],
    problem:
      'Business operators on the move need a fast messaging interface to query operational tools and log structured actions without opening multiple dashboards or spreadsheets.',
    solution:
      'Designed an 8-node n8n agent workflow combining Telegram Trigger, LangChain AI Agent, MCP Client Tool, and OpenRouter LLM, followed by JavaScript payload formatting, Google Sheets audit logging, and automated Telegram responses.',
    keyFeatures: [
      {
        title: 'Telegram Conversational Interface',
        description: 'Accepts natural-language operational requests directly from Telegram.',
      },
      {
        title: 'MCP Client Tool Integration',
        description: 'Connects the AI Agent to external business tools via Model Context Protocol.',
      },
      {
        title: 'Structured JS Processing & Sheets Audit Log',
        description: 'Parses agent outputs with JavaScript code nodes and appends clean records to Google Sheets.',
      },
    ],
    results: [
      '8 nodes verified in local n8n SQLite backup with 8 successful test executions.',
    ],
    featured: false,
  },
  {
    id: 'gym-feedback-intelligence',
    slug: 'customer-feedback-intelligence-automation',
    title: 'Customer Feedback Intelligence Pipeline',
    shortDescription:
      '16-node n8n automation validating webhook feedback, deduplicating records, extracting structured AI insights, sending Gmail alerts, and generating PDF reports.',
    fullDescription:
      'An end-to-end 16-node n8n customer feedback intelligence pipeline ("GYM Customer Feedback Intelligence"). Ingests branch customer ratings via Webhook, validates payloads in JavaScript, routes valid/invalid records, deduplicates entries in Google Sheets, runs an OpenRouter AI Agent with a Structured Output Parser, merges branch data, notifies management via Gmail, and generates formatted PDF reports via DocuPotion.',
    category: 'Automation',
    categories: ['Automation', 'AI Solutions', 'Data Analytics'],
    projectType: 'Custom Business Systems & Automation',
    client: 'Applied Automation Project (Exported n8n Workflow)',
    technologies: [
      'n8n',
      'Webhooks',
      'JavaScript',
      'Google Sheets API',
      'OpenRouter LLM',
      'Structured Output Parser',
      'Gmail API',
      'DocuPotion PDF',
    ],
    status: 'Completed Workflow Export (Tested in n8n Builder)',
    iconText: 'CF',
    thumbnail: './assets/screenshots/automation/gym-feedback-intelligence.png',
    thumbnailLabel: 'Illustrative Workflow Diagram',
    galleryCategories: ['Workflow Architecture'],
    gallery: [
      {
        src: './assets/screenshots/automation/gym-feedback-intelligence.png',
        alt: 'Customer Feedback Intelligence Illustrative Workflow Diagram',
        caption: 'Illustrative Workflow Diagram (Based on Verified 16-Node n8n JSON Export) — Webhook validation, AI structured extraction, Gmail alert, and DocuPotion PDF report.',
        category: 'Workflow Architecture',
        visualType: 'Illustrative Workflow Diagram',
      },
    ],
    problem:
      'Multi-branch service businesses collect raw customer feedback across forms without automated validation, deduplication, sentiment synthesis, or formatted executive summaries.',
    solution:
      'Engineered a 16-node n8n pipeline that validates incoming webhook fields (customer name, email, branch, rating, feedback) with JavaScript, filters duplicates, extracts structured insights via an AI Agent + Structured Output Parser, consolidates rows in Google Sheets, emails alerts via Gmail, and compiles PDF reports with DocuPotion.',
    keyFeatures: [
      {
        title: 'Webhook Ingestion & JS Schema Validation',
        description: 'Validates required fields and rating integrity before branching via If logic.',
      },
      {
        title: 'Deduplication & Structured AI Parsing',
        description: 'Removes repeat submissions and uses a Structured Output Parser for reliable JSON insights.',
      },
      {
        title: 'Automated Gmail Alerts & PDF Reports',
        description: 'Merges historical sheet data, emails management notifications, and renders DocuPotion PDFs.',
      },
    ],
    results: [
      'Complete 16-node n8n JSON workflow exported and verified with real multi-step node connections.',
    ],
    featured: false,
  },
  {
    id: 'fiverr-automation',
    slug: 'fiverr-automation',
    title: 'Fiverr Automation — Custom Cloud & Workflow Solutions',
    shortDescription:
      'Structured client automation service delivering custom Google Sheets workflows, Apps Script backends, sequential invoicing, approval gates, and automated email/PDF triggers.',
    fullDescription:
      'An active commercial automation service offered on Fiverr providing businesses with tailored Google Workspace and cloud workflow automations. Covers three documented engagement tiers: targeted script automations (email alerts, sequential IDs, data validation), multi-sheet relational workflows with lock-safe writes and automated PDF invoicing, and complete serverless role-based engines with approval gates and audit logs.',
    category: 'Automation',
    categories: ['Automation'],
    projectType: 'Custom Business Systems & Automation',
    client: 'Fiverr Commercial Service Offering',
    technologies: ['Google Apps Script (V8)', 'Google Sheets API', 'JavaScript', 'LockService', 'Automated PDF & Email Triggers'],
    status: 'Active Fiverr Service',
    iconText: 'FA',
    thumbnail: './assets/screenshots/automation/fiverr-automation-workflow.png',
    thumbnailLabel: 'Illustrative Architecture Diagram',
    galleryCategories: ['Workflow Architecture'],
    gallery: [
      {
        src: './assets/screenshots/automation/fiverr-automation-workflow.png',
        alt: 'Fiverr Automation Illustrative Workflow Architecture',
        caption: 'Illustrative Architecture Diagram — Triggered script automation, relational Google Sheets workflows, approval gates, and audit logging.',
        category: 'Workflow Architecture',
        visualType: 'Illustrative Workflow Diagram',
      },
    ],
    problem:
      'Small and medium businesses lose hours each week to manual spreadsheet entry, inconsistent invoice numbering, accidental multi-user overwrites, and missing email/PDF notifications.',
    solution:
      'Delivers custom-built Google Apps Script and cloud workflow automations tailored to each client’s exact operational tables — automating sequential document IDs, PDF invoice generation, email alerts, approval rules, and concurrency-safe writes without monthly SaaS fees.',
    keyFeatures: [
      {
        title: 'Script Automation & Triggers',
        description: 'Automated email notifications, sequential ID generation (e.g., INV-001), and structured input validation.',
      },
      {
        title: 'Multi-Sheet Relational Workflows',
        description: 'Connected Orders, Products, and Customers sheets with custom menu bars, lock-safe writes, and automated PDF invoicing.',
      },
      {
        title: 'Role Access, Approval Gates & Audit Logs',
        description: 'Separates Manager vs. Field views, enforces discount/credit rules, and records tamper-evident audit trails.',
      },
    ],
    results: [
      'Live Fiverr service listing active and available for custom client engagements.',
    ],
    demoUrl: 'https://www.fiverr.com/s/EmrXZg0',
    demoLabel: 'View Fiverr Automation Service',
    featured: false,
  },
  {
    id: 'multi-domain-kpi-analytics',
    slug: 'multi-domain-kpi-and-data-cleaning',
    title: 'Multi-Domain Business KPI & Data Cleaning Analytics',
    shortDescription:
      'Practical data preparation, dataset cleaning, exploratory sales analysis (EDA), and multi-department KPI modeling across Sales, Finance, and Marketing.',
    fullDescription:
      'A curated collection of applied Data Analytics workbooks covering end-to-end dataset cleaning and standardization (Hospital Data cleaning case study) alongside multi-department KPI engineering and Sales Exploratory Data Analysis (Sales & Operations, Finance, Marketing, and Sales EDA).',
    category: 'Data Analytics',
    categories: ['Data Analytics'],
    projectType: 'Data Cleaning, EDA & KPI Modeling',
    client: 'Applied Data Analytics & Training Case Studies',
    technologies: ['Microsoft Excel', 'Data Cleaning', 'Exploratory Data Analysis (EDA)', 'KPI Modeling', 'SQL & Python Foundations'],
    status: 'Completed Analytical Workbooks',
    iconText: 'DA',
    thumbnail: './assets/screenshots/analytics/business-kpi-data-cleaning.png',
    thumbnailLabel: 'Illustrative Analytical Overview',
    galleryCategories: ['Methodology & Structure'],
    gallery: [
      {
        src: './assets/screenshots/analytics/business-kpi-data-cleaning.png',
        alt: 'Multi-Domain KPI and Data Cleaning Workflow',
        caption: 'Illustrative Overview — Hospital dataset standardization workflow + Sales, Finance, Marketing, and Sales EDA KPI framework.',
        category: 'Methodology & Structure',
        visualType: 'Illustrative Workflow Diagram',
      },
    ],
    problem:
      'Raw operational datasets often contain inconsistent formats, duplicate records, missing values, and unstandardized labels that distort KPI reporting and management decisions.',
    solution:
      'Executed structured data auditing, cleaning, deduplication, and schema standardization workflows on raw healthcare and commercial datasets, then built clean multi-department KPI sheets covering Sales & Operations, Finance, Marketing, and Sales EDA.',
    keyFeatures: [
      {
        title: 'Systematic Data Cleaning & Standardization',
        description: 'Audits anomalies, normalizes dates and text fields, handles missing values, and removes duplicates.',
      },
      {
        title: 'Cross-Functional Business KPI Modeling',
        description: 'Tracks structured Sales & Operations, Finance, and Marketing performance indicators.',
      },
      {
        title: 'Exploratory Data Analysis (Sales EDA)',
        description: 'Surfaces revenue distributions, outlier patterns, and segment trends from raw tables.',
      },
    ],
    results: [
      'Verified analytical workbooks demonstrating practical data cleaning and cross-functional KPI formulation.',
    ],
    featured: false,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getProjectsByFilter(filter: 'All' | PortfolioCategory): ProjectItem[] {
  if (filter === 'All') return PROJECTS;
  return PROJECTS.filter((p) => p.categories.includes(filter));
}
