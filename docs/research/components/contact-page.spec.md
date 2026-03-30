# Contact Page Specification

## Overview
- **Target file:** `src/app/contact/page.tsx`
- **Interaction model:** static + form submission

## Page Sections
1. Header (fixed)
2. Hero — "Contact"
3. Contact info + Office locations
4. Project inquiry form
5. Footer

---

## Section 1: Hero
- padding: 160px 40px 60px
- h1: "Contact" — text-display, font-weight 500
- label: "GET IN TOUCH"
- Subheading: "Your project starts here"

---

## Section 2: Contact Info

### Text Content
- "Collection of this information is the first step in an architectural project. We invite you to fill out the form or schedule an appointment with us."
- Email: contact@cargoarchitecture.ca
- "SCHEDULE A MEETING" CTA

### Two offices:
**Quebec Head Office**
240-2795 Boulevard Laurier
Québec QC G1V 4M7 CANADA
Tel: 418 650-1886

**Sept-Îles Consultation Office**
205-390, Avenue Brochu
Sept-Îles (QC) G4R 2W6 CANADA
Tel: 418 255-0303

### Layout
- Two-column: text/email left, offices right
- padding: 80px 40px
- background: white

### Styles
- Section label: 11px uppercase tracking-widest color #999
- Email link: font-size 24px font-weight 500 color #1d1d1d text-decoration none hover: underline
- SCHEDULE A MEETING: 13px uppercase tracking-widest, border-bottom 1px solid #1d1d1d, inline-flex items-center gap-2
- Office label: 11px uppercase tracking-widest color #999 margin-bottom 8px
- Office name: 14px font-weight 500 color #1d1d1d
- Address/phone: 14px color #666 line-height 1.7

---

## Section 3: Project Inquiry Form

### Label: "START A PROJECT"
### Intro: "Collection of this information is the first step in an architectural project."

### Form fields (full form):
- Full Name (required)
- Decision-maker 1: Name + Title (2 cols)
- Decision-maker 2: Name + Title (2 cols)
- Email (required) + Phone (required) (2 cols)
- Project Address
- Project Description (textarea)
- Project Scope (textarea)
- Construction Start Date (3 selects: day/month/year)
- Budget Range (radio: Less than $1M / $1-3M / $3-5M / $5M+)
- Project Priorities (checkboxes: Design Quality / Restricted Costs / Quick Delivery)
- Site Flexibility (radio: Yes / No / Not applicable)
- Builder selected? (radio: Yes / No / In progress)
- Prior architect experience? (radio: Yes / No)
- Submit button: "Submit Project"

### Styles
- Section background: #f5f5f5
- padding: 80px 40px
- Form max-width: 900px margin: 0 auto
- form-row: display grid, grid-template-columns: 1fr 1fr, gap: 24px — mobile: 1fr
- Labels: 11px uppercase letter-spacing 0.1em color #999 margin-bottom 8px display block
- Inputs/textareas: border: 1px solid #e2e2e2, padding: 14px 16px, font-size: 16px, border-radius: 0, width: 100%, background: white, font-family: inherit
- Input:focus: border-color: #1d1d1d, outline: none, box-shadow: none
- Textarea: min-height 120px resize-y
- Radio/checkbox group: display flex, gap 24px, flex-wrap wrap
- Radio/checkbox label: display flex, align-items center, gap 8px, font-size 15px color #1d1d1d cursor pointer
- Select: same as input
- Submit: background #1d1d1d, color white, padding: 16px 48px, font-size 13px, letter-spacing 0.1em, text-transform uppercase, border none, cursor pointer, hover: background #333
- Submit container: margin-top 40px border-top: 1px solid #e2e2e2, padding-top 40px

### Data
- Import offices from @/lib/data
