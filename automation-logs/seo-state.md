# SEO, AEO, GEO & Technical Maintenance State Log

**Website:** `https://frameandfunctionphysio.com/`
**Workspace:** `C:\Users\Himanshu Yadav\.gemini\antigravity\scratch\frameandfunctionphysio`
**Practitioner:** Dr. Gargi Jaimini (PT) — Solo Practitioner
**Last Updated:** 2026-12-19

---

## 1. Telemetry & Integration Status
- **GA4:** Client-side tag `G-1X930QGMY3` embedded in `index.html` (bot/Lighthouse sessions excluded). **Telemetry not connected** to this agent (no GA4 API credentials or exported reports in workspace).
- **Google Search Console (GSC):** **Telemetry not connected** (no GSC API access or CSV exports found in workspace).
  - *Free Setup Step:* Export GSC Performance CSVs (`Queries.csv`, `Pages.csv`) into `automation-logs/gsc/` weekly so scheduled runs can read real impressions, clicks, and CTR.
- **Git & Hosting:**
  - Git remote `origin` -> `https://github.com/vashishthapradeep9933-creator/frameandfunctionphysio.git` (`master` branch reachable).
  - Hosting: Vercel project `frameandfunctionphysio` (`.vercel/project.json`), deployed via `deploy_to_live.bat` (`git push origin master` + `npx vercel --prod --yes`). Local `vercel` CLI is not pre-installed/authenticated without interactive `npx` install/login.
  - Hostinger MCP: Connected for domain/DNS, returns 0 agency/VPS orders (live site is served from Vercel).
- **CLI Tools Verified:** `git`, `node`, `npm`, `npx`, `curl.exe`. (`lighthouse` CLI not installed.)

---

## 2. Page Audit & Cooldown Tracker

| Page / Resource | Last Audited | Last Technical Fix | Last Metadata/Copy Edit | Metadata Cooldown Expiry | Notes |
|---|---|---|---|---|---|
| `/` (`index.html`) | 2026-12-19 | 2026-12-19 | 2026-12-19 | 2027-01-18 (30-day cooldown) | P0 solo-practitioner & `Mon – Sun` timings fixes; P1 `<title>` (57c), `<meta description>` (148c), credentials/GEO enrichment, `BreadcrumbList`, 8-Q&A 1-to-1 `FAQPage` sync; removed unused Google Fonts preconnects |
| `/robots.txt` | 2026-12-19 | — | — | N/A | Verified clean; allows Googlebot, Bingbot, GPTBot, ChatGPT-User, PerplexityBot, Applebot, ClaudeBot; points to sitemap |
| `/sitemap.xml` | 2026-12-19 | 2026-12-19 | — | N/A | Updated `<lastmod>` to `2026-12-19` |
| `/llms.txt` | 2026-12-19 | 2026-12-19 | — | N/A | Synced `Mon – Sun` clinic hours, Google Reviews link, and `Last Updated: 2026-12-19` |

**Last Substantive Content Addition:** 2026-12-19 (Added verified credentials/registration block in `#about` & `#team`, plus Women's Health & winter joint stiffness AEO Q&A alignment in `#faq` on `/`; tracked for max 1–2/week cadence).

---

## 3. Baseline Audit Findings (2026-12-18)

### Fixed in Test Run
1. `index.html`: Missing `<!DOCTYPE html>` and `<html lang="en-IN">` opening tag (line 1 started directly at `<head>` while ending with `</html>`). Added `<!DOCTYPE html>\r\n<html lang="en-IN">`.
2. `index.html`: Duplicate `id="enquiry"` on both `.appointment-cta-section` and `.contact-layout` enquiry form. Renamed CTA banner ID to `id="consultation-cta"` so `#enquiry` uniquely targets the form.
3. `llms.txt`: Created factual `/llms.txt` in site root (live URL currently returns `404`).
4. `sitemap.xml`: Updated `<lastmod>` to `2026-12-18`.

### Verified Healthy in Baseline
- Live HTTPS root (`200`), `/robots.txt` (`200`), `/sitemap.xml` (`200`).
- Canonical (`https://frameandfunctionphysio.com/`) and `hreflang` (`en-IN`, `x-default`) valid.
- All local asset references (`/logo.webp`, `/dr-gargi.webp`, `/img/*.webp`, `/assets/index-BGmjWEDK.css`, favicons) exist on disk and are compact (`14–108 KB`).
- All 9 external Hostinger CDN image URLs return HTTP `200`.
- Single `H1` present; JSON-LD `@graph` (4 nodes: `MedicalBusiness`/`PhysiotherapyClinic`/`LocalBusiness`, `Physician`/`Person`, `WebSite`, `FAQPage`) parses cleanly.
- No unlisted social profile links (Facebook, LinkedIn, YouTube, Twitter/X) in `<a href>` or `sameAs`.
- Pure static HTML runtime with zero external render-blocking `<script src>` tags.

---

## 4. Prioritized Backlog

### P0 — Owner-Approved Fixes (Completed 2026-12-19)
1. **Solo Practitioner Guardrail Cleanup (`index.html`):** **COMPLETED (2026-12-19):** Removed `Dr. [CONSULTANT_NAME] — Joining Soon` placeholder card from `#team`, converted `#team` to single-card Dr. Gargi Jaimini (PT) spotlight with verified credentials, and aligned clinic copy (`#home`, `#about`, `#therapies`, `.conditions`, `#clinic`, `.recovery`, `#reviews` eyebrow, `#faq`, `#enquiry` placeholder, and `.clinical-specialties-section`) to solo practitioner (real patient review quotes preserved untouched).
2. **Clinic Timings Alignment (`index.html`):** **COMPLETED (2026-12-19):** Updated top notice bar (`Mon – Sat` -> `Mon – Sun`) and `#contact` (`10am – 8pm` -> `10:00 AM – 8:00 PM (Mon – Sun)`), matching visible FAQ #6 and JSON-LD `openingHoursSpecification`.

### P1 — High-Impact SEO, AEO & GEO Upgrades (Completed 2026-12-19; `/` now in 30-day cooldown until 2027-01-18)
1. **Meta Title & Description Optimization (`index.html`):** **COMPLETED (2026-12-19):** Tightened `<title>` from 92 chars to 57 chars (`Physiotherapist in Panchyawala, Jaipur | Frame & Function`), tightened `<meta name="description">` from 324 chars to 148 chars, trimmed bloated keywords list, and aligned OG/Twitter tags.
2. **Verified Credentials & Entity Enrichment (GEO):** **COMPLETED (2026-12-19):** Added `MPT (Sports & Orthopedics)`, `Women's Health certification`, `RCAP & NCAHP` registration, and `SDMH & Durlabhji` internship experience to `#about`, `#team`, and JSON-LD `Person` (`#dr-gargi`) `hasCredential`; removed keyword-spam `alternateName` entries; added verified Google Maps / Reviews URLs to `sameAs`; added `BreadcrumbList` node.
3. **AEO FAQ Alignment:** **COMPLETED (2026-12-19):** Synchronized visible `#faq` accordion and `FAQPage` JSON-LD 1-for-1 (8 matching Q&As with concise 40–60 word answers covering fees, women's health, winter joint stiffness/sciatica, timings, and home visits, plus non-diagnostic assessment note).

### P2 — Performance, Accessibility & Content Expansion (Next Backlog)
1. Create first dedicated high-intent service page (e.g., `/sciatica-treatment-jaipur.html` or `/womens-health-physiotherapy-jaipur.html`) once 1–2/week content cadence permits, matching clinic design/NAP/CTA with `FAQPage` + `BreadcrumbList` JSON-LD, internal link from `/`, and `sitemap.xml` / `llms.txt` updates.
2. Measure intrinsic dimensions of `/img/*.webp` and Hostinger therapy icons before adding explicit `width`/`height` attributes (CSS currently sets fixed heights).
3. Audit/remove unused legacy Vite/React bundle files in `assets/` (`home-*.js`, `entry.client-*.js`, etc.) if confirmed unused.
4. Remove dead legacy `enrichFaq()` script block (`index.html` lines 2130–2178) in a future safe cleanup pass.

---

## 5. Run History

### 2026-12-19 — DAILY SCHEDULED
- **Mode:** `DAILY SCHEDULED`
- **Telemetry:** Telemetry not connected (no GA4 API credentials or GSC CSV exports in `automation-logs/gsc/`).
- **Web Research:** Checked Jaipur seasonal winter joint pain, sciatica, and sports injury trends plus 2026 Google SEO/AEO/GEO (`llms.txt`, `FAQPage`, `LocalBusiness` entity) best practices.
- **Files Modified:**
  - `index.html`:
    - P0: Removed `Dr. [CONSULTANT_NAME] — Joining Soon` card from `#team`; converted `#team` to solo-practitioner spotlight for Dr. Gargi Jaimini (PT) with verified credentials; aligned plural clinic copy (`#home`, `#about`, `#therapies`, `.conditions`, `#clinic`, `.recovery`, `#reviews` eyebrow, `#faq`, `#enquiry` placeholder, `.clinical-specialties-section`); updated top notice bar (`Mon – Sat` -> `Mon – Sun`) and `#contact` timings (`10:00 AM – 8:00 PM (Mon – Sun)`).
    - P1 SEO: Tightened `<title>` (`92c` -> `57c`: `Physiotherapist in Panchyawala, Jaipur | Frame & Function`) and `<meta name="description">` (`324c` -> `148c`); trimmed `<meta name="keywords">`; aligned OG/Twitter tags; `/` entered 30-day metadata cooldown until `2027-01-18`.
    - P1 GEO: Enriched `#about`, `#team`, and JSON-LD `Person` (`#dr-gargi`) with `MPT (Sports & Orthopedics)`, `Women's Health certification`, `RCAP & NCAHP` registration, and `SDMH & Durlabhji` internship experience; cleaned spammy `alternateName` entries; added `BreadcrumbList` node; added verified Google Maps/Reviews URLs to `sameAs`.
    - P1 AEO: Synchronized visible `#faq` and `FAQPage` JSON-LD 1-for-1 (8 Q&As, concise 40–60 word answers covering fees, women's health, winter joint stiffness/sciatica, timings, and home visits, plus non-diagnostic assessment note).
    - P2 Tech: Removed unused `fonts.googleapis.com` / `fonts.gstatic.com` `<link rel="preconnect">` tags.
  - `sitemap.xml`: Updated `<lastmod>` to `2026-12-19`.
  - `llms.txt`: Added `Mon – Sun` clinic hours, Google Reviews URL, and `Last Updated: 2026-12-19`.
- **Validation:** Verified HTML structure, unique IDs, `<title>`/`<meta description>` lengths, 8-item visible-to-JSON-LD FAQ parity, and NAP/hours consistency across `index.html`, `sitemap.xml`, and `llms.txt`.
- **Deployment:** **STAGED LOCALLY (Post-Deploy Review & GBP Sync Update, 2026-12-19)** — Prior P0/P1 commit `285dae1` was pushed & deployed to Vercel by owner; subsequently updated `index.html` (`Write a review` -> `https://g.page/r/CXHpoG2Dju_9EBM/review`, synced all 25 real GBP reviews at `5.0 ★` rating from `google.com`, saved snapshot in `automation-logs/gbp-reviews.json`) plus `llms.txt`, `.vercelignore`, `scripts/sync-gbp-reviews.mjs`, and `.github/workflows/sync-gbp-reviews.yml` (Option B declined by Google API criteria for single-location Gmail account). Ready to commit, push, and deploy to Vercel.
- **Rollback Notes:** `git revert HEAD` (or `git checkout 1bd9a0c -- index.html sitemap.xml llms.txt automation-logs/seo-state.md`).
- **Next Queued Priority:** Monitor `/` performance (metadata locked until `2027-01-18`); on next eligible content cadence window, create first dedicated service page (`/sciatica-treatment-jaipur.html` or `/womens-health-physiotherapy-jaipur.html`).

### 2026-12-18 — TEST RUN (Initial Baseline)
- **Mode:** `TEST RUN`
- **Telemetry:** Telemetry not connected
- **Files Modified/Created (Staged Locally):**
  - `index.html` (prepended `<!DOCTYPE html><html lang="en-IN">`; deduplicated `id="enquiry"` -> `id="consultation-cta"`)
  - `llms.txt` (created)
  - `sitemap.xml` (`lastmod` -> `2026-12-18`)
  - `automation-logs/seo-state.md` (initialized)
- **Validation:** HTML DOCTYPE/root tags, ID uniqueness, hash links, JSON-LD syntax, and `sitemap.xml`/`llms.txt` all passed.
- **Deployment:** Live on Vercel production (`https://frameandfunctionphysio.com`, deployment `dpl_7jcRXLBshad9hqTkgsm2wYXUt68j`, GitHub commit `1bd9a0c` on `origin master`). Verified live `<!DOCTYPE html>`, `<html lang="en-IN">`, `/llms.txt`, and `/sitemap.xml`.
- **Rollback Notes:** `git checkout -- index.html sitemap.xml` and delete `llms.txt` + `automation-logs/seo-state.md`.
- **Next Queued Priority:** Execute owner-confirmed P0 fixes in `index.html` (remove `Dr. [CONSULTANT_NAME]` placeholder & plural clinic copy; update top notice bar timings to `Mon – Sun` `10 AM – 8 PM`), then apply P1 SEO/AEO/GEO metadata, verified credentials (`MPT`, `Women's Health`, `RCAP`, `NCAHP`, `SDMH`, `Durlabhji`), and `FAQPage` alignment on `/`.
