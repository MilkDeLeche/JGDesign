# OH Architecture - Technical Specification

## Component Inventory

### shadcn/ui Components (Built-in)
- Button - For CTAs and navigation actions
- Dialog - For contact form modal
- Input - For form fields
- Label - For form labels
- Separator - For visual dividers

### Third-party Components
- None required - custom implementations preferred for this design

### Custom Components to Build

| Component | Purpose | Location |
|-----------|---------|----------|
| LoadingScreen | Initial load animation | `components/LoadingScreen.tsx` |
| Navigation | Header with scroll behavior | `components/Navigation.tsx` |
| MenuOverlay | Full-screen menu | `components/MenuOverlay.tsx` |
| Hero | Full-screen hero section | `sections/Hero.tsx` |
| ExperienceSection | Studio description | `sections/ExperienceSection.tsx` |
| FeaturedWorks | Masonry project grid | `sections/FeaturedWorks.tsx` |
| ProcessSection | 6-stage process | `sections/ProcessSection.tsx` |
| TestimonialSection | Client quote | `sections/TestimonialSection.tsx` |
| CTASection | Call to action | `sections/CTASection.tsx` |
| Footer | Site footer | `sections/Footer.tsx` |
| ScrollReveal | Scroll animation wrapper | `components/ScrollReveal.tsx` |
| ParallaxImage | Image with parallax effect | `components/ParallaxImage.tsx` |

## Animation Implementation Table

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| Loading screen fade | Framer Motion | AnimatePresence + motion.div exit animation | Medium |
| Header scroll transform | React hooks | useScrollPosition hook + conditional classes | Low |
| Menu overlay slide | Framer Motion | clip-path animation with motion.div | High |
| Menu items stagger | Framer Motion | staggerChildren in variants | Medium |
| Hero parallax | GSAP ScrollTrigger | scrub-based translateY on scroll | High |
| Hero text reveal | Framer Motion | Staggered opacity + translateY | Medium |
| Section reveals | Framer Motion | whileInView with viewport trigger | Medium |
| Image hover scale | CSS/Tailwind | group-hover:scale-105 transition | Low |
| Project card hover | Framer Motion | whileHover with scale + overlay | Medium |
| Process list highlight | CSS | hover:bg-neutral-100 transition | Low |
| CTA text reveal | Framer Motion | Dramatic entrance with clip-path | High |
| Footer link hover | CSS | opacity transition | Low |

## Animation Library Choices

### Primary: Framer Motion
- React-native integration
- AnimatePresence for mount/unmount
- whileInView for scroll triggers
- Variants for complex sequences
- Gesture support (hover, tap)

### Secondary: GSAP + ScrollTrigger
- Parallax effects on hero
- Scroll-scrubbed animations
- Complex timeline control
- Better performance for heavy scroll effects

### CSS/Tailwind
- Simple hover states
- Opacity transitions
- Transform transitions
- Color transitions

## Project File Structure

```
/mnt/okcomputer/output/app/
├── public/
│   └── images/           # All project images
├── src/
│   ├── components/       # Reusable components
│   │   ├── LoadingScreen.tsx
│   │   ├── Navigation.tsx
│   │   ├── MenuOverlay.tsx
│   │   ├── ScrollReveal.tsx
│   │   └── ParallaxImage.tsx
│   ├── sections/         # Page sections
│   │   ├── Hero.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── FeaturedWorks.tsx
│   │   ├── ProcessSection.tsx
│   │   ├── TestimonialSection.tsx
│   │   ├── CTASection.tsx
│   │   └── Footer.tsx
│   ├── hooks/            # Custom hooks
│   │   ├── useScrollPosition.ts
│   │   └── useLockBodyScroll.ts
│   ├── lib/              # Utilities
│   │   └── utils.ts
│   ├── App.tsx
│   ├── App.css
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Dependencies to Install

```bash
# Animation libraries
npm install framer-motion gsap @gsap/react

# Icons
npm install lucide-react

# Utilities (already included)
# clsx, tailwind-merge via shadcn setup
```

## Responsive Breakpoints

| Breakpoint | Width | Adjustments |
|------------|-------|-------------|
| Mobile | < 640px | Single column, reduced typography, stacked layout |
| Tablet | 640-1024px | 2-column grids, medium typography |
| Desktop | > 1024px | Full layout as designed |

## Performance Considerations

1. **Images**: Use next-gen formats (WebP/AVIF), lazy loading
2. **Animations**: Use transform/opacity only, will-change hints
3. **Scroll**: Throttle scroll handlers, use RAF
4. **Bundle**: Code-split sections if needed

## Accessibility

1. Respect `prefers-reduced-motion`
2. Ensure focus states on interactive elements
3. Semantic HTML structure
4. Alt text for all images
5. Keyboard navigation support
