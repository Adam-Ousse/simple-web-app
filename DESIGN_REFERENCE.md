# MPGA Color Palette & Design Reference

## Color System

### Primary Colors
```css
--primary-color: #FF8C42     /* Vibrant Orange */
--secondary-color: #F4A261   /* Soft Peach */
--accent-color: #E76F51      /* Coral Red */
```

### Neutral Colors
```css
--beige-light: #F5E6D3       /* Light Beige (text) */
--beige-medium: #E8D5C4      /* Medium Beige (secondary text) */
```

### Background Colors
```css
--deep-space: #000814        /* Almost Black */
--dark-blue: #0A1128         /* Deep Navy */
--darker-blue: #001F54       /* Rich Blue */
--space-blue: #034078        /* Accent Blue */
```

### Card & UI
```css
--card-bg: rgba(10, 17, 40, 0.85)           /* Semi-transparent dark */
--card-border: rgba(255, 140, 66, 0.15)     /* Orange tint */
```

## Typography

### Headlines
- Hero Title: 3.5rem, gradient (orange → beige)
- Section Title: 2.5rem, gradient (orange → peach)
- Page Header: 3rem, gradient

### Body
- Main text: var(--beige-light)
- Secondary text: var(--beige-medium)
- Line height: 1.6 (paragraphs), 1.8 (cards)

## Spacing & Layout

### Container
- Max-width: 1200px
- Padding: 0 20px

### Sections
- Padding: 3rem 0
- Card padding: 2rem
- Grid gap: 2rem

## Animation Timing

### Transitions
- Default: 0.4s cubic-bezier(0.4, 0, 0.2, 1)
- Hover effects: transform + box-shadow
- Star animations: 80s, 120s, 200s (layers)

### Effects
- Slide up: 0.8s ease-out
- Fade in: 1s ease-in
- Floating: 3s ease-in-out infinite
- Hover lift: -8px translateY

## Breakpoints

### Mobile
```css
@media (max-width: 768px) {
  /* Nav becomes hamburger */
  /* Grid becomes single column */
  /* Font sizes reduce */
}

@media (max-width: 480px) {
  /* Further optimizations */
}
```

## Interactive States

### Cards
- Default: border-color: card-border
- Hover: 
  - translateY(-8px)
  - box-shadow: 0 20px 60px rgba(255, 140, 66, 0.3)
  - border-color: primary-color
  - background: darker + glow effect

### Buttons
- Primary: gradient orange → peach
- Hover: translateY(-3px) + stronger shadow
- Active: scale(0.95)

### Form Inputs
- Focus: border-color primary + box-shadow
- Active input: border-color orange tint

## Icon Guidelines

### Emoji Icons
- Mission cards: 🛰️ 🔭 🌟
- Features: 📊 🎯 💻 ☁️
- Fun facts: 🪐 🌍 ⏱️ 🌟 🔥 💎 🌊 🤖 🌅 📏 🎨 💪

### Sizing
- Card icon: 3rem
- Info icon: 2rem
- Small decorative: 1rem

## Logo Specifications

### Format
- Primary: PNG with transparency
- Fallback: SVG included
- Size: 500×500px (square)

### Usage
- Navigation: 50px height
- Hero: max-width 300px
- Both have hover: rotate(360deg) scale(1.1)

### Effects
- Drop shadow: 0 0 10px orange
- Hover glow: 0 0 20px orange (stronger)

## Shadow System

### Elevation Levels
- Level 1 (cards): 0 8px 32px rgba(0,0,0,0.3)
- Level 2 (hover): 0 20px 60px rgba(255,140,66,0.3)
- Level 3 (popup): 0 10px 40px rgba(255,140,66,0.2)

### Glows
- Orange glow: box-shadow with primary-color
- Text glow: text-shadow 0 0 30px rgba(255,140,66,0.3)

## Accessibility

### Contrast Ratios
- Beige on dark blue: ✅ WCAG AA+
- Orange on dark blue: ✅ High contrast
- All text readable

### Interactive
- Focus states visible
- Keyboard navigation supported
- ARIA labels where needed

## Quick Copy-Paste

### Gradient Text
```css
background: linear-gradient(135deg, #FF8C42, #F5E6D3);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
background-clip: text;
```

### Card Hover
```css
.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 60px rgba(255, 140, 66, 0.3);
  border-color: #FF8C42;
}
```

### Smooth Transition
```css
transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
```

---

Use this reference when creating new components or modifying the design!
