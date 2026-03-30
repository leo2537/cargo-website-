# Homepage Specification

## Overview
- **Target file:** `src/app/page.tsx`
- **Interaction model:** static sections + form

## Page Sections (top to bottom)
1. Header (fixed overlay)
2. Hero section — "Start a Project"
3. Featured Projects grid (4 projects)
4. Contact Form section
5. Footer

---

## Section 1: Hero

### DOM Structure
```
<section class="hero">
  <div class="inner">
    <span class="label">START A PROJECT</span>
    <h1>Start a Project</h1>
    <p class="subtitle">Collection of this information is the first step in an architectural project. We invite you to fill out the form or schedule an appointment with us.</p>
    <a href="#form" class="scroll-cta">Fill out the form ↓</a>
  </div>
</section>
```

### Computed Styles

#### Hero container
- min-height: 50vh
- display: flex
- align-items: center
- padding: 160px 40px 80px (top padded for fixed header)
- background: white
- border-bottom: 1px solid #e2e2e2

#### Inner wrapper
- max-width: 800px

#### Label
- font-size: 11px
- font-weight: 500
- letter-spacing: 0.15em
- text-transform: uppercase
- color: #999999
- margin-bottom: 24px
- display: block

#### H1
- font-size: clamp(3rem, 6vw, 5.5rem)
- font-weight: 500
- letter-spacing: -0.02em
- line-height: 1.05
- color: #1d1d1d
- margin-bottom: 32px

#### Subtitle
- font-size: 18px
- line-height: 1.7
- color: #666666
- max-width: 560px
- margin-bottom: 40px

---

## Section 2: Featured Projects

### DOM Structure
```
<section class="featured-projects">
  <div class="inner">
    <div class="header">
      <h2>Selected Projects</h2>
      <a href="/projects">View all →</a>
    </div>
    <div class="grid">
      {featuredProjects.map(project => <ProjectCard />)}
    </div>
  </div>
</section>
```

### Computed Styles

#### Section container
- padding: 80px 40px
- background: white

#### Section header
- display: flex
- justify-content: space-between
- align-items: baseline
- margin-bottom: 40px
- border-bottom: 1px solid #e2e2e2
- padding-bottom: 20px

#### H2
- font-size: 13px
- font-weight: 500
- letter-spacing: 0.1em
- text-transform: uppercase
- color: #1d1d1d

#### "View all" link
- font-size: 13px
- color: #999999
- text-decoration: none
- display: flex
- align-items: center
- gap: 6px
- hover: color: #1d1d1d

#### Grid
- display: grid
- grid-template-columns: repeat(2, 1fr) on desktop
- grid-template-columns: 1fr on mobile
- gap: 2px
- background: #e2e2e2 (creates 2px gap lines between cards)

---

## Section 3: Contact Form

### DOM Structure
```
<section id="form" class="contact-form-section">
  <div class="inner">
    <div class="form-header">
      <h2>Your project starts here</h2>
      <p>Or <a href="mailto:contact@cargoarchitecture.ca">schedule a meeting</a> with us.</p>
    </div>
    <form class="project-form">
      <!-- Personal info -->
      <div class="form-group">
        <label>Full Name *</label>
        <input type="text" placeholder="Your full name" required />
      </div>
      <!-- Decision makers -->
      <div class="form-row">
        <div class="form-group">
          <label>Decision-maker 1 — Name</label>
          <input type="text" />
        </div>
        <div class="form-group">
          <label>Decision-maker 1 — Title</label>
          <input type="text" />
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Decision-maker 2 — Name</label>
          <input type="text" />
        </div>
        <div class="form-group">
          <label>Decision-maker 2 — Title</label>
          <input type="text" />
        </div>
      </div>
      <!-- Contact -->
      <div class="form-row">
        <div class="form-group">
          <label>Email *</label>
          <input type="email" required />
        </div>
        <div class="form-group">
          <label>Phone *</label>
          <input type="tel" required />
        </div>
      </div>
      <!-- Project info -->
      <div class="form-group">
        <label>Project Address</label>
        <input type="text" />
      </div>
      <div class="form-group">
        <label>Project Description</label>
        <textarea rows={4}></textarea>
      </div>
      <div class="form-group">
        <label>Project Scope</label>
        <textarea rows={3}></textarea>
      </div>
      <!-- Budget -->
      <div class="form-group">
        <label>Budget Range</label>
        <div class="radio-group">
          <label><input type="radio" name="budget" /> Less than $1M</label>
          <label><input type="radio" name="budget" /> $1–3 million</label>
          <label><input type="radio" name="budget" /> $3–5 million</label>
          <label><input type="radio" name="budget" /> $5 million and more</label>
        </div>
      </div>
      <!-- Priorities -->
      <div class="form-group">
        <label>Project Priorities</label>
        <div class="checkbox-group">
          <label><input type="checkbox" /> Design Quality</label>
          <label><input type="checkbox" /> Restricted Costs</label>
          <label><input type="checkbox" /> Quick Delivery</label>
        </div>
      </div>
      <button type="submit">Submit</button>
    </form>
  </div>
</section>
```

### Form Styles
- Section background: #f5f5f5
- padding: 80px 40px
- Form max-width: 800px
- Labels: font-size 11px, letter-spacing 0.1em, uppercase, color #999
- Inputs: border: 1px solid #e2e2e2, padding: 14px 16px, font-size 16px, border-radius 0, width 100%, background white
- Input:focus: border-color: #1d1d1d, outline none
- form-row: display grid, grid-template-columns 1fr 1fr, gap 24px on desktop / 1fr on mobile
- Submit button: background #1d1d1d, color white, padding 16px 40px, font-size 14px, letter-spacing 0.08em, uppercase, border none, cursor pointer, hover: background #333

### Data
- Import featuredProjects from @/lib/data
