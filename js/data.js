/**
 * Portfolio Data Configuration — Avinash Savana
 * Synced with Resume: Education (Mohan Babu University), LinkedIn Learning
 * Certifications (Sep 2026), Technical Skills, and NTPC Capstone Analytics.
 */

const portfolioData = {
  profile: {
    brandMark: "Avinash.",
    name: "Avinash Savana",
    eyebrow: "Hey, I'm Avinash —",
    headlineLine1: "Data",
    headlineLine2: "Analyst",
    role: "Data Analyst",
    tagline: "Great analytics should feel effortless.",
    taglineSub: "Final-year B.Tech CSE (Data Science) student turning complex filings into SQL star schemas, Power BI dashboards, and executive insights.",
    statusBadge: "B.Tech CSE (Data Science) • 8.23 CGPA • Open to Data Analyst Roles",
    location: "Tirupati, Andhra Pradesh • Open to Remote & Relocation",
    bio: "Final-year B.Tech CSE (Data Science) student (8.23 CGPA) at Mohan Babu University with hands-on skills in Python, SQL, Power BI, Excel, and statistical analysis. Experienced in building end-to-end analytics pipelines—from data cleaning and SQL star-schema modeling to interactive dashboards and executive reporting—seeking an entry-level Data Analyst role.",
    email: "avinashsavana@gmail.com",
    resumeUrl: "#contact", // Optional: drop PDF in assets/ and set "assets/Avinash_Savana_Resume.pdf"
    heroImage: "assets/images/hero-centerpiece.jpg",
    socials: {
      github: "https://github.com/AvinashSavana07",
      ntpcRepo: "https://github.com/AvinashSavana07/NTPC-Data-Analytics",
      streamlitApp: "https://ntpc-data-analytics.streamlit.app",
      linkedin: "https://www.linkedin.com/in/avinash-savana",
      kaggle: ""
    }
  },

  heroPillars: [
    { num: "#01", title: "SQL Data Warehousing", detail: "SQLite, CTEs, Window Functions" },
    { num: "#02", title: "Python ETL & EDA", detail: "Pandas, NumPy, Statistical Analysis" },
    { num: "#03", title: "Power BI & Tableau", detail: "DAX Measures, Star Schemas" },
    { num: "#04", title: "Excel & Executive BI", detail: "Streamlit, Plotly, Storytelling" }
  ],

  stackStripLabel: "Core Stack & Tools\nI Build With",
  stackTools: [
    { name: "Python", icon: "code-2" },
    { name: "SQLite / SQL", icon: "database" },
    { name: "Power BI", icon: "bar-chart-3" },
    { name: "Tableau", icon: "layout-grid" },
    { name: "Streamlit", icon: "activity" },
    { name: "Excel", icon: "table-2" }
  ],

  editorialAbout: {
    eyebrow: "Behind the Numbers",
    title: "Turning Raw Filings Into Decision-Ready Strategy",
    description: "Final-year B.Tech CSE (Data Science) student (8.23 CGPA) at Mohan Babu University with hands-on experience building end-to-end analytics pipelines—from data cleaning and SQL star-schema modeling to interactive Power BI, Tableau, and Streamlit dashboards.",
    ctaCaption: "Tirupati, Andhra Pradesh • Seeking Entry-Level Data Analyst Roles",
    ctaLabel: "Get in touch"
  },

  // 3-card monochrome-to-color visual gallery
  showcaseCards: [
    {
      id: "ntpc-powerbi-suite",
      projectId: "ntpc-powerbi-dax",
      image: "assets/images/pbi_01_executive_overview.png",
      tag: "Power BI Desktop • 28 DAX Measures",
      title: "5-Page Executive BI Suite",
      caption: "87.8 GW fleet & 26.75% of 60 GW RE target tracked"
    },
    {
      id: "ntpc-pipeline-arch",
      projectId: "ntpc-sql-warehouse",
      image: "assets/images/00_project_architecture.png",
      tag: "Python ETL • 9-Table SQLite Schema",
      title: "End-to-End Data Architecture",
      caption: "11 fiscal years (FY16–FY26) & 27 analytical SQL queries"
    },
    {
      id: "ntpc-re-transition",
      projectId: "ntpc-statistical-eda",
      image: "assets/images/03_renewable_transition.png",
      tag: "FY2021–FY2026 • Energy Transition",
      title: "3.16x Renewable Expansion",
      caption: "9.2x Solar surge, CUF trends & +52% YoY RE generation"
    }
  ],

  metrics: [
    { value: "11 Yrs", label: "Audited NTPC Filings Consolidated (FY16–FY26)" },
    { value: "27", label: "SQL Queries with CTEs & Window Functions" },
    { value: "28", label: "Power BI DAX Measures Engineered" },
    { value: "8.23", label: "B.Tech CSE (Data Science) CGPA / 10" }
  ],

  // Interactive Chart.js Playground powered by real NTPC processed CSV datasets
  interactiveSandbox: {
    description: "Interactive Preview: Explore real audited NTPC Limited performance datasets (FY2016–FY2026) modeled in my flagship analytics pipeline.",
    datasets: {
      revenue: {
        title: "Consolidated Revenue (₹ '000 Cr)",
        labels: ["FY16", "FY17", "FY18", "FY19", "FY20", "FY21", "FY22", "FY23", "FY24", "FY25", "FY26"],
        values: [78.71, 82.08, 88.08, 95.74, 109.46, 111.53, 132.67, 176.21, 178.50, 188.14, 187.38],
        secondaryLabel: "Net Profit (₹ '000 Cr)",
        secondaryValues: [10.16, 10.09, 10.06, 11.96, 11.50, 14.29, 15.94, 16.34, 19.70, 21.74, 24.68],
        unitSuffix: "k Cr",
        unitPrefix: "₹",
        kpiName: "11-Yr Expansion",
        kpiValue: "2.38x (+138%)",
        kpiNote: "EBITDA margin climbed from 25.92% to 30.79% while Debt/Equity fell to 1.32x",
        accentColor: "#ff5a14",
        secondaryColor: "#fbbf24"
      },
      renewables: {
        title: "Renewable Capacity (GW)",
        labels: ["FY21", "FY22", "FY23", "FY24", "FY25", "FY26"],
        values: [5.08, 5.58, 7.11, 7.25, 10.57, 16.05],
        secondaryLabel: "Solar Capacity (GW)",
        secondaryValues: [1.16, 1.66, 3.19, 3.28, 6.21, 10.65],
        unitSuffix: " GW",
        unitPrefix: "",
        kpiName: "60 GW Goal Progress",
        kpiValue: "26.75% (16.05 GW)",
        kpiNote: "3.16x RE surge & 9.2x Solar expansion (1.16 GW to 10.65 GW) by FY26",
        accentColor: "#ff5a14",
        secondaryColor: "#10b981"
      },
      plf: {
        title: "NTPC Coal PLF (%)",
        labels: ["FY17", "FY18", "FY22", "FY23", "FY24", "FY25", "FY26"],
        values: [78.59, 77.90, 70.90, 75.90, 77.25, 77.44, 72.04],
        secondaryLabel: "All-India Coal PLF (%)",
        secondaryValues: [59.88, 60.70, 58.70, 64.20, 69.49, 69.95, 65.57],
        unitSuffix: "%",
        unitPrefix: "",
        kpiName: "National Benchmark Edge",
        kpiValue: "+6.5 to +18.7 pp",
        kpiNote: "NTPC coal fleet consistently outperformed All-India average across every reported year",
        accentColor: "#ff5a14",
        secondaryColor: "#94a3b8"
      }
    }
  },

  // Featured Project & Analytical Deep-Dives
  projects: [
    {
      id: "ntpc-capstone",
      title: "NTPC Power & Financial Performance Analytics (FY2016–FY2026)",
      category: "bi",
      categories: ["bi", "sql", "eda"],
      badge: "Featured Capstone Project",
      featured: true,
      image: "assets/images/pbi_01_executive_overview.png",
      summary: "Consolidated 11 fiscal years (FY2016–FY2026) of verified NTPC operational, financial, sustainability, and 39-station coal registry filings with data-provenance governance across Python, SQLite, Power BI, Excel, and Streamlit.",
      tools: ["Python (Pandas, NumPy)", "SQLite & SQL", "Power BI (DAX)", "Microsoft Excel", "Streamlit", "Plotly"],
      impact: "2.38x revenue growth (₹1,87,385 Cr), 26.75% of 60 GW RE target tracked across 28 DAX measures & 27 SQL queries.",
      links: {
        github: "https://github.com/AvinashSavana07/NTPC-Data-Analytics",
        demo: "https://ntpc-data-analytics.streamlit.app",
        article: "https://github.com/AvinashSavana07/NTPC-Data-Analytics/blob/main/PROJECT_REPORT.md"
      },
      caseStudy: {
        problem: "Evaluating how India's largest integrated power utility (~87.8 GW group capacity, ~23% of national electricity) balances thermal reliability and profitability while scaling toward 60 GW of renewable energy by 2032.",
        dataset: "11 fiscal years (FY2016–FY2026) of verified NTPC operational, financial, sustainability, and 39-station coal registry filings with explicit data-provenance governance.",
        methodology: [
          "Python ETL & EDA: Engineered a 4-notebook Pandas/NumPy workflow to audit schemas, standardize units (MW, MU, BU, ₹ Cr), and compute YoY growth, margins, and Capacity Utilization Factor (CUF).",
          "SQL Data Warehouse: Designed a 9-table SQLite star schema with calendar and plant dimensions, authoring 27 analytical SQL queries using CTEs, window functions, and rankings.",
          "Interactive BI & Web App: Built a 5-page Power BI dashboard (28 DAX measures tracking generation, financials, and renewable progress at 26.75% of the 60 GW target) and deployed a 5-page Streamlit app.",
          "Executive Deliverables: Produced a 7-tab formula-driven Excel workbook, an executive PDF report, and a 13-slide presentation summarizing strategic insights."
        ],
        codeTitle: "// 04. SQL Revenue Realization & Window Growth Query (analysis_queries.sql)",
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
        keyFindings: [
          "Revenue expanded 2.38x (9.06% 10-year CAGR) while EBITDA margin improved ~487 bps (25.92% to 30.79%) and Debt-to-Equity dropped from 1.69x to 1.32x.",
          "Renewable capacity tripled (5.08 GW to 16.05 GW, 26.75% of the 60 GW 2032 target), led by 9.2x Solar expansion and +52.0% YoY RE generation in FY26.",
          "Captive coal production quadrupled to 45.8 MMT (FY25), slashing coal imports to 2.3 MMT and cutting trade receivables from 70 to 31 days."
        ]
      }
    },
    {
      id: "ntpc-sql-warehouse",
      title: "9-Table SQLite Star Schema & 27 Analytical Window Queries",
      category: "sql",
      categories: ["sql"],
      badge: "SQL & Data Modeling",
      featured: false,
      image: "assets/images/00_project_architecture.png",
      summary: "Normalized relational warehouse with calendar and 39-plant dimensions, authoring 27 analytical SQL queries utilizing Joins, Subqueries, CTEs, LAG(), RANK(), and running-total aggregations.",
      tools: ["SQLite 3", "SQL", "CTEs & Window Functions", "Star Schema"],
      impact: "Tracked regional coal concentration (58.6% West+East), CERC revenue/BU, and 60 GW 2032 target gap.",
      links: {
        github: "https://github.com/AvinashSavana07/NTPC-Data-Analytics/tree/main/sql",
        demo: "https://ntpc-data-analytics.streamlit.app",
        article: "#"
      },
      caseStudy: {
        problem: "Disparate annual reports, sustainability PDFs, and station tables lacked a single relational source of truth linking physical generation metrics (BU/MW) to financial outcomes (₹ Cr).",
        dataset: "9 relational tables anchored on `calendar` (FY2016–FY2026) and `plant_details` (39 official coal power stations totaling 67,364 MW).",
        methodology: [
          "Designed explicit foreign-key schemas (`schema.sql`) and automated ingestion (`database_setup.py`) into `ntpc_analytics.db`.",
          "Labeled every table row with `data_type` provenance (`Actual Reported` vs. `Illustrative Sample`) to guarantee auditability.",
          "Authored 27 analytical SQL queries covering YoY window growth (`LAG`), cumulative totals, `DENSE_RANK` station sizing, and workforce productivity."
        ],
        codeTitle: "// 04. Coal Fleet Regional Concentration & Target Gap Query",
        sqlSnippet: `SELECT 
  region,
  COUNT(*) AS station_count,
  SUM(commissioned_capacity_mw) AS total_mw,
  ROUND(
    SUM(commissioned_capacity_mw) * 100.0 /
    (SELECT SUM(commissioned_capacity_mw) FROM plant_details), 2
  ) AS regional_share_pct
FROM plant_details
GROUP BY region
ORDER BY total_mw DESC;`,
        keyFindings: [
          "Western (20,574 MW) and Eastern (18,920 MW) pithead regions account for 58.6% of NTPC's 67,364 MW coal fleet.",
          "Top 3 pithead super-thermal hubs—Vindhyachal (4,760 MW), Barh (3,300 MW), and Rihand (3,000 MW)—anchor low-cost baseload supply.",
          "Tracking the 60 GW 2032 target reveals 26.75% completion (16.05 GW) with a ~7.3 GW/year build requirement ahead."
        ]
      }
    },
    {
      id: "ntpc-powerbi-dax",
      title: "5-Page Power BI Dashboard, 28 DAX Measures & 7-Tab Excel Model",
      category: "bi",
      categories: ["bi"],
      badge: "BI & Executive Reporting",
      featured: false,
      image: "assets/images/pbi_03_financial_performance.png",
      summary: "Built a 5-page Power BI Desktop suite (28 DAX measures) paired with a live 5-page Streamlit web app, 7-tab formula-driven Excel workbook, executive PDF report, and 13-slide stakeholder deck.",
      tools: ["Power BI (DAX)", "Microsoft Excel", "Streamlit", "Plotly"],
      impact: "Unified 5 decision views tracking generation, financials, PLF benchmarks, and 26.75% progress to 60 GW RE target.",
      links: {
        github: "https://github.com/AvinashSavana07/NTPC-Data-Analytics/tree/main/powerbi",
        demo: "https://ntpc-data-analytics.streamlit.app",
        article: "#"
      },
      caseStudy: {
        problem: "Decision-makers needed an interactive drilldown across financial margins, thermal PLF benchmarks, and clean-energy targets alongside executive-ready offline reporting.",
        dataset: "Connected Power BI star schema backed by the 8 processed NTPC datasets and custom `NTPC_Theme.json` visual palette.",
        methodology: [
          "Authored 28 reusable DAX measures (`DAX_Measures.md`) using `DIVIDE`, `CALCULATE`, `FILTER(ALLSELECTED(calendar))`, and `LASTNONBLANK`.",
          "Built 5 cohesive Power BI pages: Executive Overview, Power Generation Analytics, Financial Performance, Renewable Energy, and Plant Performance.",
          "Produced a 7-tab formula-driven Excel workbook (`NTPC_Analytics.xlsx`), an executive PDF report, and a 13-slide presentation deck."
        ],
        codeTitle: "// 04. Power BI DAX Time-Intelligence & Target Measures",
        sqlSnippet: `Revenue YoY Growth % =
VAR CurrentRev = [Total Revenue (Cr)]
VAR PrevRev =
    CALCULATE(
        [Total Revenue (Cr)],
        FILTER(ALL(calendar), calendar[fy_end_year] = MAX(calendar[fy_end_year]) - 1)
    )
RETURN DIVIDE(CurrentRev - PrevRev, PrevRev, BLANK())

Progress to 60 GW Target % =
DIVIDE([Renewable Capacity (MW)], 60000, 0)`,
        keyFindings: [
          "Delivered single-click fiscal year slicing across consolidated EBITDA margins (30.79%), ROE (12.15%), and auxiliary consumption (6.85%).",
          "Highlighted 2026's record +9,178 MW (+11.68% YoY) capacity addition led by 5,488 MW of renewables.",
          "Paired desktop BI with a live deployed 5-page Streamlit & Plotly web app for zero-friction browser inspection."
        ]
      }
    },
    {
      id: "ntpc-statistical-eda",
      title: "4-Notebook Python ETL, Statistical Correlation & Energy Transition EDA",
      category: "eda",
      categories: ["eda"],
      badge: "Python ETL, EDA & Stats",
      featured: false,
      image: "assets/images/01_financial_trends.png",
      summary: "Engineered a 4-notebook Pandas/NumPy workflow auditing schemas, standardizing units (MW, MU, BU, ₹ Cr), and computing YoY growth, margins, CUF, and statistical correlation (r = 0.96).",
      tools: ["Python (Pandas, NumPy)", "SciPy", "Jupyter Notebook", "Matplotlib", "Seaborn"],
      impact: "Standardized multi-unit filings and proved r = 0.96 generation-revenue coupling (p < 0.005).",
      links: {
        github: "https://github.com/AvinashSavana07/NTPC-Data-Analytics/tree/main/notebooks",
        demo: "https://ntpc-data-analytics.streamlit.app",
        article: "#"
      },
      caseStudy: {
        problem: "Auditing multi-year energy disclosures with mixed capacity and generation units (MW, MU, BU, ₹ Crore) while testing whether revenue expansion tracked generation volume.",
        dataset: "4 executed Jupyter notebooks (`01_Data_Collection` through `04_Business_Insights`) across FY2016–FY2026 financial and generation series.",
        methodology: [
          "Engineered a Pandas/NumPy ETL pipeline to audit schemas, validate data provenance, and standardize units across MW, MU, BU, and ₹ Cr.",
          "Computed YoY growth rates, EBITDA & net profit margins, and Solar/Wind Capacity Utilization Factors (CUF).",
          "Ran Pearson correlation & hypothesis tests (`SciPy`) between Gross Generation (BU) and Consolidated Revenue (₹ Cr)."
        ],
        codeTitle: "// 04. Python Statistical Coupling & Realization Check",
        sqlSnippet: `from scipy.stats import pearsonr

r_val, p_val = pearsonr(
    merged_df["total_gross_gen_bu"],
    merged_df["revenue_cr"]
)
# Output: r = 0.96, p < 0.005
# Revenue Realization: ₹355.1 Cr/BU (FY21) -> ₹433.6 Cr/BU (FY26)`,
        keyFindings: [
          "Confirmed strong positive linear coupling (r = 0.96, p < 0.005) consistent with CERC cost-plus tariff pass-through.",
          "Identified FY2023 (+32.82% YoY) as peak revenue expansion and FY2026 (+51.94% RE capacity) as peak clean-energy inflection.",
          "Quantified working-capital turnaround: trade receivables dropped more than 50% from 70 days (FY20) to 31 days (FY25)."
        ]
      }
    }
  ],

  skills: {
    languages: [
      { name: "Python", level: "Pandas, NumPy, SciPy, Matplotlib, Seaborn, Plotly" },
      { name: "SQL (SQLite)", level: "Joins, Subqueries, CTEs, Window Functions, Aggregations" },
      { name: "DAX", level: "28+ Measures, Time-Intelligence, Filter Context" }
    ],
    biTools: [
      { name: "Power BI", level: "DAX, Interactive 5-Page Dashboards, Star Schemas" },
      { name: "Microsoft Excel", level: "7-Tab Formula Models, Charts, Pivot Analysis" },
      { name: "Tableau, Streamlit & Plotly", level: "Interactive Web Dashboards & Executive Visuals" }
    ],
    methodologies: [
      { name: "ETL Pipelines & Data Cleaning", level: "Schema Auditing, Unit Standardization, Data Provenance" },
      { name: "EDA & Statistical Analysis", level: "Hypothesis Testing, Correlation, Margin & CUF Modeling" },
      { name: "Data Storytelling", level: "Executive PDF Reports & Stakeholder Presentations" }
    ],
    engineering: [
      { name: "Git & GitHub", level: "Version Control, Repository Workflows, Deployment" },
      { name: "Jupyter Notebook", level: "Reproducible 4-Stage Analytical Pipelines" },
      { name: "Relational Data Warehousing", level: "9-Table Star Schemas & Data Dictionaries" }
    ]
  },

  experience: [],

  education: [
    {
      institution: "Mohan Babu University",
      location: "Tirupati, Andhra Pradesh",
      degree: "B.Tech, Computer Science and Engineering (Data Science)",
      period: "2023 – 2027 (Expected)",
      gpa: "8.23 / 10 CGPA",
      academics: [
        "CGPA: 8.23 / 10",
        "Class XII: 95.1%",
        "Class X: 100%"
      ],
      focus: [
        "Python & SQL Warehousing",
        "Statistical Analysis & EDA",
        "Power BI, Tableau & Excel",
        "Data Storytelling"
      ]
    }
  ],

  certifications: [
    {
      name: "SQL for Data Analysis",
      issuer: "LinkedIn Learning",
      date: "Sep 2026",
      track: "SQL",
      skills: "Joins, Aggregations & Querying"
    },
    {
      name: "SQL Hands-On Practice: Solve Business Problems",
      issuer: "LinkedIn Learning",
      date: "Sep 2026",
      track: "SQL",
      skills: "CTEs, Subqueries & Window Functions"
    },
    {
      name: "Excel: Managing and Analyzing Data",
      issuer: "LinkedIn Learning",
      date: "Sep 2026",
      track: "Excel",
      skills: "Data Cleaning & Structured Analysis"
    },
    {
      name: "Learning Excel: Data Analysis (2025)",
      issuer: "LinkedIn Learning",
      date: "Sep 2026",
      track: "Excel",
      skills: "Formulas, Models & KPI Tracking"
    },
    {
      name: "Excel: Charts and Graphs In Depth",
      issuer: "LinkedIn Learning",
      date: "Sep 2026",
      track: "Excel",
      skills: "Executive Chart Design & Formatting"
    },
    {
      name: "Analytical Thinking to Drive Insights",
      issuer: "LinkedIn Learning",
      date: "Sep 2026",
      track: "Analytics",
      skills: "Structured Problem Framing"
    },
    {
      name: "Telling Stories with Data",
      issuer: "LinkedIn Learning",
      date: "Sep 2026",
      track: "Storytelling",
      skills: "Visual Narrative & Insight Framing"
    },
    {
      name: "Stakeholder Communication Strategies that Stick",
      issuer: "LinkedIn Learning",
      date: "Sep 2026",
      track: "Storytelling",
      skills: "Executive Briefings & Alignment"
    }
  ]
};
