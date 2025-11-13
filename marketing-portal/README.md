# Marketing Demo Portal (plain HTML/JS)

This is a small, framework-free marketing demo portal that lets users customize branding (logo, colors, fonts) and choose which product demos to display. It sources real demo data from the repository's demo inventory.

## Files added
- `index.html` — main UI
- `styles.css` — styling using CSS variables and responsive layout
- `scripts.js` — vanilla JS: loads `demos.json`, renders available demos, allows selecting and reordering, persists to localStorage
- `demos.json` — demo database sourced from `all-demos.csv` (real repo demos: Observability, Platform, Security, AI, Business Intelligence)

## How to open
1. Open `DR-portal/marketing-portal/index.html` in your browser (double-click or use a local HTTP server).
2. Use the controls on the left to upload a logo, change colors, select a font, filter demos and add them.
3. Drag selected demo cards to reorder them.
4. Click "Save Configuration" to persist changes to your browser's localStorage. Click "Reset to Default" to clear.

## Demo Source
Demos are loaded from `demos.json`, which is populated with real demo data extracted from the repo's `all-demos.csv`. Each demo includes:
- demoName
- thumbnailURL (relative path to Assets/)
- area/category (Observability, Platform, Security, AI, Business Intelligence)
- embedURL (navattic iframe link)

The CSV source is available at `DR-portal/all-demos.csv` and `DR-portal/all-demos.xls` for reference and bulk editing.

## Notes & next steps
- To add new demos, update `all-demos.csv` and regenerate `demos.json` from it.
- Embeds are loaded into an iframe when you click "Open Embed" in a card.
- This is intentionally small and modular for easy extension. Consider adding:
  - A UI to directly edit demos.json or import from CSV.
  - Export of the saved config as a shareable JSON.
  - A way to toggle embed sizes (modal vs inline).

