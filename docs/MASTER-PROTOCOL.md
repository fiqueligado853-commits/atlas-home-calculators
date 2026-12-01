# ATLAS-01 operating manual

## Architecture and recovery
Read START-HERE first. The root App Router exports static directories. The home page and category pages derive their links from lib/site.ts. app/[slug]/page.tsx handles tools and institutional pages. Calculators run in the browser and send no measurements to a server. Restore from main or a verified commit. Revert a defective batch in a new commit, preserving previously published URLs.

## Data schema and quality
Inventory maps each category to its reserved slugs. tools.json is the active subset. Each record includes slug, name, description, numeric fields (label with units, value, maximum, integer flag), result unit, worked example, limitation and a question with an answer. An active record must resolve to one tested rule. lib/formulas.mjs contains the arithmetic. Measurements are US customary. Dependencies are resolved on Node 22 and frozen in the lockfile after a successful run. Tailwind v4 uses @tailwindcss/postcss and the CSS-first configuration in app/globals.css.

## Batch procedure
Start from the latest main on a feature branch. Add candidates by category; keep existing slugs unchanged. Merge only distinct search intents. Prepare examples independently from the software, verify units, rounding, invalid inputs and extreme values. Register new math only when needed. Reject unsupported and duplicate entries; pending candidates do not enter generateStaticParams or the sitemap. Run npm ci, npm test, npm run build, npx tsc --noEmit and node scripts/check-export.mjs. Review the diff against main for removed or renamed records. Inspect each changed result, mobile layout, keyboard use and related links before release. The exported page count includes home, active categories, tools and policies. The 404 document is separate.

## SEO and monetization
SITE_URL is the final approved origin. Without it robots disallows crawling, HTML is noindex and sitemap contains no URLs. Review canonicals, absolute sitemap locations and robots in a fresh export with the final origin. Affiliate tag canibringthis-20 is reserved; no commercial link is emitted. Verify Amazon US rules, qualifying link format, site registration and disclosure before activation. No AdSense scripts, advertising placeholders, artificial clicks or ads.txt. Establish contact and review privacy obligations for the chosen host before launch. Demand, search volumes, competition and income are unverified.

## Deployment handoff
Next mission only: a separate Cloudflare Pages project atlas-home-calculators, authorized repository, main, repository root, Node 22, npm run build, output out. Set the verified SITE_URL and test preview indexability separately before opening production indexing. No infrastructure was connected for this mission.

## Decision log and learning history
The GitHub integration read the public repository but rejected the first contents write (403). The owner-authenticated GitHub editor successfully initialized main. Single-file editor commits preserve history. Activate distinct, useful tools first; the initial 100 candidates are a backlog. Future sites need their own repository, project ID, isolated recovery documentation and commercial validation.
