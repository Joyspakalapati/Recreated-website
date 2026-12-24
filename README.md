# InteractUp — Civic Prestige Portal

- **Document Reference:** `IU-CP-2026`  
- **Live Deployment:** `https://recreatedwebsite.vercel.app/` 
- **Prepared by:** Team Sonnet (InteractUp Nexus National Hackathon — Round 1)

---

### 1. Executive Overview

**Civic Prestige** is an institutional web architecture designed for InteractUp's multi-stakeholder ecosystem (`6,000+` active members, `45+` campus chapters, and `120+` live speaking showcases, maintaining a `100%` free core for students). 

While preserving hands-on student engagement tools, this edition prioritizes authority, clarity, and decision-maker confidence—tailored to strengthen partnerships with university deans, placement cells, corporate audit clients, and institutional sponsors.

---

### 2. Stakeholder Portal Architecture

The interface replaces exploratory scrolling with a structured **Affiliation-First Routing Model**:

* **Two-Tier Institutional Header:** Pairs a deep-forest utility strip (`6,000+ Members · 45+ Campuses · 100% Free Core`) with a refined white serif navigation bar.
* **Affiliation Selector Hero:** Anchored over a crisp metrics strip, the deep-forest split hero places an embedded white **"Select Your Affiliation"** portal card alongside the flagship showcase—routing **Students**, **Universities**, **Corporate Partners**, and **Founders** in one click.
* **Four-Pillar Directory:** Organizes community initiatives, campus programs, enterprise field operations, and venture support into a formal, scannable grid.

---

### 3. Functional Modules

1. **University & Campus Solutions**
   * *Active Chapters Registry:* Searchable campus database with dedicated chapter detail modals.
   * *New Delhi Immersion Program:* Structured 2–7 day leadership syllabus paired with a live Cohort Investment Estimator (`20–150` participants).
2. **Corporate & Brand Partnerships**
   * *Pan-India Field Operations:* Mystery Audits, Fixed Asset Audits, Stock Audits, and nationwide Market Research.
   * *Impact & Brand Governance:* Transparent Community Fund overview and standardized Brand Kit with one-click hexadecimal color copy.
3. **Student Development & Venture Support**
   * *30-Second Speak Booth & Streak Arena:* Interactive speaking timer, audio waveform monitor, diagnostic scorecard, and pause-protected rank progression.
   * *Community Circles & Startup Launchpad:* Filterable peer sessions with `localStorage` bookmarking, a 3-question Circle Matcher, and a formal 3-step founder intake workflow.
4. **Archive & Governance**
   * *Event Gallery & Announcements:* Curated showcase archive with keyboard-accessible lightbox viewing, alongside the National Core Committee roster.

---

### 4. Visual Governance & Stack

| Parameter | Specification |
| :--- | :--- |
| **Color Standard** | Mist `#F4F6F4` · Deep Forest `#0D2818` · Pure White `#FFFFFF` · Warm Gold `#D97706` · Slate `#334155` |
| **Typography** | `Newsreader` (Institutional Serif Headings) · `DM Sans` (Body & Data Tables) |
| **Engineering Stack** | React, TypeScript, Vite, Tailwind CSS, Lucide Icons |
| **Routing Compliance** | Root `vercel.json` SPA rewrite (`/(.*)` → `/index.html`) for direct sub-route reliability |

---

### 5. Deployment Protocol



```bash
npm install
npm run dev      # Local verification
npm run build    # Production compilation
```

Deploy by connecting this folder directly to Vercel or any static hosting provider supporting single-page application rewrites.
