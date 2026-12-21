# LOTACHI: project instructions for Claude

Read this first in every session. Then read, in order:

1. `HANDOVER.md`: where the work stands, known bugs and the next tasks.
2. `DECISIONS.md`: what the founder has confirmed, kept apart from proposals.
3. `DESIGN_SYSTEM.md`: before any visual or layout change.
4. `BUSINESS_CONTEXT.md`: before any copy, pricing, regulatory or positioning change.
5. `docs/strategy-gap-analysis-2026-12.md`: before any strategy or positioning work. It maps the site
   against Business Plan v3.2 and the founder's 17 Dec directions (D-26). Its P0–P3 plan **awaits the
   founder's approval**, so don't implement any of it unasked. The founder's answers are
   `DECISIONS.md` D-27.
6. `docs/data-architecture-proposal.md` (v2) and `docs/data-architecture/phase1-schema.sql`: before
   any storage, form-backend or profile work. The direction is approved in principle (`DECISIONS.md`
   D-28), but the v2 detail is **awaiting review**. Don't build the backend, run an import or touch
   production until the founder approves. v3 (21 Dec) extends it:
   `docs/registration-platform-proposal-v3.md` and `docs/communications-proposal.md`, both
   **awaiting approval**.

Older background documents also exist: `PRODUCT.md`, `README.md`, `docs/legal-readiness-checklists.md` and `docs/media-consent-standard.md`. They are useful, but parts are **out of date**. For example, README still describes the Inter font, "no photography" and no cookie banner, and PRODUCT.md describes the old espresso/terracotta palette. Where they conflict with the five files above, the five files win.

## What this is

This is the pre-launch marketing and early-access site for LOTACHI.
- LOTACHI is a beauty "model opportunity" discovery and recruitment platform. It connects consumers
  ("Chi Chis") with beauty professionals, salons, clinics, educators, academies and brands that need
  models.
- The founder's vision: global model recruitment and beauty opportunity infrastructure, built as five
  conditional pillars (Marketplace, Pro, Connect, Brand Partnerships, Audiences).
- Only the Marketplace is being built. The site is a validation-stage lead-capture site. It has no accounts, no database of users, no bookings and no payments.

- Repo: `maksycodes/maksycodes`. The app lives in `lotachi/`, which is also the Vercel root directory.
- Founder and decision-maker: Amaka Ananti. Copy, pricing, legal and brand decisions belong to the founder. Never invent them.
- **The repo is public.** Anything committed here is world-readable. Never commit secrets, env values, personal contact details, or internal business-plan figures (fee hypotheses, costs, quotes, funding). Refer to "the internal business plan" instead.

## Working rules

- **Branch.** PR #29 (`final-refinement`) was merged into `main` and deployed on 20 Dec 2026, and no PR is open. Start new work on a branch from `main` (or the branch the user names) and push there.
- **Never merge or deploy to production** unless the user explicitly says so in that message. Pushing to `main` deploys production, so never push to `main` directly. Push to the branch; Vercel builds a preview automatically.
- **Preview URL:** per branch, `https://lotachi-git-<branch>-maksycodes-projects.vercel.app` (for example `lotachi-git-editorial-art-direction-...`).
- **Production:** lotachi.com, served from `main`. To roll back, promote the previous production deployment in the Vercel dashboard (`HANDOVER.md` §1 names it).
- **Finish every task** by pushing and summarising for review: what changed, how it was verified and anything you could not verify.
- **GitHub.** The GitHub MCP server is retired here. Use `gh api` REST only; `gh pr`, `gh issue` and GraphQL are refused.
  - PRs: `gh api "repos/maksycodes/maksycodes/pulls?state=open"`, then `.../pulls/<n>`
  - CI: `gh api repos/maksycodes/maksycodes/commits/<sha>/check-runs`
- **Secrets.** Never print secret values from `.env.local`, Vercel env vars or source code. List env var *names* only.
  - An old hardcoded reset token is in git history. Its endpoint has been removed everywhere (see HANDOVER §4, bug 1). Never copy its value anywhere.
- **Commits.** Do not put AI model names or identifiers in commits, PRs or code. Use whatever attribution trailer the session's system instructions specify.
- **Unclear briefs.** Auto mode is usually on: act on reasonable judgement, and ask only when blocked on a decision that is genuinely the founder's (copy claims, pricing, legal wording, brand).

## Non-negotiable content rules

These are summarised here; the rationale is in `DECISIONS.md`.

- **No fabrication.** No fake testimonials, provider or brand commitments, live availability, clinical guarantees, verification claims or unsupported savings claims. Illustrative opportunity cards must stay labelled as illustrative.
- **Honest status.** "Now" means available today. "Pilot" means being tested by hand in London. "Planned" means not built yet. Never imply that planned functionality works.
- **Clinical judgement** always belongs to the provider. LOTACHI never diagnoses, prescribes, judges suitability or treats.
- **Prescription-only medicines.** Never name, imply or price a prescription-only medicine (e.g. botulinum toxin) in public copy.
- **Brands.** Never name or show the logo of any prospective brand, manufacturer or distributor, and never imply that a relationship exists.
- **Consent.** Photo and video consent is always separate from treatment consent. Never imply a blanket photo requirement, and never promise that photos will never be asked for.
- **Age.** Joining is 18+, by self-declaration only. Do not call the site "age-verified".
- **Internal pricing.** Fee hypotheses from the business plan are never published, on the site or in this repo.
- **No unvalidated prices, projections or launch dates** in public claims. This includes invented
  "normal price" comparisons.
- **No new commercial commitments, and no visual-identity redesign,** without the founder's approval.
- **Legal pages** are placeholders pending solicitor review. Do not edit legal wording casually.

## Stack and commands

- Next.js 14.2 (App Router), React 18, TypeScript 5 (strict), Tailwind 3.4.
- Path alias: `@/*` → `src/*`.
- Run from `lotachi/`:
  ```bash
  npm run dev -- -p 3100   # dev server (pkill -f "next dev" first if one is running)
  npx tsc --noEmit
  npm run lint
  npm run build            # a "Failed to find font override values for Bodoni Moda" warning is expected and harmless
                           # it sometimes fails in next/font ("Cannot read properties of null (reading '1')"):
                           # a Google Fonts download flake, so run it again before suspecting the code
  ```
- **All copy lives in `src/content/*.ts`**, one file per page. Change copy there, not in components.

## Verification routine (expected before every push that touches UI)

1. `npx tsc --noEmit`, `npm run lint` and `npm run build` all pass.
2. Run Playwright against the dev server at **390, 768 and 1440** widths.
   - Playwright and Chromium are pre-installed: `require('/opt/node-tools/node_modules/playwright')`. Do not run `playwright install`.
   - Clear `.next/cache/images` if images look stale.
   - Scroll the whole page before full-page screenshots so lazy images load.
3. Check for:
   - no horizontal overflow (`scrollWidth <= innerWidth`)
   - no broken images (`naturalWidth > 0`)
   - no console errors (a TikTok embed 403 is sandbox-only noise)
   - no image used twice on a page (decode the Next `/_next/image?url=` param)
   - **axe-core** with no WCAG 2 A/AA violations. Inject `node_modules/axe-core/axe.min.js`, then run `axe.run(document,{runOnly:['wcag2a','wcag2aa']})`.
   - for sticky elements: pinned at `top: 96px` (`lg:top-24`) and released after their section
4. When a brief asks for it, report word count and page height before and after.
   - To measure the baseline after editing: `git stash push -u`, measure, then `git stash pop`.
5. Send the user screenshots when the change is visual.
