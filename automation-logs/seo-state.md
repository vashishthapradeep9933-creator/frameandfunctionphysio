# SEO, AEO, GEO & Technical Maintenance State Log

**Website:** `https://frameandfunctionphysio.com/`
**Workspace:** `C:\Users\Himanshu Yadav\.gemini\antigravity\scratch\frameandfunctionphysio`
**Practitioner:** Dr. Gargi Jaimini (PT) — Solo Practitioner
**Last Updated:** 2026-12-18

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
| `/` (`index.html`) | 2026-12-18 | 2026-12-18 | None (baseline preserved) | Ready (no metadata edit made) | Added missing `<!DOCTYPE html><html lang="en-IN">`; fixed duplicate `id="enquiry"` |
| `/robots.txt` | 2026-12-18 | — | — | N/A | HTTP 200; allows Googlebot, Bingbot, GPTBot, ChatGPT-User, PerplexityBot, Applebot, ClaudeBot; points to sitemap |
| `/sitemap.xml` | 2026-12-18 | 2026-12-18 | — | N/A | Updated `<lastmod>` from `2026-10-22` to `2026-12-18` |
| `/llms.txt` | 2026-12-18 | 2026-12-18 (created) | — | N/A | Created factual clinic summary; live returns 404 until deployed |

**Last Substantive Content Addition:** None yet (tracked for max 1–2/week cadence).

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

### P0 — Owner-Approved Next-Run Fixes (Queued for Next Scheduled Run)
1. **Solo Practitioner Guardrail Cleanup (`index.html` `#team` & clinic copy):** **OWNER CONFIRMED (2026-12-18):** Remove the `Dr. [CONSULTANT_NAME] — Consultant Physiotherapist — Joining Soon` placeholder card from `#team` and align `#team` / plural clinic copy (`"Our tools and space"`, `"Our approach"`, `"We stay with you"`) to solo practitioner **Dr. Gargi Jaimini (PT)** (do not alter real patient review quotes).
2. **Clinic Timings Alignment (`index.html`):** **OWNER CONFIRMED (2026-12-18):** Keep clinic timings as **10:00 AM – 8:00 PM, Monday to Sunday (`Mon – Sun`)** everywhere — update the top notice bar (`Mon – Sat` -> `Mon – Sun`) so it matches visible FAQ #4 and JSON-LD `openingHoursSpecification`.

### P1 — High-Impact SEO, AEO & GEO Upgrades (Subject to 14–30 Day Cooldown)
1. **Meta Title & Description Optimization:**
   - Current `<title>` is 92 chars (SERP truncation risk); tighten to ~55–60 chars targeting Panchyawala/Jaipur physiotherapy intent.
   - Current `<meta name="description">` is 324 chars (SERP truncation risk); tighten to ~145–160 chars.
   - Clean up bloated `<meta name="keywords">` (22 phrases).
2. **Verified Credentials & Entity Enrichment (GEO):**
   - Incorporate verified credentials (`MPT (Sports & Orthopedics)`, `Women's Health certification`, `RCAP & NCAHP registered`, `SDMH and Durlabhji internship`) into visible About/Doctor section and JSON-LD `Person` (`#dr-gargi`).
   - Add verified Justdial and Google Business Profile (`maps.app.goo.gl` / `share.google`) URLs to `sameAs` if desired (only active verified profiles).
3. **AEO FAQ Alignment:**
   - Synchronize visible `#faq` accordion questions (currently 7 questions) and `FAQPage` JSON-LD (currently 8 slightly differently worded questions) so schema strictly mirrors visible on-page Q&As with concise 40–60 word direct answers.

### P2 — Performance, Accessibility & Cleanup
1. Add explicit `width` and `height` attributes to the 15 `<img>` elements missing dimensions (`/img/*.webp` and therapy icons) to prevent CLS.
2. Remove unused `fonts.googleapis.com` / `fonts.gstatic.com` `<link rel="preconnect">` tags (no Google Font CSS is loaded) or verify font loading.
3. Audit/remove unused legacy Vite/React bundle files in `assets/` (`home-*.js`, `entry.client-*.js`, etc.) if no longer needed.

---

## 5. Run History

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
