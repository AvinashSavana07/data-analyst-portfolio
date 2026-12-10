/**
 * Portfolio Data Configuration — Avinash Savana
 * Single source of truth for profile metadata, real NTPC analytics datasets,
 * showcase gallery cards, project case studies, skills, and optional credentials.
 */

const portfolioData = {
  profile: {
    brandMark: "Avinash.",
    name: "Avinash Savana",
    eyebrow: "Hey, I'm Avinash —",
    headlineLine1: "Data",
    headlineLine2: "Analyst",
    role: "Data Analyst & Business Intelligence Specialist",
    tagline: "Great analytics should feel effortless.",
    taglineSub: "From 9-table SQL star schemas to 5-page Power BI suites, I turn noisy operational data into clear executive decisions.",
    statusBadge: "Open to Full-Time Data Analyst & BI Roles",
    location: "India • Open to Remote & Relocation",
    bio: "I'm Avinash Savana, a Data Analyst & BI Specialist focused on transforming raw financial and operational disclosures into reproducible SQL warehouses, statistical insights, and executive dashboards.",
    email: "avinashsavana@gmail.com",
    resumeUrl: "#contact", // Drop your resume PDF in assets/ and set e.g. "assets/Avinash_Savana_Resume.pdf"
    heroImage: "assets/images/hero-centerpiece.jpg",
    socials: {
      github: "https://github.com/AvinashSavana07",
      ntpcRepo: "https://github.com/AvinashSavana07/NTPC-Data-Analytics",
      streamlitApp: "https://ntpc-data-analytics.streamlit.app",
      linkedin: "", // Add your LinkedIn URL here when ready
      kaggle: ""    // Add your Kaggle URL here when ready
    }
  },

  heroPillars: [
    { num: "#01", title: "SQL & Star Schema", detail: "CTEs, Window Fns, SQLite" },
    { num: "#02", title: "Python & Statistical EDA", detail: "Pandas, NumPy, SciPy" },
    { num: "#03", title: "Power BI & DAX", detail: "28+ Measures, Data Models" },
    { num: "#04", title: "Streamlit & Excel BI", detail: "Live Apps & Financial Models" }
  ],

  stackStripLabel: "Core Stack & Tools\nI Build With",
  stackTools: [
    { name: "Python", icon: "code-2" },
    { name: "SQLite / SQL", icon: "database" },
    { name: "Power BI", icon: "bar-chart-3" },
    { name: "Streamlit", icon: "activity" },
    { name: "Excel", icon: "table-2" }
  ],

  editorialAbout: {
    eyebrow: "Behind the Numbers",
    title: "Turning Complex Datasets Into Clear Strategy",
    description: "I specialize in end-to-end analytics pipelines—combining clean ETL engineering, relational data modeling, and stakeholder-ready BI storytelling grounded in verified disclosures.",
    ctaCaption: "Let's Build Something Insightful Together",
    ctaLabel: "Get in touch"
  },

  // 3-card monochrome-to-color visual gallery (matches the signature 3-card showcase strip)
  showcaseCards: [
    {
      id: "ntpc-powerbi-suite",
      projectId: "ntpc-powerbi-dax",
      image: "assets/images/pbi_01_executive_overview.png",
      tag: "Power BI Desktop • 28 DAX Measures",
      title: "5-Page Executive BI Suite",
      caption: "87.8 GW fleet & ₹1.87L Cr revenue overview"
    },
    {
      id: "ntpc-pipeline-arch",
      projectId: "ntpc-sql-warehouse",
      image: "assets/images/00_project_architecture.png",
      tag: "Python ETL • 9-Table SQLite Schema",
      title: "End-to-End Data Architecture",
      caption: "Raw disclosures to 27 validated SQL queries"
    },
    {
      id: "ntpc-re-transition",
      projectId: "ntpc-statistical-eda",
      image: "assets/images/03_renewable_transition.png",
      tag: "FY2021–FY2026 • Energy Transition",
      title: "3.16x Renewable Expansion",
      caption: "Solar capacity 9.2x surge toward 60 GW 2032 goal"
    }
  ],

  metrics: [
    { value: "11 Yrs", label: "Audited Financials Modeled (FY16–FY26)" },
    { value: "27", label: "Window-Function SQL Queries Authored" },
    { value: "28", label: "Power BI DAX Measures Engineered" },
    { value: "39", label: "Official Coal Stations Analyzed (67.4 GW)" }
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
        kpiName: "RE Scale-Up",
        kpiValue: "3.16x (18.3% Share)",
        kpiNote: "Solar surged 9.2x (1.16 GW to 10.65 GW); +52.0% YoY RE generation in FY26",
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

  // Case Studies & Deep-Dive Modules (100% grounded in real verified work)
  projects: [
    {
      id: "ntpc-capstone",
      title: "NTPC Power Generation & Business Performance Analytics",
      category: "bi",
      categories: ["bi", "sql", "eda"],
      badge: "Flagship End-to-End Capstone",
      featured: true,
      image: "assets/images/pbi_01_executive_overview.png",
      summary: "End-to-end analytics pipeline evaluating 11 years of NTPC Limited audited financials (FY16–FY26), 6 years of fuel-wise generation & renewable transition (FY21–FY26), and 39 official coal stations (67.4 GW).",
      tools: ["Python", "SQLite (Star Schema)", "Power BI + DAX", "Streamlit", "Excel"],
      impact: "Uncovered 2.38x revenue growth (₹1,87,385 Cr), 3.16x RE capacity surge (16.05 GW), and r = 0.96 generation-revenue correlation.",
      links: {
        github: "https://github.com/AvinashSavana07/NTPC-Data-Analytics",
        demo: "https://ntpc-data-analytics.streamlit.app",
        article: "https://github.com/AvinashSavana07/NTPC-Data-Analytics/blob/main/PROJECT_REPORT.md"
      },
      caseStudy: {
        problem: "Evaluating how India's largest integrated power utility (~87.8 GW group capacity, ~23% of national electricity) balances thermal reliability and profitability while scaling toward 60 GW of clean energy by 2032.",
        dataset: "5 authentic public disclosures (NTPC Integrated Annual Report 2025-26, Sustainability Data Trends, Coal Stations Registry, NSE/BSE filings) transformed into 8 clean CSVs and a 9-table SQLite database.",
        methodology: [
          "Built a 4-stage Python ETL & validation pipeline enforcing physical and accounting checks across MW/MU/BU and ₹ Crore series.",
          "Modeled a 9-table normalized SQLite star schema (calendar, financials, generation, capacity, renewables, fuel, operational KPIs, 39-plant registry) with 27 analytical SQL queries.",
          "Engineered a 5-page Power BI Desktop suite (.pbix + PDF) with 28 DAX measures, a 5-page live Streamlit web app, and a 7-tab formula-driven Excel financial workbook."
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
          "Renewable capacity tripled (5.08 GW to 16.05 GW, 18.29% share), led by 9.2x Solar expansion (1,155 MW to 10,653 MW) and +52.0% YoY RE generation in FY26.",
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
      summary: "Normalized relational warehouse integrating NTPC financial, generation, fuel security, and station registry tables with CTEs, LAG(), RANK(), and cumulative window analytics.",
      tools: ["SQLite 3", "SQL", "Python (sqlite3)", "Star Schema", "Data Dictionary"],
      impact: "Automated 27 executive queries tracking 60 GW 2032 progress, regional coal share (58.6% West+East), and CERC revenue/BU.",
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
          "Authored 27 analytical SQL queries covering YoY window growth (`LAG`), cumulative totals, DENSE_RANK station sizing, and workforce productivity."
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
      title: "5-Page Power BI Executive Dashboard & 28-Measure DAX Model",
      category: "bi",
      categories: ["bi"],
      badge: "Business Intelligence & DAX",
      featured: false,
      image: "assets/images/pbi_03_financial_performance.png",
      summary: "Executive Power BI Desktop report (.pbix + 5-page PDF) built on a custom JSON theme and 28 DAX measures spanning Executive Overview, Generation, Financials, Renewables, and Plant Fleet.",
      tools: ["Power BI", "DAX", "Star Schema", "JSON Theme", "Excel Model"],
      impact: "Unified 5 decision views with dynamic YoY growth, CUF, auxiliary consumption (6.85%), and 60 GW gauge tracking.",
      links: {
        github: "https://github.com/AvinashSavana07/NTPC-Data-Analytics/tree/main/powerbi",
        demo: "https://ntpc-data-analytics.streamlit.app",
        article: "#"
      },
      caseStudy: {
        problem: "Leadership teams and recruiters needed an interactive drilldown across financial margins, thermal PLF benchmarks, and clean-energy targets without digging through raw tables.",
        dataset: "Connected Power BI star schema backed by the 8 processed NTPC datasets and custom `NTPC_Theme.json` visual palette.",
        methodology: [
          "Authored 28 reusable DAX measures (`DAX_Measures.md`) using `DIVIDE`, `CALCULATE`, `FILTER(ALLSELECTED(calendar))`, and `LASTNONBLANK`.",
          "Built 5 cohesive report pages: Executive Overview, Power Generation Analytics, Financial Performance, Renewable Energy, and Plant Performance.",
          "Paired the `.pbix` report with a static 5-page PDF export and a 7-tab formula-driven Excel workbook (`NTPC_Analytics.xlsx`)."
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
      title: "11-Year Financial Correlation & Energy Transition EDA",
      category: "eda",
      categories: ["eda"],
      badge: "Python EDA & Statistical Analysis",
      featured: false,
      image: "assets/images/01_financial_trends.png",
      summary: "4-notebook Python statistical investigation quantifying generation-to-revenue coupling (Pearson r = 0.96, p < 0.005), CERC tariff realization, and post-COVID operational recovery.",
      tools: ["Python", "Pandas", "SciPy", "Matplotlib", "Seaborn", "Plotly"],
      impact: "Proved r = 0.96 correlation between generation & revenue and quantified ₹433.6 Cr/BU realization (+22% vs FY21).",
      links: {
        github: "https://github.com/AvinashSavana07/NTPC-Data-Analytics/tree/main/notebooks",
        demo: "https://ntpc-data-analytics.streamlit.app",
        article: "#"
      },
      caseStudy: {
        problem: "Validating whether NTPC's multi-year revenue expansion was driven primarily by regulated capacity & generation scaling or temporary fuel cost pass-through shocks.",
        dataset: "4 executed Jupyter notebooks (`01_Data_Collection` through `04_Business_Insights`) across FY2016–FY2026 financial and generation series.",
        methodology: [
          "Performed hypothesis testing & Pearson correlation (`SciPy`) between Gross Generation (BU) and Consolidated Revenue (₹ Cr).",
          "Decomposed capacity utilization (PLF/PAF), solar vs. wind Capacity Utilization Factors (CUF), and coal import displacement.",
          "Evaluated Pre-COVID (FY16–FY21) vs. Post-COVID (FY22–FY26) margin resilience and capital efficiency."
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
      { name: "SQL (SQLite, PostgreSQL)", level: "Star Schemas, CTEs, Window Functions (LAG, RANK), Joins" },
      { name: "Python", level: "Pandas, NumPy, SciPy, Matplotlib, Seaborn, Plotly" },
      { name: "DAX", level: "Time-Intelligence, CALCULATE, Filter Context, KPI Ratios" }
    ],
    biTools: [
      { name: "Power BI Desktop", level: "Multi-Page Reports (.pbix), Star Schema Modeling, Custom Themes" },
      { name: "Streamlit", level: "Interactive Multi-Page Web Dashboards & Plotly Visuals" },
      { name: "Microsoft Excel", level: "openpyxl Automation, Multi-Tab Financial Models, Native Charts" }
    ],
    methodologies: [
      { name: "Statistical EDA & Correlation", level: "Pearson r, Hypothesis Testing, Benchmark Spread Analysis" },
      { name: "Financial & Operational KPIs", level: "EBITDA Margin, ROE, Debt/Equity, PLF/PAF, CUF, Working Capital" },
      { name: "Executive Data Storytelling", level: "PDF Analytical Briefs, Stakeholder Decks, Decision Frameworks" }
    ],
    engineering: [
      { name: "Relational Warehousing", level: "Normalized Schemas, Data Dictionaries, Provenance Tagging" },
      { name: "ETL & Data Auditing", level: "Unit Standardization, Missing Value Checks, Cross-Source Validation" },
      { name: "Git, GitHub & Jupyter", level: "Reproducible Notebooks, Version Control, Cloud Deployment" }
    ]
  },

  // Optional sections: populate these arrays with your real degree, internships, or certifications
  // and they will render automatically in the Background & Credentials section.
  experience: [],
  education: [],
  certifications: []
};
