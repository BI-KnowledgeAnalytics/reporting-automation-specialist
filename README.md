# Reporting Automation Specialist

Universal reporting automation for **mining and civil projects**. Import any Excel/CSV, map your columns once, and get KPIs, S-curves, dashboards and print-ready reports.

**Live demo:** https://bi-knowledgeanalytics.github.io/reporting-automation-specialist/

## Why this exists

Project teams usually report from a different spreadsheet every month - contractor sheets, BOQ exports, production logs, HSE registers. Instead of forcing one layout, the app maps *your* columns to standard fields, remembers the layout, and produces consistent reporting from then on.

## Features

- **Universal import** - any Excel/CSV layout; auto-detects common column names; saved mapping profiles per project
- **KPI engine** - weighted progress, progress index, achievement, activity status, cost performance (CPI), cost variance, S-curve
- **Dashboard** - KPI cards, planned-vs-actual S-curve, variance chart, filterable activity table
- **Reports** - Daily / Weekly / Monthly / Daily Status / Executive Summary / CEO Pack with auto-written narrative, editable text, print-to-PDF, Word, Excel and PowerPoint export
- **Mining + civil** - tonnage, drill metres, m3, m2, linear metres, lump sums; quantities only or full cost data
- **HSE register** - import observations and actions, track open / critical / overdue, ageing buckets, report snapshot
- **Legal register** - correspondence register with reference-chain linking, tag filters and full-text search
- **Offline & private** - runs entirely in the browser, data never leaves the machine, installable as a PWA on mobile

## Quick start

1. Open the [live demo](https://bi-knowledgeanalytics.github.io/reporting-automation-specialist/) - or download the ZIP and open `index.html`
2. Click **Load mining demo** or **Load civil demo**
3. Import your own sheet under **Import data** and map the columns once

## Tech

Plain HTML/CSS/JavaScript - no build step, no server, no account. Vendored [SheetJS](https://sheetjs.com) (Excel) and [PptxGenJS](https://github.com/gitbrent/PptxGenJS) (PowerPoint). Data is stored in the browser (localStorage) with JSON project export/import.

---

© 2026 BI-KnowledgeAnalytics