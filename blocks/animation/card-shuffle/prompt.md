Create a card shuffle animation section with the following:

- Dark navy background (#0f172a), centered heading block: small blue pill badge
  "Animation", bold 36px white heading "Card Shuffle Animation", muted slate
  subtext "Nine cards stack and spread with a springy stagger. Press a button
  to play."
- A stage (max-width 1170px, height 652px, position relative) holding nine
  numbered cards (19% wide, aspect ratio 222/311, 12px radius, pastel tints)
  absolutely positioned in the bottom-right corner as a stack
- "Spread" moves each card to its grid slot (5 across the top row, 4 across
  the bottom) with a 1s springy transition
  cubic-bezier(0.68,-0.55,.265,1.55) and a 150ms stagger per card; "Stack"
  reverses it. Buttons: primary blue "Stack", outline "Spread"
- System font, scoped class names (niss- prefix), stage height shrinks on
  small screens
- Customise: put images or content inside the cards, change tints, card
  count (update the spread positions), or trigger spread on scroll/hover
- Original contribution by @Faizee-Asad (PR #2)
