# Minimalistic Data Analyst Portfolio

A high-performance, modern, and minimalistic portfolio website designed specifically for **final-year Data Analyst, Business Intelligence, and Data Science students**.

Built with a focus on data storytelling, clean typographic hierarchy, executive-ready presentations, and real interactive charts.

---

## 🌟 Key Features

- **Data-First Minimalism**: Sleek, distraction-free aesthetic with subtle dot-matrix background, custom CSS variables, and fluid typography (`Inter` & `JetBrains Mono`).
- **Recruiter Analytics Playground**: An interactive Chart.js micro-dashboard right on the page where recruiters can test cohort metrics (MRR, Churn, CAC) in real-time.
- **In-Depth Case Studies & Modals**: Detailed project breakdown with Problem Definition, Dataset Scope, Analytical Methodology, SQL pipeline transformation preview, and Business Recommendations.
- **Categorized Project Filtering**: Filter case studies by `Predictive & ML`, `Business Intelligence`, `SQL & Operations`, or `A/B Testing & Stats`.
- **Skills Matrix**: Categorized competencies across SQL, Python, R, Tableau, Power BI, dbt, statistical experimentation, and data modeling.
- **Education & Experience Timelines**: Clearly highlighted quantitative coursework, GPAs, and internship milestones.
- **Accredited Certifications**: Showcase Google Data Analytics, Microsoft Power BI PL-300, etc.
- **Seamless Light & Dark Mode**: Instant theme switching with saved user preference and dynamic chart color adaptation.
- **One-Click Email Copy & Toast**: Instant feedback when copying your email address.
- **Zero-Build Architecture**: Vanilla HTML5, CSS3, and modern JavaScript. No node build steps needed to run or deploy!

---

## 🚀 How to Run Locally

You can preview the portfolio using any standard local server:

### Option 1: Python (Recommended)
```bash
python -m http.server 3000
```
Then open [http://localhost:3000](http://localhost:3000) in your web browser.

### Option 2: Node.js / npx
```bash
npx serve .
```

---

## 🛠️ How to Customize with Your Own Information

All your personal information, projects, metrics, skills, and links are cleanly separated in:
📂 **`js/data.js`**

### 1. Update Profile & Socials
Open `js/data.js` and edit the `profile` object:
```javascript
profile: {
  name: "Your Name",
  role: "Data Analyst & Business Intelligence Specialist",
  statusBadge: "Available for Full-Time Roles • Graduating May 2026",
  university: "Your University",
  degree: "B.S. in Data Analytics",
  gpa: "3.8 / 4.0",
  email: "your.name@email.com",
  location: "Your City, State (Open to Relocation)",
  bio: "Your personalized 2-sentence value proposition...",
  socials: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    tableau: "https://public.tableau.com/app/profile/yourusername",
    kaggle: "https://kaggle.com/yourusername"
  }
}
```

### 2. Add or Edit Projects
Add your own case studies into the `projects` array in `js/data.js`. Each project supports:
- `title`, `category`, `badge`, `summary`, `tools`, `impact`
- `caseStudy`: Problem, Dataset, Methodology bullet points, SQL query snippets, and key findings!

### 3. Add Your Resume PDF
Place your resume file inside the `assets/` folder (e.g., `assets/Alex_Morgan_Resume.pdf`) and update the `resumeUrl` in `js/data.js` or link to your viewable Google Drive / Dropbox link.

---

## 🌐 Free 1-Minute Deployment

### 1. GitHub Pages (Free)
1. Push this folder to a GitHub repository (e.g. `yourusername.github.io` or `data-portfolio`).
2. Go to your repository **Settings** → **Pages**.
3. Under **Branch**, select `main` and root `/`, then click **Save**.
4. Your portfolio will be live at `https://yourusername.github.io/`!

### 2. Vercel / Netlify (Free)
1. Drag and drop this folder directly into [Netlify Drop](https://app.netlify.com/drop) or import from GitHub on [Vercel](https://vercel.com).
2. It deploys automatically in under 10 seconds!

---

## 📁 File Structure

```
Portfolio/
├── index.html          # Semantic HTML5 markup, meta tags, modal structure
├── README.md           # Documentation & customization guide
├── css/
│   └── style.css       # Complete CSS design system (light/dark themes, responsive)
├── js/
│   ├── data.js         # Single source of truth for projects, bio, skills, metrics
│   └── main.js         # Theme toggle, Chart.js sandbox, filtering, modal logic
└── assets/             # Place your resume PDF, headshot, or dashboard screenshots here
```
