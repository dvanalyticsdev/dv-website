# Motion & Interaction Guidelines

## Motion principles
1. Purpose: every animation should explain a change, provide feedback, guide attention or add appropriate personality.
2. Restraint: use a small set of consistent durations and easing curves.
3. Continuity: transitions should make state changes understandable.
4. Performance: prioritize transform and opacity; avoid expensive layout/paint animation.
5. Accessibility: honor `prefers-reduced-motion` and provide a reduced-motion experience.

## Useful patterns
- Short hover/press feedback for buttons and interactive elements.
- Staggered entrance only for a small, meaningful group of elements.
- Scroll-triggered reveals sparingly; content must remain visible if animation does not run.
- Shared-element or page transitions only when they improve navigation clarity.
- Skeletons for meaningful loading states; avoid fake loading delays.
- Clear focus and validation feedback for forms.

## Avoid
- Animating every element.
- Long intro sequences that delay access to content.
- Scroll hijacking and aggressive parallax.
- Constant floating/bouncing decorations.
- Motion that causes layout shifts or blocks interaction.
