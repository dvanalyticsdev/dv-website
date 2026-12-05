# Frontend Technology Guidance

Choose tools based on the existing project; do not migrate frameworks without permission.

For a new React/Next.js project, a sensible default is:
- TypeScript
- Tailwind CSS
- shadcn/ui and Radix UI primitives where useful
- Lucide icons
- Motion for React for UI transitions and micro-interactions
- GSAP only for complex, art-directed timelines or scroll sequences

Use native CSS transitions and animations for simple effects. Avoid installing overlapping animation libraries. Keep dependencies lean, verify current package APIs, and follow official documentation.
