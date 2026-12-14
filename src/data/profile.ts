export interface SkillGroup {
  title: string;
  items: string[];
}

export interface ServiceItem {
  title: string;
  description: string;
  deliverables: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  summary: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export const PROFILE = {
  brandName: 'Moaz Awad — Smart Business Solutions',
  name: 'Moaz Awad',
  greeting: "Hi, I'm Moaz Awad",
  headline: 'Business Solutions Developer',
  positioning:
    'Helping businesses streamline operations and scale through custom business systems, interactive dashboards, workflow automation, and data analytics.',
  avatar: './assets/images/branding/moaz-logo-original.png',
  location: 'Alexandria, Egypt • Remote Worldwide',
  languages: ['Arabic (Native)', 'English (Fluent)'],
  contact: {
    email: 'solutionsmoaz@gmail.com',
    formEndpoint: 'https://formsubmit.co/ajax/solutionsmoaz@gmail.com',
    whatsappDisplay: '+20 102 158 1984',
    whatsappUrl: 'https://wa.me/201021581984',
    linkedinUrl: 'https://www.linkedin.com/in/moaz-awad-649911376',
    githubUrl: 'https://github.com/Moazawad2002',
    fiverrDashboardUrl: 'https://www.fiverr.com/s/VrD0ogx',
    fiverrAutomationUrl: 'https://www.fiverr.com/s/EmrXZg0',
  },
  about: {
    title: 'About Me',
    paragraphs: [
      'I am a Business Solutions Developer and Accounting & Information Systems graduate from Egypt-Japan University for Science and Technology (E-JUST, Class of 2025). My background combines financial accounting discipline, business process design, full-stack software development, workflow automation, AI integration, and data analytics.',
      'I build practical systems that solve everyday operational bottlenecks — eliminating phantom inventory, enforcing discount and credit controls, automating repetitive reporting, connecting fragmented business tools, and transforming raw operational records into clear executive insights.',
    ],
    pillars: [
      {
        title: 'Operational & Financial Control',
        description:
          'Grounded in managerial accounting, double-entry inventory ledgers, receivables aging, margin analysis, and internal controls.',
      },
      {
        title: 'Custom Business Systems & Automation',
        description:
          'Building web ERPs, native Windows desktop applications, and automated workflows with strict role-based security.',
      },
      {
        title: 'AI & Data Analytics',
        description:
          'Designing n8n workflows, RAG knowledge assistants, Power Query ETL pipelines, and interactive KPI dashboards that cut manual work.',
      },
    ],
  },
  services: [
    {
      title: 'Custom Business Systems & Automation',
      description:
        'Web and desktop management systems paired with n8n and cloud workflow automation tailored to real commercial operations — sales, orders, inventory, branches, and approvals.',
      deliverables: [
        'Multi-branch scoping & role-based permissions',
        'Real-time stock reservations & movement ledgers',
        'n8n multi-step automation & webhook pipelines',
      ],
    },
    {
      title: 'Interactive Dashboards & BI',
      description:
        'Executive and operational dashboards that turn fragmented spreadsheets and databases into live, filterable decision intelligence.',
      deliverables: [
        'Executive sales, margin & branch comparison KPIs',
        'Excel Power Query (M), DAX & dynamic array models',
        'Custom React / Recharts & Power BI reporting views',
      ],
    },
    {
      title: 'AI Solutions & Knowledge Assistants',
      description:
        'Practical AI workflows grounded in your actual company policies, databases, and operational tools — with zero fabricated figures.',
      deliverables: [
        'RAG assistants over company PDFs (Supabase pgvector)',
        'Tool-augmented AI agents via Telegram & MCP',
        'Structured AI classification & feedback intelligence',
      ],
    },
    {
      title: 'Data Analytics & Reporting',
      description:
        'End-to-end data cleaning, exploratory analysis, and structured financial & operational KPI reporting.',
      deliverables: [
        'Dataset auditing, cleaning & schema standardization',
        'SQL extraction, Pareto 80/20 & DSO aging analysis',
        'Automated management & PDF reporting pipelines',
      ],
    },
    {
      title: 'System Integration & Cloud Tools',
      description:
        'Connecting spreadsheets, databases, messaging apps, email, and PDF generators to eliminate repetitive manual data entry.',
      deliverables: [
        'Google Workspace & Apps Script (V8) integrations',
        'Telegram, Gmail & REST API workflow connections',
        'Automated notifications, logging & audit trails',
      ],
    },
    {
      title: 'Database Architecture & Security',
      description:
        'Relational schema design and PostgreSQL Row-Level Security (RLS) policies that protect business data and prevent rounding or stock drift.',
      deliverables: [
        'PostgreSQL 16 & Supabase schema modeling',
        'Territory & branch isolation via RLS policies',
        'Tamper-evident audit logs & precision controls',
      ],
    },
  ] as ServiceItem[],
  skillGroups: [
    {
      title: 'Programming & Development',
      items: ['TypeScript', 'JavaScript (ES6+)', 'React 18 / 19', 'Next.js 15', 'Node.js', 'Express.js', 'Tailwind CSS', 'Vite', 'HTML5 & CSS3'],
    },
    {
      title: 'Custom Business Systems & Automation',
      items: ['Distribution Management (DMS)', 'Multi-Branch ERP', 'Electron Desktop Apps', 'Odoo ERP', 'Oracle Digital Accounting', 'n8n Workflow Automation', 'Google Apps Script (V8)'],
    },
    {
      title: 'AI & Intelligent Workflows',
      items: ['RAG Knowledge Systems', 'LangChain AI Agents (n8n)', 'Supabase pgvector', 'Google Gemini Embeddings', 'OpenRouter LLMs', 'MCP Client Tools', 'Structured Output Parsing'],
    },
    {
      title: 'Data Analytics & BI',
      items: ['Microsoft Excel (Advanced)', 'Power Query (M)', 'DAX & Dynamic Arrays', 'Power BI', 'Recharts', 'SQL Data Analysis', 'Python (Data Foundations)', 'Data Cleaning & EDA'],
    },
    {
      title: 'Integrations & Reporting',
      items: ['Webhooks & REST APIs', 'Google Sheets API', 'Telegram & Gmail Automation', 'DocuPotion PDF Generation', 'Executive KPI Dashboards', 'Receivables Aging & DSO'],
    },
    {
      title: 'Databases & Infrastructure',
      items: ['PostgreSQL 16', 'Supabase Auth & RLS', 'Prisma ORM', 'Docker Compose', 'Git & GitHub', 'Vercel & GitHub Pages'],
    },
  ] as SkillGroup[],
  education: {
    degree: "Bachelor's Degree in Accounting and Information Systems",
    institution: 'Egypt-Japan University for Science and Technology (E-JUST)',
    period: '2021 – 2025',
    coursework:
      'Financial & Managerial Accounting, Management Information Systems (MIS), Database Management Systems, Corporate Finance, Business Intelligence.',
  },
  experience: [
    {
      role: 'Financial & Banking Operations Intern',
      organization: 'Commercial International Bank (CIB)',
      period: 'Internship',
      summary:
        'Gained hands-on insights into retail banking operations, corporate financial workflows, and customer service standards. Supported senior accountants in reviewing transaction entries and analyzing customer financial profiles for credit assessment.',
    },
    {
      role: 'Digital Accounting Trainee',
      organization: 'Oracle (via DEPI — Digital Egypt Pioneers Initiative)',
      period: 'Training Program',
      summary:
        'Completed comprehensive practical training focused on Oracle Digital Accounting infrastructure and ledger automation. Practiced mapping traditional accounting cycles and cost accounting data onto modern cloud-based ERP systems.',
    },
  ] as ExperienceItem[],
  certifications: [
    { title: 'Odoo ERP Diploma Certificate', issuer: 'Odoo' },
    { title: 'AI Engineer Certificate', issuer: 'Applied AI Engineering & Analytics' },
  ] as CertificationItem[],
};
