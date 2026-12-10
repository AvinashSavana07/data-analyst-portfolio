/**
 * Central Portfolio Configuration — Savana Avinash
 * Swap your resume PDF (`public/resume.pdf`), avatar (`public/avatar.png`),
 * project screenshots (`public/images/`), and social links cleanly here.
 */

export const portfolioData = {
  profile: {
    brand: 'avinash',
    fullName: 'Savana Avinash',
    firstName: 'Avinash',
    role: 'Data Analyst',
    subtitle:
      'I turn complex datasets into clean, interactive dashboards and actionable insights.',
    summary:
      'Final-year B.Tech CSE (Data Science) student (8.23 CGPA) at Mohan Babu University with hands-on skills in Python, SQL, Power BI, Excel, and statistical analysis—building end-to-end analytics pipelines from data cleaning and SQL star schemas to executive dashboards.',
    location: 'Tirupati, Andhra Pradesh, India',
    email: 'avinashsavana@gmail.com',
    avatarPath: '/avatar.png',
    resumePath: '/resume.pdf',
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

  heroHighlight: {
    eyebrow: 'Featured Project',
    title: 'NTPC Data Analytics Dashboard',
    description:
      'Multi-page Power BI & live Streamlit analytics evaluating 11 years of financials (FY16–FY26), 9-table SQLite star schema & 27 SQL queries.',
    liveUrl: 'https://ntpc-data-analytics.streamlit.app',
    repoUrl: 'https://github.com/AvinashSavana07/NTPC-Data-Analytics',
  },

  orbitalTechStack: [
    { name: 'Python', tag: 'Pandas · NumPy', position: 'top-left', rotate: -7, delay: 0 },
    { name: 'SQL', tag: 'CTEs · Window Fns', position: 'top-right', rotate: 6, delay: 0.45 },
    { name: 'Power BI', tag: '28 DAX Measures', position: 'mid-left', rotate: -5, delay: 0.9 },
    { name: 'Streamlit', tag: 'Live Web BI', position: 'mid-right', rotate: 7, delay: 1.35 },
    { name: 'GitHub', tag: 'Version Control', position: 'bottom-left', rotate: -4, delay: 1.8 },
  ],

  skillsCategories: [
    {
      title: 'Data Analytics & BI',
      accent: 'steel',
      description: 'Executive reporting, exploratory analysis, and statistical storytelling.',
      items: [
        'Power BI (DAX)',
        'Microsoft Excel',
        'Tableau',
        'Streamlit',
        'Plotly',
        'Exploratory Data Analysis (EDA)',
        'Statistical Analysis',
        'Hypothesis Testing',
        'Data Storytelling',
      ],
    },
    {
      title: 'Programming',
      accent: 'olive',
      description: 'Data manipulation, numerical computing, and clean software design.',
      items: [
        'Python',
        'Pandas',
        'NumPy',
        'SciPy',
        'Matplotlib & Seaborn',
        'Java (OOP)',
      ],
    },
    {
      title: 'Databases & Modeling',
      accent: 'sand',
      description: 'Relational warehousing, ETL pipelines, and query optimization.',
      items: [
        'SQL (SQLite)',
        'Star Schema Modeling',
        'CTEs & Subqueries',
        'Window Functions (LAG, RANK)',
        'Joins & Aggregations',
        'ETL Pipelines & Data Cleaning',
        'Data Provenance Governance',
      ],
    },
    {
      title: 'Tools',
      accent: 'steel',
      description: 'Reproducible research, collaboration, and executive presentation.',
      items: [
        'Git',
        'GitHub',
        'Jupyter Notebook',
        'Power BI Desktop',
        'VS Code',
        'Executive PDF & PPTX Reporting',
      ],
    },
  ],

  projects: [
    {
      id: 'ntpc-data-analytics',
      title: 'NTPC Data Analytics',
      subtitle: 'Power Generation & Financial Performance (FY2016–FY2026)',
      badge: 'Featured Analytics Capstone',
      thumbnail: '/images/pbi_01_executive_overview.png',
      architecturePreview: '/images/00_project_architecture.png',
      description:
        'Consolidated 11 fiscal years (FY16–FY26) of NTPC audited financials, fuel-wise generation, renewable expansion, and 39 coal stations into a 9-table SQLite star schema (27 SQL queries), 5-page Power BI suite (28 DAX measures), 7-tab Excel model, and live Streamlit app.',
      highlights: [
        '2.38x Revenue Growth (₹78.7k Cr → ₹1,87.4k Cr) & +487 bps EBITDA margin expansion',
        '3.16x Renewable Capacity Expansion (16.05 GW; 26.75% of 60 GW 2032 target)',
        'Pearson r = 0.96 (p < 0.005) coupling between generation and CERC tariff revenue',
      ],
      tags: ['Python (Pandas, NumPy)', 'SQLite & SQL', 'Power BI (DAX)', 'Streamlit', 'Excel'],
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
      id: 'student-grade-tracker',
      title: 'Student Grade Tracker',
      subtitle: 'Academic Performance & GPA Computation Engine',
      badge: 'Software & Data Logic',
      thumbnail: null, // Swap in a screenshot at `/images/student-grade-tracker.png` anytime
      description:
        'Structured grade management and statistical summary application engineered to ingest student assessment records, calculate weighted GPAs, identify top/at-risk grade bands, and generate clean summary scorecards.',
      highlights: [
        'Modular object-oriented architecture with clean input validation & score aggregation',
        'Automated average, highest/lowest percentile, and letter-grade distribution metrics',
        'Ready to swap in repository screenshots and custom live demo links via portfolioData.js',
      ],
      tags: ['Java', 'OOP', 'Collections', 'Data Validation', 'Reporting'],
      githubUrl: 'https://github.com/AvinashSavana07',
      liveUrl: '',
      sqlSnippet: `// Core GPA & Cohort Summary Logic
double average = scores.stream()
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
        'Designed and built modular object-oriented Java applications, including structured data-processing utilities like the Student Grade Tracker.',
        'Applied clean data structures, exception handling, and algorithmic validation to ensure accurate metric calculations and reliable program output.',
        'Maintained clean source history and iterative milestones using Git and GitHub.',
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
        'Academic Standing: 8.23 / 10 CGPA (Final-year Data Science specialization).',
        'Prior Academics: Class XII — 95.1% · Class X — 100%.',
        'Core focus in SQL relational modeling, Python statistical EDA, and Business Intelligence dashboards.',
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
