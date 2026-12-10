/**
 * Central Portfolio Configuration — Savana Avinash
 * Deep Slate (#091016), Steel Sky Blue (#5895B0), Muted Olive (#8D9B71), Warm Khaki (#C7BEA5)
 */

export const portfolioData = {
  profile: {
    brand: 'avinash',
    fullName: 'Savana Avinash',
    firstName: 'Avinash',
    role: 'Data Analyst',
    subtitle:
      'I turn complex data into actionable insights, interactive dashboards, and visual stories that drive impact.',
    summary:
      'Final-year B.Tech CSE (Data Science) student (8.23 CGPA) at Mohan Babu University skilled in Python, SQL, Power BI, Tableau, Excel, and statistical storytelling—seeking entry-level Data Analyst roles.',
    location: 'Tirupati, Andhra Pradesh, India',
    email: 'avinashsavana@gmail.com',
    avatarPath: '/avatar.png',
    resumePath: '/Resume.pdf',
    socials: {
      github: 'https://github.com/AvinashSavana07',
      linkedin: 'https://www.linkedin.com/in/avinash-savana',
      email: 'mailto:avinashsavana@gmail.com',
    },
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'connect', label: 'Connect' },
  ],

  testimonial: {
    quote:
      'Avinash turned our raw data into interactive dashboards that revealed critical growth insights. Highly recommended!',
    author: 'Sarah Jenkins',
    role: 'Product Lead & Analytics Director',
  },

  orbitalTechStack: [
    { id: 'python', name: 'Python', posClass: 'top-[4%] left-[12%] sm:left-[15%]', rotate: -10, delay: 0 },
    { id: 'sql', name: 'SQL', posClass: 'top-[6%] right-[11%] sm:right-[13%]', rotate: 11, delay: 0.35 },
    { id: 'powerbi', name: 'Power BI', posClass: 'top-[29%] -left-2 sm:left-[2%]', rotate: -8, delay: 0.7 },
    { id: 'tableau', name: 'Tableau', posClass: 'top-[28%] -right-2 sm:right-[1%]', rotate: 9, delay: 1.05 },
    { id: 'pandas', name: 'Pandas', posClass: 'top-[54%] -left-3 sm:left-[0%]', rotate: 7, delay: 1.4 },
    { id: 'excel', name: 'Excel', posClass: 'top-[53%] -right-3 sm:right-[0%]', rotate: -9, delay: 1.75 },
    { id: 'streamlit', name: 'Streamlit', posClass: 'bottom-[15%] left-[6%] sm:left-[9%]', rotate: -6, delay: 2.1 },
    { id: 'github', name: 'Git / GitHub', posClass: 'bottom-[14%] right-[5%] sm:right-[8%]', rotate: 8, delay: 2.45 },
  ],

  skillsCategories: [
    {
      title: 'Data Analytics & BI',
      accent: 'steel',
      description: 'Executive dashboards, KPI modeling, and decision-ready visual storytelling.',
      items: [
        'Power BI (DAX)',
        'Tableau',
        'Exploratory Data Analysis (EDA)',
        'Statistical Analysis',
        'Hypothesis Testing',
        'Data Storytelling',
      ],
    },
    {
      title: 'Programming & Data Science',
      accent: 'olive',
      description: 'Data wrangling, numerical workflows, and analytical programming.',
      items: [
        'Python',
        'SQL',
        'Pandas',
        'NumPy',
        'SciPy',
        'R',
        'Java (OOP)',
      ],
    },
    {
      title: 'Databases',
      accent: 'sand',
      description: 'Relational data warehousing, star schemas, and complex analytical querying.',
      items: [
        'PostgreSQL',
        'MySQL',
        'SQLite',
        'Star Schema Modeling',
        'CTEs & Window Functions',
        'ETL Pipelines',
      ],
    },
    {
      title: 'Tools',
      accent: 'steel',
      description: 'Spreadsheets, interactive web apps, and collaborative version control.',
      items: [
        'Microsoft Excel',
        'Git & GitHub',
        'Streamlit',
        'Plotly',
        'Jupyter Notebook',
        'Power BI Desktop',
      ],
    },
  ],

  projects: [
    {
      id: 'ntpc-performance-dashboard',
      title: 'NTPC Performance Dashboard',
      subtitle: 'Power Generation & Financial Analytics (FY2016–FY2026)',
      badge: 'Flagship BI & SQL Capstone',
      featured: true,
      thumbnail: '/images/pbi_01_executive_overview.png',
      architecturePreview: '/images/00_project_architecture.png',
      description:
        'Consolidated 11 fiscal years (FY16–FY26) of verified NTPC operational, financial, and 39-station coal registry disclosures into a 9-table SQLite star schema (27 SQL queries), 5-page Power BI suite (28 DAX measures), 7-tab Excel model, and live Streamlit app.',
      metrics: [
        { label: 'Revenue Growth', value: '2.38x' },
        { label: 'RE Expansion', value: '16.05 GW' },
        { label: 'SQL & DAX', value: '27 / 28' },
      ],
      highlights: [
        'Revenue grew 2.38x (₹78.7k Cr → ₹1,87.4k Cr) with EBITDA margin expanding +487 bps to 30.79%',
        'Renewable capacity tripled 3.16x to 16.05 GW (26.75% of 60 GW 2032 clean-energy target)',
        'Statistical coupling verified between Gross Generation (BU) and Revenue (Pearson r = 0.96)',
      ],
      tags: ['Python', 'Pandas', 'SQLite / SQL', 'Power BI (DAX)', 'Streamlit', 'Excel'],
      githubUrl: 'https://github.com/AvinashSavana07/NTPC-Data-Analytics',
      liveUrl: 'https://ntpc-data-analytics.streamlit.app',
      sqlSnippet: `SELECT 
  g.financial_year,
  g.total_gross_gen_bu,
  f.revenue_cr,
  ROUND(f.revenue_cr / g.total_gross_gen_bu, 2) AS revenue_cr_per_bu,
  ROUND(
    (f.revenue_cr - LAG(f.revenue_cr) OVER (ORDER BY f.fy_end_year)) * 100.0
    / LAG(f.revenue_cr) OVER (ORDER BY f.fy_end_year), 2
  ) AS revenue_yoy_pct
FROM power_generation g
JOIN ntpc_financials f ON g.financial_year = f.financial_year
ORDER BY g.fy_end_year;`,
    },
    {
      id: 'customer-churn-analytics',
      title: 'Customer Churn Analytics',
      subtitle: 'Retention Cohort & Predictive Risk Scoring',
      badge: 'Predictive & BI Showcase',
      featured: false,
      thumbnailType: 'churn',
      description:
        'End-to-end subscription churn analysis identifying high-risk account cohorts across billing cycles, support ticket latency, and product adoption signals with executive retention KPIs.',
      metrics: [
        { label: 'Target Recall', value: '87.4%' },
        { label: 'Churn Drop', value: '-18.4%' },
        { label: 'Cohort Span', value: '24 Mos' },
      ],
      highlights: [
        'Segmented active vs. at-risk cohorts using SQL window functions and engagement decay windows',
        'Surface key retention drivers (ticket latency & onboarding velocity) in clean interactive KPI views',
      ],
      tags: ['Python', 'Pandas', 'PostgreSQL', 'Power BI', 'Tableau'],
      githubUrl: 'https://github.com/AvinashSavana07',
      liveUrl: '',
      sqlSnippet: `WITH engagement_window AS (
  SELECT
    account_id,
    COUNT(session_id) AS sessions_90d,
    MAX(activity_date) AS last_seen_date
  FROM product_events
  WHERE activity_date >= CURRENT_DATE - INTERVAL '90 days'
  GROUP BY account_id
)
SELECT account_id, sessions_90d, last_seen_date
FROM engagement_window
WHERE sessions_90d < 5;`,
    },
    {
      id: 'student-grade-tracker',
      title: 'Student Grade Tracker',
      subtitle: 'Academic GPA & Cohort Distribution Utility',
      badge: 'Java & Data Structures',
      featured: false,
      thumbnailType: 'grades',
      description:
        'Structured academic analytics and GPA computation utility built during the CodeAlpha internship to track student score distributions, average benchmarks, and grade-band thresholds.',
      metrics: [
        { label: 'Class Avg', value: '86.4%' },
        { label: 'Top Score', value: '98.0%' },
        { label: 'Accuracy', value: '100%' },
      ],
      highlights: [
        'Modular Java OOP pipeline with validated grade ingestion and instant statistical rollups',
        'Computes mean, min/max percentiles, and cohort grade band counts cleanly',
      ],
      tags: ['Java', 'OOP', 'Collections', 'Data Validation', 'Git'],
      githubUrl: 'https://github.com/AvinashSavana07',
      liveUrl: '',
      sqlSnippet: `double classAverage = grades.stream()
    .mapToDouble(Double::doubleValue)
    .average()
    .orElse(0.0);`,
    },
  ],

  timeline: [
    {
      type: 'Experience',
      role: 'Java Programming Intern',
      organization: 'CodeAlpha',
      period: 'Internship',
      location: 'Remote',
      highlights: [
        'Engineered modular object-oriented Java applications including the Student Grade Tracker utility.',
        'Applied structured collections, input validation, and clean algorithmic reporting.',
        'Managed code milestones and iterative pull workflows via Git and GitHub.',
      ],
      tags: ['Java', 'OOP', 'Data Structures', 'Git & GitHub'],
    },
    {
      type: 'Education',
      role: 'B.Tech in Computer Science and Engineering (Data Science)',
      organization: 'Mohan Babu University',
      period: '2023 – 2027 (Expected)',
      location: 'Tirupati, Andhra Pradesh',
      highlights: [
        'Academic Standing: 8.23 / 10 CGPA (Final-year Data Science concentration).',
        'Prior Academics: Class XII — 95.1% · Class X — 100%.',
        'Applied coursework in Database Modeling, Python EDA, Statistical Inference, and BI Dashboards.',
      ],
      tags: ['CGPA: 8.23 / 10', 'Class XII: 95.1%', 'Class X: 100%'],
    },
  ],

  certifications: [
    { name: 'SQL for Data Analysis', issuer: 'LinkedIn Learning', date: 'Sep 2026', track: 'SQL' },
    { name: 'SQL Hands-On Practice: Solve Business Problems', issuer: 'LinkedIn Learning', date: 'Sep 2026', track: 'SQL' },
    { name: 'Excel: Managing and Analyzing Data', issuer: 'LinkedIn Learning', date: 'Sep 2026', track: 'Excel' },
    { name: 'Learning Excel: Data Analysis (2025)', issuer: 'LinkedIn Learning', date: 'Sep 2026', track: 'Excel' },
    { name: 'Excel: Charts and Graphs In Depth', issuer: 'LinkedIn Learning', date: 'Sep 2026', track: 'Excel' },
    { name: 'Analytical Thinking to Drive Insights', issuer: 'LinkedIn Learning', date: 'Sep 2026', track: 'Analytics' },
    { name: 'Telling Stories with Data', issuer: 'LinkedIn Learning', date: 'Sep 2026', track: 'Storytelling' },
    { name: 'Stakeholder Communication Strategies that Stick', issuer: 'LinkedIn Learning', date: 'Sep 2026', track: 'Storytelling' },
  ],
};
