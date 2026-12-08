# Oxford Dental Centre website

React + Vite + Tailwind CSS website concept.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL printed by Vite.

## Services update

The navigation label is now **Services**. It opens a scrollable desktop dropdown and an expandable mobile menu. The `/services` page lists all service links and each service has its own route and information page. The sitemap has been updated to include the new routes.

The service names follow the original practice website's navigation. Page descriptions are newly written general patient information, not claims that every described procedure is available in every case. Patients should confirm service availability and suitability directly with the practice.

## Build for production

Run `npm run build`. The build creates responsive WebP copies of the dental photos, pre-renders each public route with its page-specific title, description, canonical URL, and structured data, then writes the production site to `dist/`. Vercel's clean URL setting serves each pre-rendered page at its existing extension-free route. The React app hydrates the pre-rendered HTML in the browser so navigation remains interactive.
