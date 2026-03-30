# Culture Page Specification

## Overview
- **Target file:** `src/app/culture/page.tsx`
- **Interaction model:** static

## Page Sections
1. Header (fixed)
2. Hero — "Culture"
3. Culture intro + 5 advantages
4. Research trips timeline
5. Recruitment CTA
6. Footer

---

## Section 1: Hero
- padding: 160px 40px 60px
- h1: "Culture" — text-display, font-weight 500
- label: "OUR CULTURE"

---

## Section 2: Culture Introduction

### Text Content (verbatim)
- Label: "WHO WE ARE"
- Heading: "Collaboration, kindness, and excellence"
- Body: "At CARGOarchitecture, collaboration, kindness, and excellence unite us. Tasks are shared based on strengths, creating projects that connect ideas, people, and communities."
- Second para: "We cultivate a culture focused on collaboration, knowledge sharing, and continuous improvement. Through a collegial atmosphere and regular roundtables, each member enriches projects with dynamic interactions."

### Layout
- Two-column: text left (55%), image right (45%)
- Image: /images/culture/bureau.jpg
- padding: 80px 40px
- background: white

---

## Section 3: 5 Advantages

### Label: "OUR ADVANTAGES"
### Layout: 5 items in a row or grid

### Advantages:
1. Inspiring Collaboration — "A constant team synergy allowing us to deliver quality projects."
2. Supportive Culture — "Mutual support and respect contribute to a fulfilling work environment."
3. Roundtables — "Regular team discussions encourage sharing and enriching ideas."
4. Task Sharing — "Tasks are assigned based on talents, inclinations, or affinities."
5. Sustainable Projects — "A collaboration combining technical rigor, human values, and intrinsic carbon reduction."

### Styles
- background: #f5f5f5
- padding: 60px 40px
- Grid: repeat(5, 1fr) desktop / repeat(2, 1fr) tablet / 1fr mobile
- gap: 2px (same gap style as project grid)
- background of grid: #e2e2e2
- Each advantage card: background white, padding 28px 24px
- Number/index: 11px tracking-widest color #999
- Title: 16px font-weight 500 color #1d1d1d margin-top 8px
- Description: 14px color #666 line-height 1.7 margin-top 12px

---

## Section 4: Research Trips

### Label: "RESEARCH TRIPS"
### Heading: "Exploring the world for inspiration"
### Body: "The firm organizes inspiring research trips worldwide to explore new materials, methods, and gain innovative insights."

### 10 trips (chronological, newest first):
2025 — Italy — Cortaccia, Florence, Modena, Milan — Rothoblaas training, Mirage ceramic factory
2023 — Denmark — Copenhagen, Aarhus — Soft mobility, low-carbon construction
2022 — France / Switzerland — Paris, Basel, Avoriaz, Chamonix — Batimat trade show, ski resorts
2021 — United States — Los Angeles, San Francisco, Napa Valley
2019 — Australia — Sydney — Including One Central Park by Renzo Piano
2018 — China — Shanghai — Architecture firms, museums, prefab manufacturers
2017 — Netherlands — Rotterdam, Amsterdam, Antwerp, Brussels
2016 — Japan — Tokyo — Capsule hotels, Toyota Home prefab factory
2015 — Mexico — Mexico City — Vasconcelos Library, museums
2013 — France — Paris — Batimat, Renzo Piano workshop, Centre Pompidou

### Layout
- Vertical timeline or two-column table
- Each row: year (bold, left), location (heading), cities and notes (right)
- border-bottom: 1px solid #e2e2e2
- padding: 20px 0
- Year: 14px font-weight 600 color #1d1d1d min-width 64px
- Location: 16px font-weight 500 color #1d1d1d
- Cities: 14px color #666
- Notes: 13px color #999 italic

### Styles
- background: white
- padding: 80px 40px

---

## Section 5: Recruitment

### Text Content
- Label: "JOIN US"
- Heading: "Build with us"
- Body: "We're always looking for talented architects, designers, and technicians to join our team."
- Position: "Architect – Designer – Technician"
- CTA: "Spontaneous Application" → /spontaneous-application

### Styles
- background: #1d1d1d (dark section)
- color: white
- padding: 80px 40px
- Heading: white, text-h2
- Body: rgba(255,255,255,0.7)
- CTA button: border: 1px solid white, color white, padding 14px 32px, font-size 13px, uppercase, letter-spacing 0.1em
- CTA hover: background white, color #1d1d1d

### Data
- Import cultureAdvantages, cultureTrips from @/lib/data
