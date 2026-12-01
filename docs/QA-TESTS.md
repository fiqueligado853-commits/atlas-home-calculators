# Reproduce QA

Use Node 22. npm ci installs the locked tree. npm test exercises the catalog, worked examples, units, rounding, impossible fits, bad inputs, route preservation, and transactional imports. npm run build repeats formula tests and exports static HTML to out. Run npx --no-install tsc --noEmit and node scripts/check-export.mjs. The latter traverses internal HTML link targets and checks page headings, titles, descriptions, robots, the sitemap and omission of pending tools. Record new accepted slugs in data/published-routes.json after review.

Verify static prototype runs this sequence with indexing disabled and checks high-severity production dependency advisories. The Browser and production-origin QA workflow uses the reserved origin https://atlas-test.invalid; it checks the populated sitemap, serves out on loopback, opens each calculator in Chrome at 375 and 1280 pixels, clears a measurement and restores defaults, checks result text, overflow, JavaScript errors and the presence of supported diagrams. These are automated checks. Physical device testing, print preview inspection, real-domain hosting, independent editorial review, demand and sales measurement remain separate.

Operational evidence and counts are in PROGRESS.md. For each code revision use its own workflow results; earlier transient failures can belong to incomplete multi-file changes.
