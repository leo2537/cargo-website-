# About Page Specification

## Overview
- **Target file:** `src/app/about/page.tsx`
- **Interaction model:** static

## Page Sections (top to bottom)
1. Header (fixed)
2. Hero — "About"
3. Firm Introduction
4. Services section (3 service categories + 6 project phases)
5. Sustainability approach
6. Team grid (13 members)
7. Awards & Distinctions
8. Footer

---

## Section 1: Hero

### Styles
- padding: 160px 40px 60px
- border-bottom: 1px solid #e2e2e2
- background: white
- h1: font-size clamp(3rem, 6vw, 5rem), font-weight 500, letter-spacing -0.02em

---

## Section 2: Firm Introduction

### Text Content (verbatim)
- Label: "THE FIRM"
- Heading: "CARGOarchitecture"
- Body: "CARGOarchitecture brings together a team of talented professionals, including experienced architects, specialized building technicians, and interior designers."
- Second para: "The firm embodies a philosophy centered on transportation, the sharing of knowledge, and the movement of ideas in a common direction. The cargo/ship metaphor represents a system where every detail matters and each piece results from a thoughtful design act."
- Third para: "Founded 2006 in Toronto as CGBWstudio by Charles-Bernard Gagnon; relocated to Quebec City 2008; renamed CARGOarchitecture in 2013."
- CTA: "SCHEDULE A MEETING" → mailto:contact@cargoarchitecture.ca

### Layout
- Two-column: text left (~60%), image right (~40%) on desktop
- Stacked on mobile
- padding: 80px 40px
- Image: /images/about/jdhm-ext.jpg (square, object-fit cover)

### Styles
- label: 11px uppercase tracking-widest text-[#999]
- heading: text-h2
- body text: 18px, line-height 1.8, color #666
- CTA link: 13px uppercase tracking-widest, inline-flex items-center gap-2, border-bottom: 1px solid #1d1d1d, padding-bottom: 4px
- Image: aspect-ratio square, object-fit cover

---

## Section 3: Services

### Label: "SERVICES"
### Layout: Three columns on desktop, stacked on mobile

### Three service categories:
1. Architectural Services (7 items)
2. Interior Design Services (4 items)
3. Planning and Expertise Services (3 items)

### Six project phases:
00 PRECONCEPTUAL STUDIES
01 DESIGN PHASE
02 DESIGN DEVELOPMENT
03 CONSTRUCTION DOCUMENTS
04 TENDER
05 SITE SUPERVISION

### Styles
- Section background: #f5f5f5
- padding: 80px 40px
- Service category title: 13px uppercase tracking-widest font-weight 500 color #1d1d1d, border-bottom 1px solid #e2e2e2, padding-bottom 16px, margin-bottom 16px
- Service items: 14px, color #666, line-height 1.7, border-bottom 1px solid #e2e2e2, padding 12px 0
- Phase number: 11px font-weight 500 tracking-widest color #999
- Phase title: 14px font-weight 500 color #1d1d1d uppercase
- Phase description: 14px color #666 line-height 1.7
- Each phase bordered-bottom: 1px solid #e2e2e2

---

## Section 4: Sustainability

### Text Content (verbatim)
- Label: "SUSTAINABILITY"
- Heading: "Life Cycle Analysis"
- Body: "Life Cycle Analysis (LCA) evaluates a building's environmental impact from design to demolition. It includes material extraction, manufacturing, transport, construction, use, and recycling. CARGOarchitecture is dedicated to sustainable building solutions, focusing on minimizing environmental impacts from construction to reuse."
- List of benefits:
  - Reduces embodied carbon and pollutants
  - Optimizes energy and resources
  - Minimizes waste
  - Ensures optimal ecological performance throughout building life and recycling

### Layout
- Two-column: text left, image right (/images/about/design-expo.jpg)
- padding: 80px 40px
- background: white

---

## Section 5: Team

### Label: "THE TEAM"
### Heading: "13 talented professionals"

### Grid Layout
- grid-template-columns: repeat(4, 1fr) on desktop
- repeat(2, 1fr) on tablet
- 1fr on mobile
- gap: 2px (same gap treatment as project grid)
- background: #e2e2e2

### Team Member Card
```
<div class="team-card">
  <div class="image-wrapper">
    <img src={member.imageUrl} alt={member.name} />
  </div>
  <div class="info">
    <span class="number">{member.number}</span>
    <h3>{member.name}</h3>
    <p class="title">{member.title}</p>
    <p class="bio">{member.bio}</p>
  </div>
</div>
```

### Team Card Styles
- background: white
- Image: aspect-ratio 2/3, object-fit cover, object-position top
- info padding: 20px
- number: 11px tracking-widest color #999 uppercase
- name: 16px font-weight 500 color #1d1d1d margin-top 4px
- title: 12px color #999 margin-top 4px italic
- bio: 13px color #666 line-height 1.6 margin-top 12px

---

## Section 6: Awards

### Label: "DISTINCTIONS"
### Background: #f5f5f5
### padding: 80px 40px

### Table layout
- border-top: 1px solid #e2e2e2
- Each award row:
  - Year: 60px wide, font-size 13px color #999
  - Project: font-size 14px font-weight 500 color #1d1d1d
  - Award description: font-size 13px color #666
  - Winner badge: small green dot or "★" for winners
  - Row padding: 16px 0
  - Border-bottom: 1px solid #e2e2e2

### Data
- Import teamMembers, services, projectPhases, awards from @/lib/data
