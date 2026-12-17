Create a draggable testimonial cards section with the following:

- Light grey background (#f5f5f5), centered heading block: small blue pill
  badge "Animation", bold 36px heading "Glass Card Shuffle", muted slate
  subtext "Draggable testimonial cards, scattered like notes on a desk. Grab
  one and move it."
- A stage (max-width 1170px, height 640px, position relative, overflow
  hidden on the section) with five white quote cards (320px wide, 24px
  padding, 24px radius, soft shadow) absolutely positioned at scattered
  percentage offsets, each rotated a few degrees (-12 to +10)
- Cards are draggable with pointer events (pointerdown/move/up, touch-action
  none, grab/grabbing cursor); the grabbed card comes to the front
  (incrementing z-index) and its shadow deepens while dragging
- Quote text 18px, name 14px semibold grey; names/quotes are fictional
  placeholders — replace with your own
- System font, scoped class names (niss- prefix)
- Customise: add/remove cards, change rotations, or use a glassmorphism
  style (translucent background + backdrop blur) over a gradient
- Original contribution by @Faizee-Asad (PR #2)
