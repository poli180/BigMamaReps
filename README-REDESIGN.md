# VELOR luxury-watch redesign

Branch: redesign/luxus-uhren. Original source is preserved by the baseline and snapshot commits.

## Run

Node >=22; pnpm install --frozen-lockfile; pnpm dev. npm run build uses the supported Next.js webpack builder. npm test and npm run typecheck cover existing admin logic plus inquiry validation. No lint command existed; use pnpm exec prettier --check on changed source files.

## What changed

The public apparel storefront, cart, checkout pages, product pages, supplier data and old media were removed. The admin components, routes, APIs, authentication and Prisma schema remain intact. Empty supplier data preserves the admin import interface without repopulating the old catalog. Payment/order backend and tests remain because the admin still uses them.

New public site: original VELOR concept, self-hosted fonts, responsive WebP images, video-ready hero, Lenis/Framer Motion, lazy React Three Fiber watch, reduced-motion/device fallbacks, menu/search, contrast control, collections, journal and validated inquiries. The original shared styles are retained because the admin uses them; new visual rules are scoped under .maison.

## Replace before production

- VELOR: provisional name and editorial concept; confirm your final branding.
- public/media/hero.mp4: original luxury-watch closeups, H.264 MP4, 1920x1080, ideally <6 MB. Rebuild after adding. No missing-video URL is requested when absent.
- Images: own procedural visual studies, not product photography. See public/media/PROVENANCE.md.
- 3D: original procedural placeholder in components/maison/watch-scene.tsx. Replace with optimized GLB as available, using locally hosted Draco/Meshopt loaders where needed.
- Collection names, technical statements, atelier and boutique details, legal texts: placeholders. No certifications or physical locations are claimed.
- Contact: configure database, CONTACT_EMAIL, EMAIL_API_KEY, EMAIL_FROM, CRON_SECRET and the existing authenticated /api/cron scheduler. Without these the endpoint returns 503 and saves no inquiry. Newsletter option records interest only, not a subscription.
- Admin: requires existing database and admin secrets. Do not commit environment files.

## Database catalog retirement

No production database was accessed or altered. Git rollback cannot restore database records. The manual scripts/retire-legacy-catalog.mjs requires an absolute backup path and --apply, writes a non-overwriting snapshot in a locked transaction, and refuses deletion if order items reference variants. Take a full database backup as well. Existing order-linked catalogs need a separately reviewed archival migration; do not drop order history or schema just to empty the catalog. This maintenance is deliberately absent from preview and production builds.

## Deployment

Use the existing Vercel project linked to this repository. Do not create another project. Vercel CLI was not present in the execution environment. If Git integration does not generate a preview, install with npm i -g vercel, then vercel login, vercel link (choose the existing project), and vercel deploy after a successful build. Verify environment variables in that project without exposing them. Production deployment/merging main requires the user's approval of a working preview.
