---
name: premium-web-design
description: Plans, designs, builds, animates, and audits polished responsive websites and web app interfaces. Use for landing pages, marketing sites, portfolios, dashboards, ecommerce, UI redesigns, visual polish, interaction design, and frontend quality reviews.
---

# Premium Web Design Skill

When asked to create or improve a website:

1. **Discover**: inspect the repository, framework, routes, assets, existing components and project constraints.
2. **Frame the experience**: identify audience, user intent, key action, content hierarchy and success criteria. Ask only for missing information that blocks progress.
3. **Art-direct**: choose a coherent visual concept. Describe the layout, typography, palette, imagery, density and motion. Avoid default-template aesthetics.
4. **Plan**: map the page sections and key states. Identify reusable components and responsive behavior.
5. **Build**: implement semantic, accessible, responsive components using the existing stack. Keep dependencies lean.
6. **Animate**: add purposeful micro-interactions and transitions. Respect reduced motion and avoid distracting effects.
7. **Inspect**: run the site and inspect actual browser output when tools are available. Check desktop and mobile, interactions, console, overflow and asset loading.
8. **Refine**: fix visual and functional issues; do not stop at the first successful compile.
9. **Handoff**: summarize the design decisions, files changed, tests performed and known limitations.

## Design decision rules
- Prefer a strong, memorable composition over decoration.
- Use a consistent type scale, spacing scale and color system.
- Use real product copy and relevant assets; never leave lorem ipsum in finished pages.
- Do not invent testimonials, customer logos, metrics or claims.
- Use icons consistently; avoid emoji as functional icons.
- Every interactive element must have a meaningful behavior and state.
- Treat mobile as a first-class layout.
- Never sacrifice readability, accessibility or performance for visual effects.

## Motion
Use CSS for simple interactions, Motion for common React transitions, and GSAP only when complex timeline choreography is justified. Animate transform/opacity where possible and support reduced motion.

## Browser review
If browser inspection is available, verify the rendered page at mobile and desktop sizes. Take screenshots where useful, compare against the intended design, and iterate until the most visible defects are resolved.
