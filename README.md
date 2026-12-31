# One Home

One Home is a standalone, no-build prototype that holds Projects, Clients, Finance, Hiring and Sales in one workspace. It uses sample data embedded in `app.js`, so it can be opened through any static server or deployed directly to GitHub Pages.

## Run

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Pages

- Home: attention across all five parts, with waiting-on-client and waiting-on-us summaries.
- Client call: Northstar Coffee prep, pulling Projects, Clients, Finance, Hiring and Sales into one page.
- Design system: semantic colours, type scale, spacing and eight core components.
- Projects / Clients / Finance / Hiring / Sales: simple working module views with sample records.
- Role switcher: Full team or Editor (Projects + Clients). The Editor view removes the other modules and shows only the two modules that person uses.

## Decisions

- The app uses hash navigation so the static deployment has no server routing requirements.
- The client call page puts the last client statement immediately below the call banner and client header, before any scroll.
- Waiting on client and waiting on us are separate, visible columns, with source labels from the five parts.
- The design system is a real page, not a hidden documentation file. Every screen uses its tokens and component patterns.
- Sample data is deliberately small and explicit; it demonstrates cross-part relationships without a backend.

## AI use

AI tools were used to generate the initial information architecture, page structure, sample cross-part data, component inventory, HTML/CSS/JS implementation and README. The final requirements were reviewed manually: role filtering, visible client/us ownership, last client statement placement, responsive navigation and deployment readiness.
