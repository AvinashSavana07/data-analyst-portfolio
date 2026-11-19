/**
 * Portfolio Data Configuration
 * Edit this file to customize your portfolio details, projects, skills, and experience!
 */

const portfolioData = {
  profile: {
    name: "Alex Morgan",
    role: "Data Analyst & Business Intelligence Specialist",
    statusBadge: "Available for Full-Time Roles & Internships • Graduating May 2026",
    university: "University of Washington",
    degree: "B.S. in Informatics & Data Science (Minor in Economics)",
    gpa: "3.84 / 4.0",
    email: "alex.morgan.analytics@example.com",
    location: "Seattle, WA (Open to Relocation & Remote)",
    bio: "Final-year Data Science student passionate about turning noisy data into actionable business strategy. Experienced in SQL pipelines, predictive modeling, statistical testing, and executive BI dashboards that drive measurable growth and operational efficiency.",
    resumeUrl: "#resume", // Link to your actual resume file or Google Drive
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      tableau: "https://public.tableau.com",
      kaggle: "https://kaggle.com"
    }
  },

  metrics: [
    { value: "150K+", label: "Rows Cleaned & Modeled" },
    { value: "12+", label: "Interactive Dashboards Built" },
    { value: "18.4%", label: "Target Metric Optimization" },
    { value: "4", label: "Industry Certifications" }
  ],

  interactiveSandbox: {
    description: "Recruiter Preview: Test dynamic filtering on a real e-commerce cohort simulation dataset.",
    datasets: {
      revenue: {
        title: "Monthly Recurring Revenue ($K)",
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        values: [42.5, 47.2, 53.8, 51.0, 59.4, 64.2, 68.9, 74.1, 78.5, 83.2, 89.6, 96.4],
        kpiName: "YoY Growth",
        kpiValue: "+126.8%",
        kpiNote: "Sustained upward trend after Q2 cohort expansion",
        accentColor: "#3b82f6"
      },
      churn: {
        title: "Customer Churn Rate (%)",
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        values: [5.8, 5.6, 5.2, 4.9, 4.5, 4.1, 3.8, 3.6, 3.3, 3.1, 2.9, 2.7],
        kpiName: "Churn Drop",
        kpiValue: "-53.4%",
        kpiNote: "Drop correlated with proactive onboarding emails",
        accentColor: "#ef4444"
      },
      cac: {
        title: "Customer Acquisition Cost ($)",
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        values: [112, 108, 99, 94, 88, 82, 85, 79, 74, 71, 68, 65],
        kpiName: "Efficiency Gain",
        kpiValue: "$47 Saved/Acq",
        kpiNote: "Reallocated spend toward high-converting organic channels",
        accentColor: "#10b981"
      }
    }
  },

  projects: [
    {
      id: "saas-churn-prediction",
      title: "SaaS Customer Churn Prediction & Retention Engine",
      category: "predictive",
      badge: "Machine Learning & Strategy",
      featured: true,
      summary: "End-to-end classification system identifying at-risk B2B accounts with 87% recall, saving an estimated $140K in annual recurring revenue.",
      tools: ["Python", "Pandas", "Scikit-Learn", "XGBoost", "Tableau", "SQL"],
      impact: "Identified top 3 churn drivers; 18.4% projected churn reduction via targeted onboarding intervention.",
      links: {
        github: "https://github.com",
        demo: "https://public.tableau.com",
        article: "#"
      },
      caseStudy: {
        problem: "A subscription software provider experienced a gradual increase in monthly customer churn from 3.2% to 5.8% without clear visibility into root causes across tiers.",
        dataset: "12,500 subscriber accounts over 24 months with 35 behavioral, support ticket, and billing features.",
        methodology: [
          "Conducted Exploratory Data Analysis (EDA) uncovering heavy correlation between ticket response latency and early contract cancellation.",
          "Applied SMOTE to address class imbalance (84% active vs. 16% churned).",
          "Trained and evaluated Logistic Regression, Random Forest, and XGBoost models; optimized for Recall to minimize false negatives.",
          "Extracted SHAP (Shapley Additive Explanations) values to translate complex model parameters into actionable sales guidance."
        ],
        sqlSnippet: `WITH user_engagement AS (
  SELECT 
    user_id,
    COUNT(session_id) AS total_sessions,
    AVG(duration_minutes) AS avg_session_duration,
    MAX(event_timestamp) AS last_active_date
  FROM raw_events
  WHERE event_timestamp >= CURRENT_DATE - INTERVAL '90 days'
  GROUP BY user_id
)
SELECT 
  u.user_id,
  u.plan_type,
  e.total_sessions,
  CASE 
    WHEN e.last_active_date < CURRENT_DATE - INTERVAL '30 days' THEN 1 
    ELSE 0 
  END AS is_at_risk
FROM subscriptions u
LEFT JOIN user_engagement e ON u.user_id = e.user_id;`,
        keyFindings: [
          "Accounts with > 3 unresolved tickets in the first 45 days had a 4.2x higher likelihood of cancelling.",
          "Feature importance indicated 'Feature Adoption Velocity' outperformed contract duration as a retention signal.",
          "Delivered an automated Tableau dashboard alerting customer success managers 30 days prior to contract renewal."
        ]
      }
    },
    {
      id: "ecommerce-rfm-segmentation",
      title: "E-Commerce Customer Lifetime Value & RFM Segmentation",
      category: "bi",
      badge: "Business Intelligence",
      featured: true,
      summary: "Segmented 180,000+ transactional records using Recency, Frequency, Monetary (RFM) modeling, creating automated personalized retention cohorts.",
      tools: ["PostgreSQL", "Power BI", "Python", "Seaborn", "Excel"],
      impact: "Discovered that top 8% of customers accounted for 54% of total sales volume; restructured VIP loyalty program.",
      links: {
        github: "https://github.com",
        demo: "https://powerbi.microsoft.com",
        article: "#"
      },
      caseStudy: {
        problem: "Marketing team was broadcasting generic email discount campaigns to all customers, leading to brand fatigue and decreasing ROAS.",
        dataset: "185,000 purchase logs across 3 years with transaction IDs, customer IDs, basket size, and SKU categories.",
        methodology: [
          "Cleaned cancelled orders, outliers, and negative transaction lines using PostgreSQL window functions.",
          "Assigned quintile scores (1-5) for Recency, Frequency, and Monetary dimensions to construct 11 distinct customer personas (Champions, Loyal, At-Risk, Hibernating).",
          "Built dynamic DAX measures in Power BI allowing the marketing lead to slide cohort thresholds in real time.",
          "Forecasted 12-month Customer Lifetime Value (CLV) with gamma-gamma submodel."
        ],
        sqlSnippet: `WITH rfm_base AS (
  SELECT 
    customer_id,
    DATE_PART('day', NOW() - MAX(order_date)) AS recency,
    COUNT(DISTINCT order_id) AS frequency,
    SUM(order_total_usd) AS monetary
  FROM orders
  WHERE status = 'Completed'
  GROUP BY customer_id
)
SELECT 
  customer_id,
  recency,
  frequency,
  monetary,
  NTILE(5) OVER (ORDER BY recency DESC) AS r_score,
  NTILE(5) OVER (ORDER BY frequency ASC) AS f_score,
  NTILE(5) OVER (ORDER BY monetary ASC) AS m_score
FROM rfm_base;`,
        keyFindings: [
          "Identified 'At-Risk High Rollers' ($2,000+ historical spend, inactive for 90+ days) representing $320K re-engagement opportunity.",
          "A win-back test campaign targeting this specific segment yielded a 14.2% reactivation rate vs 2.1% baseline.",
          "Automated the SQL pipeline to run nightly via scheduled chron tasks."
        ]
      }
    },
    {
      id: "healthcare-er-wait-times",
      title: "Hospital Emergency Department Triage & Operational Analytics",
      category: "sql",
      badge: "Healthcare & Operations",
      featured: true,
      summary: "Analyzed 45,000+ patient admissions to identify triage bottlenecks and optimize clinical shift allocation, lowering average wait times.",
      tools: ["SQL", "dbt", "Looker Studio", "Statistical Testing", "R"],
      impact: "Reduced median triage-to-physician wait times by 22 minutes during peak weekend evening shifts.",
      links: {
        github: "https://github.com",
        demo: "#",
        article: "#"
      },
      caseStudy: {
        problem: "Urban hospital emergency department experienced patient diversion incidents due to overcrowding and extended check-in-to-bed wait times.",
        dataset: "De-identified patient arrival logs, acuity triage levels (ESI 1-5), lab turnaround times, and bed occupancy logs.",
        methodology: [
          "Developed transformed dimensional models in dbt (fact_admissions, dim_staff, dim_acuity).",
          "Performed two-sample Welch's t-test comparing wait times before and after physician shift schedule adjustments.",
          "Built interactive heatmaps mapping patient influx density against nursing ratios by hour of week."
        ],
        sqlSnippet: `SELECT 
  EXTRACT(DOW FROM arrival_time) AS day_of_week,
  EXTRACT(HOUR FROM arrival_time) AS arrival_hour,
  acuity_level,
  COUNT(*) AS total_patients,
  PERCENTILE_CONT(0.50) WITHIN GROUP (ORDER BY wait_minutes) AS median_wait,
  PERCENTILE_CONT(0.90) WITHIN GROUP (ORDER BY wait_minutes) AS p90_wait
FROM ed_encounters
GROUP BY 1, 2, 3
ORDER BY total_patients DESC;`,
        keyFindings: [
          "Bottlenecks were predominantly driven by lab result turnarounds between 7 PM and 11 PM rather than doctor availability.",
          "Implementing a fast-track queue for ESI-4 (non-urgent) cases cleared 31% of the waiting room load.",
          "Published an operational Looker dashboard reviewed by department chairs during weekly throughput standups."
        ]
      }
    },
    {
      id: "ab-test-checkout-funnel",
      title: "FinTech Checkout Funnel A/B Test & Conversion Analysis",
      category: "testing",
      badge: "Hypothesis Testing & Experimentation",
      featured: false,
      summary: "Designed and evaluated a 14-day randomized controlled trial on one-click checkout, achieving statistical significance with 99% confidence.",
      tools: ["Python", "SciPy", "Statsmodels", "A/B Testing", "Mixpanel"],
      impact: "Validated +4.3% lift in checkout conversion (p-value = 0.0031); contributed to company-wide product rollout.",
      links: {
        github: "https://github.com",
        demo: "#",
        article: "#"
      },
      caseStudy: {
        problem: "FinTech application suffered a 38% drop-off rate between credit card review and final purchase confirmation.",
        dataset: "42,000 randomized user sessions split 50/50 between Control (multi-step modal) and Variant (streamlined sticky pay sheet).",
        methodology: [
          "Formulated null hypothesis (H0: Variant Conversion = Control Conversion) and set alpha = 0.05, statistical power = 0.80.",
          "Verified Sample Ratio Mismatch (SRM) with Chi-Square test (p = 0.74, no bias detected).",
          "Calculated two-proportion Z-test and bootstrapped 95% confidence intervals on Average Order Value (AOV)."
        ],
        sqlSnippet: `SELECT 
  variant_group,
  COUNT(DISTINCT session_id) AS total_visitors,
  COUNT(DISTINCT CASE WHEN completed_order = 1 THEN session_id END) AS converters,
  ROUND(COUNT(DISTINCT CASE WHEN completed_order = 1 THEN session_id END)::numeric / COUNT(DISTINCT session_id), 4) AS conversion_rate
FROM experiment_sessions
GROUP BY variant_group;`,
        keyFindings: [
          "Variant conversion rate reached 14.8% vs. Control at 10.5% (Absolute lift: +4.3%, Relative lift: +40.9%).",
          "Mobile users experienced the highest relative lift (+52%) due to reduced keyboard switching.",
          "AOV remained statistically neutral ($48.20 vs. $47.90), proving conversion gains did not compromise basket size."
        ]
      }
    },
    {
      id: "supply-chain-delay-forecast",
      title: "Supply Chain Transit Delay Predictive Analytics",
      category: "predictive",
      badge: "Time-Series & Logistics",
      featured: false,
      summary: "Forecasting freight delivery delays across 14 distribution corridors using historical shipment GPS logs and meteorological data.",
      tools: ["Python", "XGBoost", "Folium", "Pandas", "GeoPandas"],
      impact: "Achieved 0.86 ROC-AUC; permitted proactive carrier re-routing preventing an estimated 800+ late dock arrivals.",
      links: {
        github: "https://github.com",
        demo: "#",
        article: "#"
      },
      caseStudy: {
        problem: "Logistics dispatchers lacked early warnings for interstate freight delays caused by seasonal storms and interstate congestion.",
        dataset: "32,000 interstate logistics runs, enriched with NOAA weather alerts and route elevation profiles.",
        methodology: [
          "Engineered geospatial distance and rolling weather severity index features.",
          "Trained LightGBM and Random Forest regressors to predict delay in minutes.",
          "Built interactive Folium map visualizing high-risk corridors in real-time."
        ],
        sqlSnippet: `SELECT 
  carrier_id,
  origin_hub,
  dest_hub,
  AVG(actual_transit_hours - scheduled_transit_hours) AS avg_delay_hours,
  COUNT(*) AS total_shipments
FROM shipments
WHERE ship_date >= CURRENT_DATE - INTERVAL '180 days'
GROUP BY 1, 2, 3
HAVING COUNT(*) > 50
ORDER BY avg_delay_hours DESC;`,
        keyFindings: [
          "Severe precipitation accounted for 42% of multi-hour delays along Midwest corridors.",
          "Carrier performance variance was more pronounced in refrigerated vs. dry freight lines.",
          "Dispatchers using the predictive scorecard cut carrier penalty fees by 15%."
        ]
      }
    }
  ],

  skills: {
    languages: [
      { name: "SQL (PostgreSQL, BigQuery, MySQL)", level: "Advanced (CTEs, Window Fns, Stored Procs)" },
      { name: "Python", level: "Pandas, NumPy, Scikit-Learn, SciPy, Statsmodels" },
      { name: "R", level: "ggplot2, dplyr, tidyverse, hypothesis testing" }
    ],
    biTools: [
      { name: "Tableau", level: "LOD Expressions, Interactive Dashboards, Parameters" },
      { name: "Power BI", level: "DAX Measures, Data Modeling (Star Schema), Power Query" },
      { name: "Looker Studio", level: "Calculated fields, blended data sources" },
      { name: "Excel & Sheets", level: "VBA, XLOOKUP, Index-Match, Pivot Tables, Solver" }
    ],
    methodologies: [
      { name: "A/B Testing & Hypothesis Testing", level: "Z-tests, T-tests, Sample Ratio Mismatch (SRM), Power" },
      { name: "Predictive Analytics", level: "Logistic Regression, Decision Trees, XGBoost, Clustering" },
      { name: "Cohort & Funnel Analysis", level: "Retention curves, Churn modeling, User drop-off" },
      { name: "Data Storytelling & Executive Briefs", level: "Translating statistical output into business ROI" }
    ],
    engineering: [
      { name: "Git & GitHub", level: "Version control, branching, open-source portfolio" },
      { name: "dbt (data build tool)", level: "Transformations, data testing, lineage documentation" },
      { name: "Databases & Warehousing", level: "Schema design, Star/Snowflake schemas, Normalization" },
      { name: "Jupyter & VS Code", level: "Reproducible research, markdown notebooks" }
    ]
  },

  education: [
    {
      institution: "University of Washington",
      degree: "Bachelor of Science in Informatics (Data Science Concentration)",
      minor: "Minor in Economics",
      period: "Sep 2022 - Expected May 2026",
      gpa: "3.84 / 4.0 (Dean's List)",
      coursework: [
        "Database Design & Relational Modeling",
        "Applied Machine Learning",
        "Statistical Inference & Probability",
        "Data Structures & Algorithms",
        "Information Visualization & Storytelling",
        "Econometrics & Managerial Economics"
      ]
    }
  ],

  experience: [
    {
      role: "Data Analyst Intern",
      company: "Nordic Retail Solutions",
      location: "Seattle, WA",
      period: "Jun 2025 - Sep 2025",
      bullets: [
        "Constructed automated SQL queries scanning 1.2M daily POS logs, reducing reporting latency from 4 hours to 15 minutes.",
        "Engineered 5 cross-functional Power BI dashboards used by regional inventory managers to monitor stockout risks.",
        "Collaborated with senior data scientists to validate customer propensity models, boosting promotion email CTR by 12%."
      ]
    },
    {
      role: "Undergraduate Research Assistant (Analytics)",
      company: "UW Center for Urban Informatics",
      location: "Seattle, WA",
      period: "Oct 2024 - Jun 2025",
      bullets: [
        "Wrote automated Python scrapers collecting open municipal transportation data across 35 Puget Sound census tracts.",
        "Conducted multivariate regression analyses evaluating public transit route accessibility vs. household economic outcomes."
      ]
    }
  ],

  certifications: [
    {
      name: "Google Data Analytics Professional Certificate",
      issuer: "Coursera / Google",
      date: "2024",
      skills: "Spreadsheets, SQL, Tableau, R Programming, Data Cleaning",
      credentialUrl: "https://coursera.org"
    },
    {
      name: "Microsoft Certified: Power BI Data Analyst Associate (PL-300)",
      issuer: "Microsoft",
      date: "2025",
      skills: "DAX, Star Schema Modeling, Power Query, Governance",
      credentialUrl: "https://learn.microsoft.com"
    },
    {
      name: "SQL for Data Science Nanodegree",
      issuer: "Udacity",
      date: "2024",
      skills: "Window Functions, Query Optimization, Subqueries, ERDs",
      credentialUrl: "#"
    }
  ]
};
