# Projects Page Specification

## Overview
- **Target file:** `src/app/projects/page.tsx`
- **Interaction model:** click-driven (filter buttons toggle category, client component)

## Page Sections
1. Header (from shared component)
2. Hero — "Your project starts here"
3. Filter bar + Project grid
4. Footer

---

## Section 1: Hero

### DOM Structure
```
<section class="projects-hero">
  <div class="inner">
    <h1>Your project starts here</h1>
    <a href="/#form" class="cta-button">Start a Project</a>
  </div>
</section>
```

### Computed Styles
- min-height: 40vh
- display: flex
- align-items: center
- padding: 160px 40px 80px
- background: white
- border-bottom: 1px solid #e2e2e2

#### H1
- font-size: clamp(2.5rem, 5vw, 4.5rem)
- font-weight: 500
- letter-spacing: -0.02em
- color: #1d1d1d
- margin-bottom: 32px

#### CTA Button
- display: inline-flex
- padding: 14px 32px
- background: #1d1d1d
- color: white
- font-size: 13px
- letter-spacing: 0.1em
- text-transform: uppercase
- text-decoration: none
- hover: background: #333

---

## Section 2: Filter Bar

### DOM Structure
```
<div class="filter-bar">
  <div class="inner">
    <button class="filter-btn active">All</button>
    <button class="filter-btn">Commercial</button>
    <button class="filter-btn">Industrial</button>
    <button class="filter-btn">Institutional</button>
    <button class="filter-btn">Multi-residential</button>
    <button class="filter-btn">Residential</button>
  </div>
</div>
```

### Computed Styles
- background: white
- border-bottom: 1px solid #e2e2e2
- position: sticky
- top: 80px (height of fixed header)
- z-index: 40

#### Inner
- max-width: 1440px
- margin: 0 auto
- padding: 0 40px
- display: flex
- gap: 0
- overflow-x: auto

#### Filter buttons
- padding: 20px 0
- margin-right: 32px
- font-size: 13px
- font-weight: 400
- color: #999999
- background: none
- border: none
- cursor: pointer
- position: relative
- white-space: nowrap

#### Active filter button
- color: #1d1d1d
- font-weight: 500
- After pseudo-element: width 100%, 1px bottom border

#### Hover
- color: #1d1d1d

---

## Section 3: Project Grid

### DOM Structure
```
<section class="projects-grid-section">
  <div class="inner">
    <div class="grid">
      {filteredProjects.map(project => <ProjectCard project={project} />)}
    </div>
  </div>
</section>
```

### Grid Styles
- padding: 2px 0 (the 2px gap between cards)
- grid: CSS Grid
- grid-template-columns: repeat(3, 1fr) on desktop (1440px)
- grid-template-columns: repeat(2, 1fr) on tablet (768px)
- grid-template-columns: 1fr on mobile (390px)
- gap: 2px
- background: #e2e2e2 (creates 2px separators)

### Filter Logic
- "All" shows all 42 projects
- Each category filters to matching projects
- Use useState for active filter
- Transition: opacity fade when filter changes

---

## ProjectCard Component

### Target file: `src/components/ProjectCard.tsx`

### DOM Structure
```
<a href={`/projects/${project.slug}`} class="project-card">
  <div class="image-wrapper">
    <img src={project.imageUrl} alt={project.name} class="project-card-image" />
    <div class="overlay">
      <span class="category">{project.category}</span>
    </div>
  </div>
  <div class="info">
    <h3 class="name">{project.name}</h3>
    <div class="meta">
      <span class="year">{project.year}</span>
      <span class="location">{project.location}</span>
    </div>
  </div>
</a>
```

### Computed Styles

#### Card container
- display: block
- text-decoration: none
- color: inherit
- background: white
- overflow: hidden
- cursor: pointer

#### Image wrapper
- position: relative
- overflow: hidden
- aspect-ratio: 3/2 (default)
- background: #f5f5f5

#### Image
- width: 100%
- height: 100%
- object-fit: cover
- object-position: center
- transition: transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)

#### Card hover → image scale
- transform: scale(1.04)

#### Overlay (appears on hover)
- position: absolute
- inset: 0
- background: rgba(0,0,0,0)
- transition: background 0.3s ease
- Card hover: background rgba(0,0,0,0.15)

#### Category badge (inside overlay)
- position: absolute
- top: 16px
- left: 16px
- font-size: 10px
- font-weight: 500
- letter-spacing: 0.12em
- text-transform: uppercase
- color: white
- background: rgba(0,0,0,0.5)
- padding: 4px 10px
- opacity: 0
- transition: opacity 0.3s ease
- Card hover: opacity 1

#### Info area
- padding: 16px 20px 20px
- background: white

#### Project name
- font-size: 14px
- font-weight: 500
- color: #1d1d1d
- margin-bottom: 6px
- line-height: 1.3
- text-transform: uppercase
- letter-spacing: 0.02em

#### Meta
- display: flex
- gap: 12px
- font-size: 12px
- color: #999999
- align-items: center

#### Year / location
- font-size: 12px
- color: #999999

### Data
- Import allProjects from @/lib/data
- Import ProjectCategory from @/types
