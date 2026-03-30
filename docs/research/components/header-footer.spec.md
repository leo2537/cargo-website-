# Header & Footer Specification

## Header

### Overview
- **Target file:** `src/components/Header.tsx`
- **Interaction model:** scroll-driven (header gains subtle shadow/bg after scrolling 50px)

### DOM Structure
```
<header>
  <div class="inner"> (max-width container, flex, space-between)
    <a href="/" class="logo">
      <CargoLogoDark /> (dark logo, visible on light bg)
    </a>
    <nav> (horizontal on desktop, hidden on mobile)
      <a>Home</a>
      <a>Projects</a>
      <a>About</a>
      <a>Culture</a>
      <a>Contact</a>
    </nav>
    <div class="right">
      <a href="/fr/">Fr</a>
      <button class="hamburger"> (mobile only)
    </div>
  </div>
</header>
```

### Computed Styles

#### Header container
- position: fixed
- top: 0
- left: 0
- right: 0
- z-index: 50
- background: white
- border-bottom: 1px solid #e2e2e2 (appears on scroll)
- transition: box-shadow 0.3s ease, background 0.3s ease
- padding: 0

#### Inner wrapper
- display: flex
- align-items: center
- justify-content: space-between
- max-width: 1440px
- margin: 0 auto
- padding: 24px 40px (desktop) / 20px 24px (mobile)
- height: 80px

#### Logo
- display: flex
- align-items: center
- Logo SVG width: ~120px on desktop

#### Nav links
- display: flex
- gap: 40px
- align-items: center
- font-size: 14px
- font-weight: 400
- color: #1d1d1d
- letter-spacing: 0.02em
- text-decoration: none
- Each link has an underline animation on hover (width 0→100%, 0.3s ease)
- Active link has full underline

#### Language toggle (Fr)
- font-size: 14px
- font-weight: 400
- color: #999999
- padding: 0 8px
- text-transform: uppercase
- letter-spacing: 0.05em

### Scroll Behavior
- At scroll Y=0: no border-bottom, background white
- At scroll Y>50px: border-bottom: 1px solid #e2e2e2, subtle box-shadow: 0 1px 8px rgba(0,0,0,0.06)
- Transition: all 0.3s ease

### Mobile Nav
- Below 768px: hamburger button visible, nav hidden
- Mobile nav opens as full-screen overlay
  - background: white
  - Links stacked vertically, font-size: 24px, padding: 20px 0
  - Close button top-right

### Assets
- Logo: <CargoLogoDark /> from icons.tsx (width: 100px)

### Responsive
- Desktop (>768px): horizontal nav visible, hamburger hidden
- Mobile (<768px): nav hidden, hamburger button shown

---

## Footer

### Overview
- **Target file:** `src/components/Footer.tsx`
- **Interaction model:** static

### DOM Structure
```
<footer>
  <div class="inner">
    <div class="logos">
      <CargoLogoWhite />
      <ArchitectureWordmarkWhite />
    </div>
    <div class="bottom">
      <p>©CARGOarchitecture inc. 2026, all rights reserved</p>
      <div class="links">
        <a href="/privacy-policy">Privacy policy</a>
        <span>Digital Experience Created by <a href="https://instynctweb.com/">Instynct</a></span>
      </div>
    </div>
  </div>
</footer>
```

### Computed Styles

#### Footer container
- background: #1d1d1d
- color: white
- padding: 60px 40px 40px

#### Inner wrapper
- max-width: 1440px
- margin: 0 auto

#### Logos area
- display: flex
- align-items: flex-end
- gap: 16px
- margin-bottom: 48px
- CargoLogoWhite width: ~100px
- ArchitectureWordmarkWhite width: ~280px, opacity: 0.7

#### Bottom bar
- display: flex
- justify-content: space-between
- align-items: center
- border-top: 1px solid rgba(255,255,255,0.15)
- padding-top: 24px
- font-size: 12px
- color: rgba(255,255,255,0.5)

#### Links
- display: flex
- gap: 24px
- a: color: rgba(255,255,255,0.5), text-decoration: none
- a:hover: color: white

### Responsive
- Mobile: flex-direction column on bottom bar, logos stacked
