/**
 * Portfolio content for Savana Avinash.
 * All project metrics, images, SQL/DAX excerpts, and deliverable links are
 * sourced directly from the NTPC-Data-Analytics repository (FY2016–FY2026).
 */

const NTPC_REPO = 'https://github.com/AvinashSavana07/NTPC-Data-Analytics';
const NTPC_LIVE = 'https://ntpc-data-analytics.streamlit.app';

export const portfolioData = {
  profile: {
    brand: 'avinash',
    fullName: 'Savana Avinash',
    firstName: 'Avinash',
    role: 'Data Analyst',
    subtitle:
      'I turn complex data into clear analysis, useful dashboards, and decisions people can act on.',
    summary:
      'Final-year B.Tech CSE (Data Science) student (8.23 CGPA) at Mohan Babu University skilled in Python, SQL, Power BI, Tableau, Excel, Streamlit, and statistical storytelling—seeking entry-level Data Analyst roles.',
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
    { id: 'projects', label: 'Work' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'About' },
    { id: 'connect', label: 'Contact' },
  ],

  heroStats: [
    { value: '11', label: 'fiscal years' },
    { value: '9', label: 'star-schema tables' },
    { value: '27', label: 'SQL queries' },
    { value: '24', label: 'live DAX measures' },
  ],

  skillsCategories: [
    {
      title: 'Data Analytics',
      accent: 'steel',
      description: 'Exploratory insights, statistical testing, and narrative dashboards.',
      items: [
        'Exploratory Data Analysis (EDA)',
        'Statistical Analysis',
        'Hypothesis Testing',
        'Data Cleaning',
        'KPI Modeling',
        'Data Storytelling',
      ],
    },
    {
      title: 'Programming & SQL',
      accent: 'olive',
      description: 'Analytical scripting, numerical workflows, and business-problem SQL.',
      items: [
        'Python',
        'SQL',
        'Pandas',
        'NumPy',
        'SciPy',
        'CTEs & Window Functions',
        'R',
      ],
    },
    {
      title: 'BI & Visualization',
      accent: 'sand',
      description: 'Interactive executive dashboards and live analytical web apps.',
      items: [
        'Power BI (DAX)',
        'Tableau',
        'Streamlit',
        'Plotly',
        'Matplotlib & Seaborn',
        'Executive Dashboards',
      ],
    },
    {
      title: 'Data Engineering & Tools',
      accent: 'steel',
      description: 'Relational warehousing, spreadsheet models, and versioned workflows.',
      items: [
        'Microsoft Excel',
        'SQLite',
        'PostgreSQL',
        'MySQL',
        'ETL Pipelines',
        'Star Schema Modeling',
        'Jupyter Notebook',
        'Git & GitHub',
      ],
    },
  ],

  ntpcGallery: [
    {
      id: 'executive',
      shortLabel: '01 Executive',
      label: 'Executive Overview',
      overline: 'POWER BI · PAGE 1 OF 5',
      src: '/images/pbi_01_executive_overview.png',
      alt: 'NTPC Power BI Desktop Page 1 — Executive Overview dashboard',
      caption:
        '87.79 GW operational capacity, 2.37K BU cumulative gross generation, ₹1.43M Cr cumulative revenue, ₹166,451 Cr net profit, and 18.29% RE capacity share with zero-based dual axes.',
    },
    {
      id: 'generation',
      shortLabel: '02 Generation',
      label: 'Power Generation',
      overline: 'POWER BI · PAGE 2 OF 5',
      src: '/images/pbi_02_power_generation.png',
      alt: 'NTPC Power BI Desktop Page 2 — Power Generation dashboard',
      caption:
        '2,367.0 BU gross and 2,204.6 BU net output (6.86% auxiliary consumption), fuel-wise mix (MU), and NTPC vs. All-India Coal PLF outperformance (+6.5 to +18.7 pp).',
    },
    {
      id: 'financials',
      shortLabel: '03 Financials',
      label: 'Financial Performance',
      overline: 'POWER BI · PAGE 3 OF 5',
      src: '/images/pbi_03_financial_performance.png',
      alt: 'NTPC Power BI Desktop Page 3 — Financial Performance dashboard',
      caption:
        'FY16–FY26 profitability margins (29.82% avg EBITDA, 30.79% FY26), Debt-to-Equity down to 1.32x, +32.8% peak FY23 YoY revenue growth, and 6-column summary matrix.',
    },
    {
      id: 'renewables',
      shortLabel: '04 Renewables',
      label: 'Renewable Energy',
      overline: 'POWER BI · PAGE 4 OF 5',
      src: '/images/pbi_04_renewable_energy.png',
      alt: 'NTPC Power BI Desktop Page 4 — Renewable Energy dashboard',
      caption:
        '16.05 GW renewable capacity (10.65 GW Solar, up 9.2x since FY21), 119.44 BU cumulative RE generation, Solar vs. Wind CUF trends, and 26.75% progress to the 60 GW 2032 goal.',
    },
    {
      id: 'plants',
      shortLabel: '05 Plants',
      label: 'Plant Performance',
      overline: 'POWER BI · PAGE 5 OF 5',
      src: '/images/pbi_05_plant_performance.png',
      alt: 'NTPC Power BI Desktop Page 5 — Plant Performance dashboard',
      caption:
        'Official 39-station coal registry (67,364 MW; largest Vindhyachal 4,760 MW), regional capacity mix, and illustrative calibrated sample PLF drilldowns (74.55% avg).',
    },
    {
      id: 'architecture',
      shortLabel: '06 Architecture',
      label: 'Pipeline Architecture',
      overline: 'END-TO-END PIPELINE',
      src: '/images/00_project_architecture.png',
      alt: 'NTPC end-to-end data analytics pipeline architecture diagram',
      caption:
        '4-layer pipeline: verified public disclosures → 4 Python ETL & EDA notebooks → 9-table SQLite star schema (27 queries) → Power BI, Streamlit, Excel, PDF & PPTX.',
    },
  ],

  ntpcDeliverables: [
    { label: 'Power BI Project (.pbip)', href: `${NTPC_REPO}/blob/main/powerbi/NTPC_Dashboard.pbip` },
    { label: 'Power BI PDF (5 Pages)', href: `${NTPC_REPO}/blob/main/powerbi/NTPC_Dashboard.pdf` },
    { label: 'Streamlit Live App', href: NTPC_LIVE },
    { label: 'Excel Workbook (7 Tabs)', href: `${NTPC_REPO}/blob/main/excel/NTPC_Analytics.xlsx` },
    { label: 'SQL Queries (27)', href: `${NTPC_REPO}/blob/main/sql/analysis_queries.sql` },
    { label: 'DAX Library (28 Measures)', href: `${NTPC_REPO}/blob/main/powerbi/DAX_Measures.md` },
    { label: 'Executive Report (PDF)', href: `${NTPC_REPO}/blob/main/reports/Project_Report.pdf` },
    { label: 'Presentation (13 Slides)', href: `${NTPC_REPO}/blob/main/reports/Project_Presentation.pdf` },
  ],

  dataProvenanceNote:
    'Data integrity: Financials, capacity, generation, operational KPIs, coal supply, and the 39-station coal registry reflect Actual Reported NTPC disclosures and Calculated metrics. Station-level multi-year PLF on Page 5 is explicitly tagged Illustrative Sample calibrated to NTPC’s actual fleet PLF.',

  projects: [
    {
      id: 'ntpc-performance-dashboard',
      title: 'NTPC Power & Financial Analytics',
      subtitle: 'India’s Largest Integrated Power Utility · FY2016–FY2026',
      badge: 'Flagship BI & SQL Case Study',
      featured: true,
      thumbnail: '/images/pbi_01_executive_overview.png',
      architecturePreview: '/images/00_project_architecture.png',
      description:
        'Consolidated 11 fiscal years (FY16–FY26) of verified NTPC operational, financial, coal-supply, and 39-station registry disclosures into a 9-table SQLite star schema (27 SQL queries), 5-page Power BI suite (.pbip with PBIR + TMDL, 24 live DAX measures / 28-measure reference library), matching 5-page Streamlit web app, and 7-tab formula-driven Excel model.',
      metrics: [
        { label: 'Revenue Growth', value: '2.38x' },
        { label: 'RE Capacity', value: '16.05 GW' },
        { label: 'FY26 EBITDA %', value: '30.79%' },
      ],
      highlights: [
        'Revenue grew 2.38x (₹78.7k Cr → ₹187.4k Cr, 9.06% CAGR); attributable net profit rose 2.43x to ₹24,681.7 Cr (Group PAT: ₹27,546 Cr in FY26).',
        'EBITDA margin expanded +487 bps (25.92% → 30.79%, 29.82% 11-year average) while Debt-to-Equity improved from 1.69x (FY20) to 1.32x (FY26).',
        'Renewable capacity surged 3.16x to 16.05 GW (18.29% share), led by 9.2x Solar expansion to 10.65 GW — reaching 26.75% of the 60 GW 2032 target.',
        'NTPC coal plants outperformed the All-India CEA PLF benchmark by +6.5 to +18.7 pp; captive coal output quadrupled 4.16x (11.0 → 45.8 MMT) and trade receivables dropped from 70 to 31 days.',
        'Verified strong positive coupling between Gross Generation (BU) and Consolidated Revenue (₹ Cr): Pearson r = 0.96 (p < 0.005).',
      ],
      tags: ['Python', 'Pandas', 'SQLite / SQL', 'Power BI (DAX)', 'Streamlit', 'Excel', 'Plotly'],
      githubUrl: NTPC_REPO,
      liveUrl: NTPC_LIVE,
      codeLabel: 'SQL Query Q17 — Revenue Realization per Billion Unit (BU)',
      sqlSnippet: `SELECT
  g.financial_year,
  g.total_gross_gen_bu,
  f.revenue_cr,
  ROUND(f.revenue_cr / g.total_gross_gen_bu, 2) AS revenue_cr_per_bu,
  ROUND(f.net_profit_cr / g.total_gross_gen_bu, 2) AS pat_cr_per_bu
FROM power_generation g
JOIN ntpc_financials f
  ON g.financial_year = f.financial_year
ORDER BY g.fy_end_year;`,
    },
    {
      id: 'ntpc-generation-fleet',
      title: 'Power Generation & Fleet Efficiency',
      subtitle: 'Fuel Mix, Coal PLF Benchmarking & 39-Station Registry',
      badge: 'SQL & Operations Module',
      featured: false,
      thumbnail: '/images/pbi_02_power_generation.png',
      overline: 'POWER BI · PAGE 2',
      description:
        'Tracks 2,367.0 BU cumulative gross and 2,204.6 BU net output (6.86% auxiliary consumption), coal PLF spreads against All-India benchmarks, 4.16x captive coal growth, and NTPC’s official 39-station coal fleet (67,364 MW).',
      metrics: [
        { label: 'Gross Output', value: '2,367 BU' },
        { label: 'PLF Outperf.', value: '+6.5–18.7 pp' },
        { label: 'Coal Stations', value: '39' },
      ],
      highlights: [
        'Gross generation climbed 39.7% from 314.07 BU (FY21) to a 438.68 BU peak (FY25), standing at 432.18 BU in FY26 (~23% of India’s electricity).',
        'NTPC coal PLF beat the All-India CEA average every reported year (72.04% vs. 65.57% in FY26; 77.44% vs. 69.95% in FY25), with coal PAF reaching 90.12%.',
        'Captive mine production quadrupled from 11.0 MMT (FY20) to 45.8 MMT (FY25), slashing imported coal reliance from 14.6 MMT (FY23) to 2.3 MMT (FY25).',
        'Official registry covers 27 own stations (54,750 MW) and 12 JV/Subsidiary stations (12,614 MW); Western & Eastern regions hold 58.6% of capacity.',
      ],
      tags: ['SQLite', 'PLF Benchmarking', 'Power BI', 'Fleet Registry'],
      githubUrl: `${NTPC_REPO}/blob/main/sql/analysis_queries.sql`,
      liveUrl: NTPC_LIVE,
      codeLabel: 'SQL Query Q16 — Coal PLF vs. All-India Benchmark',
      sqlSnippet: `SELECT
  financial_year,
  ntpc_coal_plf_pct,
  all_india_coal_plf_pct,
  plf_spread_vs_india_pct,
  coal_paf_pct
FROM operational_kpis
WHERE ntpc_coal_plf_pct IS NOT NULL
ORDER BY fy_end_year;`,
    },
    {
      id: 'ntpc-financial-modeling',
      title: 'Financial Performance & Leverage',
      subtitle: '11-Year Consolidated Statements & Margin Analysis (FY16–FY26)',
      badge: 'Python & SQL Module',
      featured: false,
      thumbnail: '/images/pbi_03_financial_performance.png',
      overline: 'POWER BI · PAGE 3',
      description:
        'Analyzes 11 years of consolidated P&L and balance-sheet metrics using SQL window functions (LAG, RANK, running totals) and statistical correlation tests linking generation volume to revenue realization.',
      metrics: [
        { label: 'FY26 Revenue', value: '₹187.4k Cr' },
        { label: 'Avg EBITDA %', value: '29.82%' },
        { label: 'FY26 D/E Ratio', value: '1.32x' },
      ],
      highlights: [
        'Consolidated revenue rose from ₹78,705.5 Cr (FY16) to ₹1,87,384.6 Cr (FY26) with a +32.82% YoY surge peak in FY23 and 9.06% 10-year CAGR.',
        'EBITDA expanded 2.83x (₹20,397.2 Cr → ₹57,699.7 Cr) while attributable net profit climbed 2.43x to ₹24,681.7 Cr (Group PAT: ₹27,546 Cr).',
        'Trade receivable days fell more than half from 70 days (FY20) to 31 days (FY25), improving working capital discipline.',
        'Revenue realization under CERC cost-plus tariffs increased from ₹355.1 Cr/BU (FY21) to ₹433.6 Cr/BU (FY26), with Pearson r = 0.96.',
      ],
      tags: ['Python', 'Pandas', 'SciPy', 'SQL LAG()', 'KPI Modeling'],
      githubUrl: `${NTPC_REPO}/blob/main/notebooks/04_Business_Insights.ipynb`,
      liveUrl: NTPC_LIVE,
      codeLabel: 'SQL Query Q02 — YoY Revenue & Net Profit Growth',
      sqlSnippet: `SELECT
  financial_year,
  revenue_cr,
  ROUND((revenue_cr - LAG(revenue_cr) OVER (ORDER BY fy_end_year)) * 100.0
    / LAG(revenue_cr) OVER (ORDER BY fy_end_year), 2) AS calc_rev_yoy_pct,
  net_profit_cr,
  ROUND((net_profit_cr - LAG(net_profit_cr) OVER (ORDER BY fy_end_year)) * 100.0
    / LAG(net_profit_cr) OVER (ORDER BY fy_end_year), 2) AS calc_pat_yoy_pct
FROM ntpc_financials
ORDER BY fy_end_year;`,
    },
    {
      id: 'ntpc-renewable-transition',
      title: 'Renewable Transition & 2032 Target',
      subtitle: 'Solar, Wind & Hydro Scaling Toward 60 GW Clean Energy',
      badge: 'DAX & Energy Module',
      featured: false,
      thumbnail: '/images/pbi_04_renewable_energy.png',
      overline: 'POWER BI · PAGE 4',
      description:
        'Tracks NTPC’s green-energy acceleration across Solar, Wind, and Hydro: 3.16x capacity expansion, 9.2x Solar growth, implied Capacity Utilization Factors (CUF), and remaining gap to the 60 GW 2032 goal.',
      metrics: [
        { label: 'RE Growth', value: '3.16x' },
        { label: 'Solar Growth', value: '9.2x' },
        { label: '60 GW Progress', value: '26.75%' },
      ],
      highlights: [
        'Renewable capacity grew from 5,075 MW (7.71% share in FY21) to 16,053 MW (18.29% share in FY26), led by +5,488 MW added in FY26 alone.',
        'Solar capacity surged 9.2x (1,155 MW → 10,653 MW), lifting total renewable output 2.48x to 32.84 BU in FY26 (+52.0% YoY; 119.44 BU cumulative).',
        'Progress sits at 26.75% of the 60 GW 2032 target — requiring ~7.3 GW/year of new solar, wind, hybrid, and storage capacity (43.95 GW remaining).',
      ],
      tags: ['Power BI (DAX)', 'TMDL Model', 'CUF Analysis', 'Plotly'],
      githubUrl: `${NTPC_REPO}/blob/main/powerbi/DAX_Measures.md`,
      liveUrl: NTPC_LIVE,
      codeLabel: 'DAX Measures — TMDL Semantic Model',
      sqlSnippet: `Renewable Capacity Share % =
DIVIDE(
  MAX(renewable_energy[renewable_capacity_mw]),
  [Latest Installed Capacity (MW)],
  0
)

Progress to 60 GW Target % =
DIVIDE(MAX(renewable_energy[renewable_capacity_mw]), 60000, 0)

Solar Capacity (GW) =
DIVIDE(MAX(renewable_energy[solar_capacity_mw]), 1000, 0)`,
    },
    {
      id: 'ntpc-pipeline-reporting',
      title: 'Warehouse, Excel & Reporting Stack',
      subtitle: 'Reproducible ETL, 7-Tab Excel Model & Stakeholder Deliverables',
      badge: 'End-to-End Pipeline',
      featured: false,
      thumbnail: '/images/00_project_architecture.png',
      overline: 'ARCHITECTURE · 4 LAYERS',
      description:
        'Packages the full analytics workflow for technical reviewers and executives: 4 executed Jupyter notebooks, 9-table SQLite star schema, version-controlled Power BI .pbip, Streamlit app, 7-tab Excel workbook, 6-page PDF report, and 13-slide deck.',
      metrics: [
        { label: 'Notebooks', value: '4' },
        { label: 'Excel Tabs', value: '7' },
        { label: 'Deck Slides', value: '13' },
      ],
      highlights: [
        '4 executed Jupyter notebooks cover Data Collection, Cleaning & Validation, EDA, and Business Insights across 5 raw and 8 processed CSVs.',
        '7-tab Excel workbook (NTPC_Analytics.xlsx) includes KPI Summary, Financial Analysis, Generation Analysis, Plant Performance, Charts & Pivot Analysis, Cleaned Data, and Raw Data.',
        'Power BI Desktop project uses source-controlled PBIR report definitions and TMDL semantic modeling with 24 live DAX measures (28-measure reference library).',
        'Executive deliverables include a 6-page analytical PDF report and a 13-slide interview-ready presentation deck.',
      ],
      tags: ['Jupyter', 'ETL Pipeline', 'PBIR / TMDL', 'Excel', 'Streamlit'],
      githubUrl: `${NTPC_REPO}/blob/main/excel/NTPC_Analytics.xlsx`,
      liveUrl: NTPC_LIVE,
      codeLabel: 'SQL Query Q24 — Top 10 Coal Stations by Capacity',
      sqlSnippet: `SELECT
  DENSE_RANK() OVER (ORDER BY commissioned_capacity_mw DESC) AS cap_rank,
  station_name,
  state,
  region,
  ownership_type,
  commissioned_capacity_mw
FROM plant_details
ORDER BY commissioned_capacity_mw DESC
LIMIT 10;`,
    },
  ],

  timeline: [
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
