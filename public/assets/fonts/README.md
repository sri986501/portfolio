# Custom Fonts Directory

Place the following font files here to enable full custom typography for the Non-Technical / Creative mode:

1. `RoadRange-Regular.ttf` (or `.woff2` / `.otf`) — Primary distressed display font for expressive titles.
2. `HarryP.ttf` (or `.woff2` / `.otf`) — Decorative accent font for short labels and magical section accents.

The application has configured `@font-face` definitions looking for these files in `/assets/fonts/`.
If the files are not yet present, visual fallbacks (`Permanent Marker` for brush display, `Cinzel Decorative` / `Cinzel` for magical serif accents, and `Inter` for body) render cleanly without breaking the build or blanking the screen.
