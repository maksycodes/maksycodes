# Editorial simplification and conversion audit (18 Dec 2026)

**Status: on the preview branch `editorial-art-direction`, awaiting the founder's review.
Not deployed to production.**

The brief: make LOTACHI feel like a premium beauty brand, not an information-heavy site. Cut visible
copy by about 30–40%, lead with short benefit headlines, remove repetition, and keep the detail in
the FAQ, the Model Care Standard and expandable sections. Keep the safety disclosures, the honest
pilot status, the founder story and the editorial visual identity. Consolidate rather than add.

The `/for-models` acquisition brief from the same day is folded in here.

## 1. Result in numbers

Words are the visible text inside `<main>` (nav and footer excluded). Heights are full-page heights in
pixels. "Before" is commit `11e02df`, the branch as it stood before this work.

| Page | Words before | Words after | Change | Height 1440 | Height 390 |
|---|---:|---:|---:|---|---|
| `/` | 391 | 352 | −10% | 4984 → 4948 | 7028 → 6781 |
| `/for-models` | 387 | 318 | −18% | 4234 → 4283 | 6098 → 6731 |
| `/models` (registration) | 453 | 118 | −74% | 2936 → 1408 | 6012 → 2985 |
| `/for-providers` | 355 | 275 | −23% | 5013 → 4560 | 7672 → 6768 |
| `/providers` (registration) | 567 | 248 | −56% | 4810 → 2221 | 7629 → 4308 |
| `/providers/international` | 510 | 239 | −53% | 4616 → 2058 | 7473 → 4285 |
| `/brands` | 525 | 260 | −50% | 5715 → 3782 | 8126 → 5393 |
| `/how-it-works` | 449 | 289 | −36% | 4768 → 4047 | 7172 → 5470 |
| `/standards` | 571 | 435 | −24% | 4076 → 3683 | 7398 → 6602 |
| `/about` | 945 | 772 | −18% | 6557 → 5296 | 9697 → 8219 |
| `/faq` | 214 | 187 | −13% | 2374 → 2419 | 4442 → 4360 |
| `/us` | 329 | 169 | −49% | 2079 → 1803 | 3744 → 3212 |
| `/contact` | 85 | 85 | 0% | unchanged | unchanged |
| **Total** | **5,781** | **3,747** | **−35%** | | |

The registration forms are now stepped, so the heights for `/models` and `/providers` show step 1
only.

`/for-models` is a little taller because its gallery is now a six-tile category grid. It has 18% fewer
words, and it is the one page that gained structure (a "Why" band and a trust section), because
its brief asked for them. Old sections were removed to make room: the facts strip, the
"What to know" block and two FAQs.

## 2. Principles applied

- **One idea per section, said once.** "Free to join, 18+", "piloting in London, open worldwide"
  and "the provider sets the price" each used to appear three or four times on one page. Each now
  appears once per page, usually in the hero note.
- **Detail moves down, not out.** Long explanations went to the FAQ, the Model Care Standard, or an
  expandable section on the same page. No safety disclosure was deleted.
- **Headlines carry the message.** Body lines are now one sentence where possible.
- **Honest status kept.** Now / Pilot / Planned tags remain. Every pilot arrangement, such as paying
  the provider directly, still says it is a pilot arrangement.

## 3. Page by page

### Homepage `/`
Structure unchanged: hero, treatment filter, illustrative opportunities, case band, pathway panels,
three steps, closing.
- Hero explainer: "Be the model for academies, professionals and educators. See the price and who's
  treating you before you go." Note: "Free to join, 18+. Piloting in London, open worldwide."
- **The hero email box is replaced by two buttons:** "Join Early Access" (to the registration form)
  and "How it works". See §5.
- The provider and brand panels are cut to one line each. Brands: "Models for your product
  training." / "For brands running education, demonstrations and launches. Early stage, no live
  service yet."
- Closing: "Join the movement. Become a Chi Chi." The registration button comes first. Below it, a separate,
  clearly labelled mailing-list box ("Not ready yet? Get occasional updates by email.").

### `/for-models` (rebuilt as an acquisition page)
1. **Hero** (new, camera-verified photo of three women laughing): "Try something new in beauty,
   *for less*." / "Be the model for free and discounted hair, beauty, skincare, makeup, nails and
   aesthetics sessions. Free to join for adults 18+." Buttons: Join Early Access, See how it works.
2. **Why join LOTACHI?** "Joining LOTACHI means becoming a Chi Chi, part of a movement of people who want to feel good for less." Four short benefits on the blush band: Try something new for less ·
   Help someone grow · Know before you say yes · Choose what suits you.
3. **Every Chi Chi is *welcome*.** One inclusion line beside the three dark-background portraits.
4. **From hair to aesthetics.** Six category tiles (Hair, Beauty, Skincare, Makeup, Nails,
   Aesthetics), labelled "Examples, not live listings."
5. **How it works.** Five steps, each tagged Now, Pilot or Planned. The "Attend" step says that
   during the pilot any price is paid to the provider directly, and that this may change.
6. **Your care, *written down*.** A dark trust section for the Model Care Standard. It has two
   expandables: "What a provider should tell you before you agree" (who treats you and their stage,
   supervision and whether the supervisor is in the room, full price, photo or video use with
   separate consent, cancellation and aftercare) and "Who's responsible for what" (the provider's
   clinical duties and LOTACHI's marketplace duties side by side). It also has the buttons "Read
   the standard" and "Raise a concern", and one line: "Before any treatment, tell the provider about
   recent treatments, medicines or skin conditions, even if they don't ask." The FAQ answer "What if
   I have had previous treatments?" says the same. LOTACHI never asks for treatment history, so no
   health data is collected. The accreditation caveat and the medical-help line (999 / NHS 111) were
   moved off this page at the founder's request: the caveat is on `/standards`, and the medical line
   is on `/standards` and in the FAQ aftercare answer.
7. **Four key FAQs** plus "See all questions".
8. **Closing:** "Join the movement. Become a Chi Chi." This now goes to the real registration form, not the mailing
   list.

Fixes from the acquisition brief: the age wording is 18+ everywhere, the copy no longer reads as
student-led only, and direct payment is qualified as a pilot arrangement.

### `/models` (registration)
- Before: a headline, three paragraphs, five side notes, a social block, the form's own heading and
  intro, and a 20-plus-field form on one screen.
- After: "Join Early Access." / "Free for adults 18+. Tell us what you'd like to try, and we'll let
  you know about opportunities near you." Then three tick points:
  - "Our first stop is London. Sign up from anywhere to show us where to launch next."
  - "No photos or suitability questions at sign-up."
  - "During the pilot, if a session has a price, you pay the provider, not LOTACHI."
- Then the form, in three steps (§6).
- A wrong line was removed: "LOTACHI never takes payment" conflicted with D-27 E.

### `/for-providers`
The lead and benefit bodies are shortened, and the "Coming later" section is removed. Roadmap items
are not needed to convert a pilot provider. **The pricing wording is untouched** while the
founder's wording is still pending.

### `/providers` and `/providers/international` (registration)
The intros are cut to two lines, the cross-link to a single sentence, and the forms are stepped.

### `/brands`
- Intro: "Models for your product training, found for you." / "Models for your practitioner
  education, demonstrations and launches, so your trainers can focus on teaching. Early stage, open
  to partners worldwide."
- Five one-line uses: Training models · Demonstrations and launches · Last-minute cover · Every
  location · Practitioner network.
- One positioning line: "Works alongside how you already recruit, book and train. No new software."
- Pilot: "Starting in and around London and Essex. Happy to talk to teams anywhere."
- The enquiry form is in two steps.
- No brand is named, and nothing implies an existing relationship.

### `/how-it-works`
"Five steps" stays as the core. "What's next" is now a list of headings only. The "Who it's for"
pathway panels are removed, because they repeat the homepage and the nav menu. The page ends on the
closing band.

### `/standards`
The eight commitments and "When something isn't right." stay visible. "How to raise a concern" and
"What we may do" are now expandables. The clinical note stays visible. Intro: "What we ask of every
provider, written down. Not a certification, and still evolving."

### `/about`
**The founder story is intact.** The removed lines were duplicates of the pull quotes ("That
feeling…", "And so, LOTACHI was born."). The skin-journey intro is shorter, the vision is one
sentence, and the stage is one sentence. The closing band adds a text link for providers.

### `/faq`
- Answers are aligned with the new pages: 18+, pilot-qualified payment, and no "supervised" claim in
  the definition.
- One new question: "Is there an age limit?" The answer is that joining is by self-declaration, and
  that providers may ask for photo ID when you attend.

### `/us`
Each block is cut to one or two sentences. The discovery-phase disclaimer stays.

### `/contact`
Unchanged.

## 4. Where the detail now lives

| Detail | Was | Now |
|---|---|---|
| Free vs discounted vs "model price" | `/for-models` "What to know" | FAQ |
| Eligibility, cancellation, short notice | `/for-models` "What to know" | FAQ |
| What a provider must disclose | spread across pages | `/for-models` expandable + `/standards` |
| Provider vs LOTACHI responsibilities | `/for-models` paragraph | `/for-models` expandable + `/standards` |
| How to raise a concern / what we may do | `/standards`, always open | `/standards` expandables |
| Roadmap ("Coming later", "What's next") | prose blocks | `/how-it-works` heading list only |
| Privacy, payment, age and social notes | `/models` side notes | three tick points + FAQ |

## 5. Registration versus mailing list

Before, "Join Early Access" sometimes opened the real registration form and sometimes only
collected an email address for the mailing list.

- **"Join Early Access" now always means the registration form** (`/models`). The hero, sticky
  mobile bar, every closing band and the for-models CTA all link there.
- **The mailing list is labelled as updates only:** "Get updates", in the home closing band and the
  footer. It no longer uses the "Join Early Access" label.
- **Trade-off for the founder:** the homepage hero no longer captures an email in one step. Visitors
  are sent to the fuller form instead. This should produce better-qualified registrations, but
  fewer raw sign-ups. If raw volume matters more at this stage, the hero email box can be restored
  under a clear "Get updates" label.

## 6. Progressive forms

- **Model form, 3 steps.**
  - About you: name, email, country, city. Mobile, postcode and preferred areas are optional and
    tucked into a "details" toggle.
  - What you'd like: travel, categories, availability, notice, price interest.
  - Confirm: 18+, consent, privacy.
- **Provider forms, 3 steps.** About you and your business; How you recruit models; Pricing and
  confirm.
- **Brand form, 2 steps.**
- **Behaviour.**
  - Each step shows "Step X of Y" with a progress bar.
  - Continue checks only that step's required fields. Back keeps answers.
  - Focus moves to the progress line, and reduced motion is respected.
- **Unchanged.**
  - Every research and preference question is still asked.
  - The payload sent to Formspree is identical, so no data handling changed.
- **Not the same as the paused "Request B"** (HANDOVER §5). These steps are client-side only, with
  one submission at the end. Saving partial answers needs the Phase 1 backend.

## 7. Verification

- `npx tsc --noEmit`, `npm run lint` and `npm run build` pass.
- All 13 pages were checked at 390, 768 and 1440 wide. None had horizontal overflow, broken
  images, axe-core WCAG 2 A/AA violations or console errors. (The homepage carousel's hidden
  duplicate is the known false positive.)
- The stepped forms were tested in a browser with submissions blocked:
  - empty Continue shows the step's errors
  - valid Continue advances
  - Back keeps answers
- **Not tested:** real Formspree delivery. As before, the founder wants the full registration
  journey tested end to end before the merge.

## 8. For the founder to decide

1. Approve this simplification for the preview, or name the pages to revisit.
2. The homepage hero: is a registration button only (current) acceptable, or should the email box
   be restored as "Get updates"?
3. Model form categories: the form offers Hair, Aesthetics, Beauty, Nails, SPMU and Other, while
   `/for-models` shows Skincare and Makeup as their own categories. The form was left unchanged to
   keep the data schema stable. Should Skincare and Makeup be added?
4. Still open from before: pricing wording on `/for-providers`, adopting the `/us` draft, the
   Phase 1 backend go-ahead, and production deployment.
