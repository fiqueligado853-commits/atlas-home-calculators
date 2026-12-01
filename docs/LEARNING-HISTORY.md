# ATLAS-01 learning history

Mission 01 decisions and earlier lessons remain in MASTER-PROTOCOL.md.

## Mission 02 — Git integration checkpoint
The signed-in Cloudflare Pages Git import screen for fiqueligado853-commits did not list atlas-home-calculators. GitHub requires an email verification in Confirm access (sudo mode) before showing the installed app's repository settings. The verification email was requested. No permissions were changed, no Pages project was created, and no hosted URL or deployment ID is available at this checkpoint. The 27-page build and browser checks from Mission 01 are GitHub evidence only.

Resume in the existing GitHub installation settings after owner verification. Preserve all existing selections and add only atlas-home-calculators; refresh the Pages repository list, confirm main and use the documented static build settings with SITE_URL unset. Check the live deployment and the documentation-triggered deployment before reporting success.

## Mission 02 — Deployment evidence (2026-12-01)

This section supersedes the previous deployment checkpoint while preserving its historical record.

- Project: ATLAS-01 — Atlas Home Calculators.
- Authorized repository: fiqueligado853-commits/atlas-home-calculators.
- Production branch: main.
- Cloudflare Pages project: atlas-home-calculators.
- Hosted URL: https://atlas-home-calculators.pages.dev/
- Build command: npm run build.
- Output directory: out.
- Node.js: 22 (documented configuration).
- Automatic deployments: enabled and confirmed.
- Production commit confirmed: 3eaed2dc897535e988e4d63a398e457ee50fc013.
- Deployment URL: https://d689b3b7.atlas-home-calculators.pages.dev/

The owner confirmed three successful Cloudflare deployments:
- 1f4e54e
- ec4fecc
- 3eaed2d

### Hosted QA evidence

- HTTPS: passed.
- Static content pages: 27.
- Functional calculators: 12.
- Pending candidates: 88.
- Pending routes return HTTP 404.
- Desktop browser QA at 1280px: passed.
- Mobile browser QA at 375px: passed.
- HTML noindex: confirmed.
- Robots crawling restrictions: confirmed.
- Empty sitemap: confirmed.
- Commercial links: disabled.
- AdSense: disabled.

Hosted QA workflow:
https://github.com/fiqueligado853-commits/atlas-home-calculators/actions/runs/46552643945/attempts/2

The GitHub workflow completed successfully.

Physical device testing and print preview remain unverified.

### Errors and recovery lessons

1. Cloudflare initially did not list the new GitHub repository. The integration required owner verification and repository access configuration.

2. GitHub requested identity verification by email. Verification codes must only be entered directly into GitHub.

3. The Work agent reported an initial HTTP 522 error during hosted validation. A subsequent attempt passed.

4. GitHub connector write operations returned HTTP 403 despite repository access being available. Do not repeat failed writes indefinitely. Use the authenticated GitHub web editor for authorized documentation changes when necessary.

5. Work usage limits interrupted execution. Preserve checkpoints and resume from the latest verified state instead of restarting completed missions.

6. The Work agent prepared ATLAS-01-missao-02.patch, but the owner could not load or download it. The documentation update is being reconstructed from the verified repository records, deployment screenshots and hosted QA evidence.

7. Never use another project's Codespaces, terminal, repository or Cloudflare configuration to perform ATLAS operations.

## Permanent operational strategy — ATLAS

Approved by the owner on 2026-12-01.

### Division of responsibilities

- Work: initial site architecture, technical infrastructure, reusable templates, automated validation, GitHub and Cloudflare configuration.
- ChatGPT: market research, batch preparation, content generation, code preparation, differentiation and quality review.
- Gemini: complementary research and independent project operations.
- Owner: simplified manual GitHub publication.
- Cloudflare Pages: automated builds and deployments.

Reserve Work resources for infrastructure and necessary complex technical corrections.

Do not consume Work resources for routine batch generation when the existing architecture supports manual imports.

### Production targets

- Two new independent sites per day.
- Up to 100 new useful pages per existing site per day.
- Minimal manual intervention.
- Reusable infrastructure.
- Low operational cost.

These are experimental productivity targets, not validated production capacity or guaranteed results.

Quality always takes precedence over quantity.

### Mandatory batch preparation

Before preparing any new batch:

1. Verify the authorized repository and project identity.
2. Read START-HERE.md and every required document referenced by it.
3. Read BATCH-100-PROTOCOL.md.
4. Inspect the actual data schema, active inventory, formulas and accepted routes.
5. Preserve all previously approved pages and slugs.
6. Generate only distinct and genuinely useful records.
7. Ensure each active record uses a functional and tested calculation rule.
8. Do not activate unsupported tools by adding JSON records alone.
9. Follow the documented import procedure.
10. Verify the batch before production deployment.

Do not assume independent batch JSON files are supported until the existing importer has been inspected and tested.

### Mandatory page quality

Every new page must satisfy the applicable requirements:

- Natural American English.
- Distinct search intent.
- Original and useful content.
- Correct calculations.
- Correct US customary units.
- Relevant examples.
- Accurate limitations.
- Specific metadata.
- Unique and stable URLs.
- Functional internal links.
- Consistent navigation.
- Complete shared footer.
- Accessible institutional pages.
- Mobile responsiveness.
- Appropriate visual diagrams.
- Relevant and authorized commercial links only when enabled.
- No misleading claims.
- No invented sources.
- No repetitive filler.
- No empty advertising placeholders.

Reject duplicate, unsupported or low-value pages.

Do not publish pages merely to reach a numerical target.

### Technical release gate

Follow MASTER-PROTOCOL.md and QA-TESTS.md.

Required checks include:

- npm ci
- npm test
- npm run build
- npx --no-install tsc --noEmit
- node scripts/check-export.mjs

Preserve the accepted-route baseline.

Review the actual changes before merging into main.

A GitHub Actions check does not automatically prevent a Cloudflare production deployment unless an effective release gate is configured and verified.

Do not bypass the documented feature-branch and validation procedure.

### Knowledge preservation

Preserve the reusable lessons obtained from the Gemini reference project:

- Next.js static export.
- Central JSON data.
- Reusable page templates.
- Programmatic static route generation.
- Automatic sitemap generation.
- Consistent navigation and shared footers.
- Batch-oriented expansion.
- Content differentiation through genuine utility.
- Minimal manual publication steps.
- Independent repositories and hosting projects.

Never copy another project's content, tracking identifiers or domain settings automatically.

Preserve the earlier ATLAS research strategies:

- Reverse engineering successful utility sites.
- Blue Ocean opportunity discovery.
- Emerging-market discovery (Beach Tennis effect).
- Recent organic-growth winners.
- Keyword and SERP investigation.
- Interactive tools combined with programmatic SEO.
- AdSense-first monetization.
- High-ticket affiliate opportunities where commercially justified.

Commercial demand, competitor traffic and revenue remain unverified.

### Absolute project isolation

Never access or modify unrelated projects during ATLAS operations.

Protected projects include:

- vera-health-notes
- verahealthnotes.com
- ANDREI
- canibringthisonplane.com
- Independent Gemini projects

Verify the repository and Cloudflare project before every relevant change.

Share reusable technical knowledge, never mix project-specific data.

## Current handoff

The ATLAS prototype is deployed and hosted QA passed.

Mission 02 technical deployment: completed.

Mission 02 documentary closure: pending confirmation of the documentation commit and its resulting deployment.

Mission 03: not started.

Current active calculators: 12.
Current static content pages: 27.
Pending tool candidates: 88.

Next objective: prepare the first expansion toward 100 active useful tool pages using the existing architecture and verified batch protocol.

Do not purchase a domain, enable indexing, activate Amazon links or enable AdSense without the corresponding authorization and validation.

Always consult the latest persistent project documentation before resuming work.
