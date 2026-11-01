# Norouz structured-data correction — 2026-11-01

## Evidence and scope

Owned public project: https://norouz.akhave.in/ → https://github.com/akhavein/norouz.
Base main: `74f07316ecc1021a044acc650d9d89dd31b2e839`.
The October 17 SEO correction backlog identified unsupported Event, organizer,
free Offer and VirtualLocation claims on the year pages. A fresh HTTPS response
from `/en/2027/` still contained these claims on November 1. Rendered Chrome
content showed an astronomical countdown and timing reference, not an organized
online event. README and PRODUCT.md agree with that purpose.

Remove the Event node from all 15 generated year pages and use WebPage in the
client fallback. Retain visible content, canonical/hreflang, timing Dataset,
FAQPage, WebSite, BreadcrumbList, OG images and all 21 sitemap URLs. The newer
Persian Gregorian-date correction remains intact. No search/index submission.

## Coordination and access

Checked current task inventory and GitHub PRs: no active Norouz writer or open
PR found. Latest prior Pages run succeeded; upstream was rechecked unchanged
before publication. Worked in an isolated clone; original checkout's .gitignore,
agent/design files and manual QA report were preserved. No changes to MyVPN,
Rooydad, Hitchi, Chashni, Calendar or Dolomites.

Read repository AGENTS.md, IMPECCABLE.md conditional guidance, PRODUCT.md,
README, SEO checklist, deployment workflow, local project inventory and project
reference memory. The local Codex memories directory had no summary available.
This is a metadata correction, with no visual UI redesign.

Search Console browser access reached Google sign-in (Email or phone), so fresh
query/click/impression/indexing/inspection evidence is unavailable. Previous
October 19 sitemap "Couldn't fetch" status had an October 11 last-read date;
it is not treated as a current outage. No credentials or access changed.

## Validation

- Production build, SEO output checks, route-model checks and ESLint passed
  locally with Node 24 and existing local dependencies.
- All 21 sitemap pages: parseable JSON-LD, one self canonical, reciprocal
  en/fa/x-default alternates matching sitemap, no unsupported event/offer claims.
- All 15 year pages: five retained schema types, nonempty UTC/Tehran Dataset
  values exactly matching visible time elements and shared parseable instant.
- Existing Persian Gregorian-date assertions pass.
- Client fallback: 18 locale × countdown-phase × existing-metadata cases pass;
  existing server metadata is preserved and cleanup removes only its own script.
  This regression is included in the CI `seo:check` command.
- Injected Event into built `/en/2027/`: guard rejected it; output restored and
  clean check passed. Generated HTML diff verified to change only JSON-LD.
- Existing HTTP SEO regression passed against the loopback production build.
- `git diff --check` passed. Robots and sitemap source unchanged.

## Release and follow-up

Publish through the existing main → GitHub Pages workflow, which performs a
fresh npm ci and Node 22 build/SEO checks before deployment. Record the exact
release commit, successful run and post-deploy public verification in the run
handoff. Publication and technical checks do not establish Google recrawling,
index inclusion, rich-result eligibility or ranking improvement.

Next: after an authorized signed-in Search Console session is available, inspect
a representative corrected year URL and sitemap report date. Prioritize further
content only from actual query/page evidence. Do not mass-request indexing or
resubmit unchanged sitemaps simply because an old report says "Couldn't fetch".
