# Future deployment handoff

Create a separate Cloudflare Pages project named atlas-home-calculators in the publication mission. Select only fiqueligado853-commits/atlas-home-calculators, main, root directory, Node 22, build command npm run build, output directory out. For a controlled preview omit SITE_URL and confirm noindex, blocked robots and an empty sitemap. For the approved public origin set SITE_URL to the HTTPS origin without a path, then rebuild. Do not reuse the test origin atlas-test.invalid. Verify all routes, trailing slashes, category links, the contact destination, 404s, sitemap URL count, metadata, visible mobile controls and crawl policy on the real host. Keep preview branches out of the index. No Cloudflare account settings or DNS changes were made in Mission 01.

## Mission 02 — Active Cloudflare deployment (2026-12-01)

This section supersedes the previous future deployment handoff.

The Cloudflare Pages project has already been created and deployed successfully. Do not recreate it.

### Active infrastructure

- Project ID: ATLAS-01.
- Cloudflare project: atlas-home-calculators.
- Repository: fiqueligado853-commits/atlas-home-calculators.
- Production branch: main.
- Framework: Next.js static export.
- Node.js: 22.
- Build command: npm run build.
- Build output directory: out.
- Root directory: repository root.
- Automatic deployments: enabled.
- Hosted URL: https://atlas-home-calculators.pages.dev/

### Verified deployment evidence

Production commit confirmed on 2026-12-01:

3eaed2dc897535e988e4d63a398e457ee50fc013

Deployment URL:

https://d689b3b7.atlas-home-calculators.pages.dev/

Three successful deployments were confirmed by the owner.

Hosted QA evidence:

https://github.com/fiqueligado853-commits/atlas-home-calculators/actions/runs/46552643945/attempts/2

- HTTPS: passed.
- Static content pages: 27.
- Functional calculators: 12.
- Pending routes returning HTTP 404: 88.
- Desktop QA at 1280px: passed.
- Mobile QA at 375px: passed.

### Current indexing restrictions

Keep SITE_URL unset until the approved public launch.

Preserve:

- HTML noindex.
- Robots crawling restrictions.
- Empty sitemap.
- Disabled Amazon affiliate links.
- Disabled AdSense.

Do not use atlas-test.invalid as a public origin.

Do not purchase or connect a custom domain without authorization.

### Future batch deployment procedure

1. Read START-HERE.md and all required project documents.
2. Follow BATCH-100-PROTOCOL.md.
3. Inspect existing formulas, inventory and accepted routes.
4. Prepare new records and required calculation logic.
5. Validate the batch on a feature branch.
6. Execute the documented QA checks.
7. Verify that existing pages remain functional.
8. Merge only approved changes into main.
9. Confirm the automatic Cloudflare deployment.
10. Verify the hosted pages and record the results.

Do not assume that GitHub Actions automatically blocks Cloudflare deployments. Verify the release gate before publishing content batches.

Every published page must preserve working navigation, internal links, institutional links, complete shared footers, responsive design and correct calculation results.

### Recovery procedure

If a deployment fails:

- Inspect the actual Cloudflare build logs.
- Identify the failed commit.
- Correct only the affected ATLAS files.
- Run the relevant tests.
- Revert defective changes through a new commit when necessary.
- Preserve existing approved routes.
- Confirm the corrected deployment.
- Record the error and resolution in LEARNING-HISTORY.md.

An initial HTTP 522 error was reported during Mission 02. A subsequent hosted QA attempt passed.

GitHub connector writes returned HTTP 403. The authenticated GitHub web editor is the approved manual fallback for authorized documentation changes.

### Operational isolation

Work is reserved for infrastructure and complex technical corrections.

Routine content batches are prepared and reviewed in ChatGPT and published manually by the owner using the approved GitHub workflow.

Never modify another project's repository, hosting configuration, DNS, credentials or deployment settings.

Never use the Vera Health Notes Codespaces for ATLAS operations.

### Current handoff

Technical deployment is complete.

Documentary closure remains pending until all documentation updates and their resulting Cloudflare deployment are verified.

Do not recreate the Cloudflare project.

Do not repeat completed infrastructure work.

Preserve all previous knowledge and consult the latest project records before starting another mission.
