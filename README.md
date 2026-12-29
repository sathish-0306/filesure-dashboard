# FileSure: A Company's Story
Dashboard for Tarangini Packaging Private Limited (fictional data).

## Features and stack
Overview KPIs, financial charts with year filters, expandable timeline, searchable and sortable filing explorer, automatic data checks. React, Vite, Recharts, Lucide, CSS.

## Run (Node.js 18 or newer)
    npm install
    npm run dev
Open http://localhost:5173. Production build: `npm run build`, then `npm run preview`.

## Structure
`src/components` UI, `src/pages` screens, `src/utils` processing, `src/data/filings.json` source data.

## Data processing
Amounts become ₹ lakhs (rupees ÷ 100000, crores × 100). Both date formats are parsed. A later filing replaces an earlier one for the same year. Missing years stay blank. All records remain in the explorer.

## Anomaly method
Repeated IDs; repayment dated before registration (same lender and amount); gaps in financial years; year-on-year revenue below -80% or above +500% (chosen thresholds); filings marked Revised. Flags are prompts to verify, not proof of wrongdoing.

## GitHub
Create an empty repository on github.com, then:

    git init
    git add .
    git commit -m "FileSure dashboard"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/filesure-dashboard.git
    git push -u origin main

## Vercel
On vercel.com choose Add New > Project, import the repository, keep the Vite preset (build `npm run build`, output `dist`) and Deploy.
