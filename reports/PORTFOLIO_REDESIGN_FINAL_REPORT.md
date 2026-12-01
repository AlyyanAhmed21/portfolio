# Portfolio Redesign: Final Report

**Date:** 30 Nov 2026 · **Companion:** [`PORTFOLIO_DESIGN_AUDIT.md`](PORTFOLIO_DESIGN_AUDIT.md), written before any edits.
Nothing was committed, pushed or deployed.

---

## 1. Summary of improvements

- **One design system instead of an override cascade.** The homepage used to load a dark neon theme (`style.css`) and then repaint it light through five `!important` layers (`light-refresh.css`). That cascade is what left the contact text white on cream. Both pages now share a single token-based stylesheet, `css/design-system.css`, built to the `portfolio.md` Part B spec: colours, type scale, radii, shadows, glass nav and screenshot frames.
- **Honest media.** The fabricated LeadOps KPI mock is gone (it showed "1,284 leads", "92/100", "+12.8%"). Every project image is now a real capture, presented consistently in a dark "product window" set on a soft blue-grey stage inside a light card. The Restaurant Voice Agent card now shows its own dashboard instead of another project's workflow.
- **CV integrated.** "View CV" (new tab) and "Download CV" are in the navigation, the mobile menu, the hero and the Contact section.
- **New LeadOps AI 2.0 case study** built section by section from `portfolio.md`, with every caveat preserved.
- **Contact section fixed.** All text is dark on light, and links have hover and focus states.

## 2. Homepage changes (`index.html`, `css/home.css`, `main.js`)

| Area | Change |
|---|---|
| Navigation | Floating glass bar per spec B4: real translucency, a `prefers-reduced-transparency` fallback, and an opaque fallback without `backdrop-filter`. Active-section underline via IntersectionObserver. Joined **View CV / Download** control. Below 900 px, a keyboard-accessible menu sheet (Esc closes it, focus moves into it, it closes on link click). This replaces the old behaviour of hiding Experience and Skills on mobile |
| Hero | CV headline ("AI / ML Engineer: LLM systems, computer vision & MLOps") and focus chips. The real LeadOps dashboard screenshot links to the case study. Four CV-sourced highlights: 6 agents; 8–10 s → 3–5 s; 91% on synthetic data; ~12%. The GitHub stats line **hides itself** when `/github-stats` is unavailable instead of showing `--` |
| About | Bio from the CV, three "How I build" principles (each tied to a named project), and Education, Kaggle and Certification cards |
| Experience | Corrected against the CV: iOPTIME from **Oct** 2025; CSERA is **AI & ML Engineer, Jun–Nov 2025**. Added AuditX, the vLLM migration, the SSRN preprint and Gala Groceries. Timeline with tech chips |
| Skills | **Capability map** replacing the full-screen "skill wheel": a six-stage pipeline strip (Data → Models → Retrieval → Agents & LLMs → Orchestration → Serving) linked to seven capability tabs. Selecting a capability lights its stages and shows its tools and an **Evidence** list linking to the role or project where it was used. No proficiency scores. ARIA tabs with arrow-key, Home and End support; a scrollable chip row on mobile; an "All tools, A–Z" disclosure; reduced-motion respected |
| Projects | Featured LeadOps card, four case-study cards (problem → three "what I built" points → stack → links), and a text-first "Machine learning & computer vision" index for the earlier repos |
| Contact | Rebuilt: email (`mailto:`), phone (`tel:`), LinkedIn and GitHub tiles, plus a CV panel with Download and View |
| Motion | AOS (an external library) removed in favour of a 200 ms IntersectionObserver reveal. Removed the infinite orbit, halo-pulse and bouncing-arrow animations and the duplicate floating "Explore projects" pill |
| Performance | No Google Fonts (system stack per spec B2), so six font families and a render-blocking `@import` are gone. `width`/`height` on every image, lazy-loading below the fold, a preloaded hero image and an inline SVG favicon |

## 3. Skills and CV updates

- **Source:** `assets/Alyyan_Ahmed_Resume.pdf`, extracted with `pdftotext`. It is linked by relative path, and nothing was duplicated.
- **Skills now shown** come only from the CV's Core Skills, plus tools verified in project code and docs: React, SQLAlchemy, Alembic, Pydantic, pytest (LeadOps), LiveKit, Make.com, Green API and Google Sheets (project pages).
- **Removed** because the CV doesn't support them: Diffusion Models, Signal Processing, C, "LangCommunity" (a typo), and the stand-alone Keras entry.
- **Removed unverifiable figures:** "93% accuracy" (Chest Cancer) and the AI-generated covers with baked-in "96%" and "03%" badges. Image files are kept on disk.
- **Dropped "AI-Powered Portfolio"** from the project list. It described a FAISS/RAG chat that the current site doesn't expose (there is no chat UI).
- **Flagged, not resolved:** the CV's LeadOps entry mentions a "Streamlit chat assistant with a Vapi voice agent". Neither the repository README nor `portfolio.md` mentions it, so the case study omits it. The CV also says "deterministic rules set the scores", whereas the verified behaviour is that Gemini proposes the component scores and code sets the total and tier. **Consider aligning the CV with the verified wording.**

## 4. Project showcase changes

- **Consistent treatment:** each real screenshot sits in a `#0E1322` plate with a title bar (spec B5), on a light blue-grey stage inside a white card, cropped top-left at a fixed aspect ratio. Dark UI reads as a product window instead of a black hole in a light card.
- **Images:**
  - LeadOps → `leads-management.png`.
  - AI Ops Hub → its real dashboard.
  - Restaurant Voice Agent → `assets/restaurant-ai/dashboard/1.png` (fixes the wrong image).
  - DineFlow → its n8n workflow.
  - Voice Receptionist → its MCP tool layer.
- **Cross-links:** LeadOps is added to the "Other projects" switcher on all four existing case-study pages. That one-line edit per page is the only change to them.

## 5. LeadOps AI 2.0 case study (`leadops-ai.html`, `leadops-ai.css`, `leadops-ai.js`)

All 14 sections follow `portfolio.md` Part C/D in order: Hero + facts at a glance · Problem · Solution (D01 full-bleed + ownership cards) · Dashboard (annotated ①②③) · Lead management · **Qualification engine** · Workflow · Reliability · Operations & analytics · HubSpot · Stack + D07 · Building it (D08 + 4 challenges) · Validation & limitations · Closing.

**The qualification engine section (the centrepiece) includes:**
- D03 at the widest width on the page, with the lead-in line and three column anchors that survive on mobile.
- The responsibility table and verbatim **C01** `calculate_score()`, rendered with ligatures disabled so `>=` shows exactly as written.
- The four quoted prompt rules.
- An **interactive BANT breakdown**: hover, focus or click a dimension to see its evidence rule and the quoted evidence from the 17 Nov run.
- A tier ruler with the 0 / 35 / 100 scenario totals, paired with a CSS crop of the real qualification-history column.
- The "same scores, different red flags" callout, output anatomy and the ICP block.

**Built per the spec:**
- **D06:** an interactive 10-stage strip. Horizontal with one shared detail row on desktop; a vertical list on mobile; arrow-key navigation.
- **D07:** an inline-SVG ERD.
- **D08:** a timeline.
- **D02:** opens in the lightbox, which uses native `<dialog>` and returns focus to its trigger.

**Crops** are CSS-only (`.crop`, pixel-preserving): the HubSpot panel, the qualification-history column and the Add-lead modal. No screenshot pixels were edited.

**Caveats preserved:** all items in Part E4, plus every limitation in the brief:
- Manual and mock-tested HubSpot sync, and "Configured" ≠ synced.
- Retries need a new `request_id` (409).
- Unused API job states.
- Error recovery not fault-tested.
- Static "Local services" labels.
- Scores and confidence are not accuracy measures.
- Not deployed.

A grep against the Part H "Do not say" list finds "deployed" only in the phrase "not publicly deployed".

**Asset path note:** the brief says `asset/leadops-2.0/…`, but the files are at **`assets/Leadops2.0/…`**. The page references the real path (case-sensitive on Vercel), so nothing was moved or duplicated.

**Not built:**
- **C03–C05 code cards:** `portfolio.md` gives only C01 verbatim, and I did not paraphrase code into a code card.
- **`qualification-api-response.png`:** it doesn't exist, so output anatomy is a text table, as spec 6.4 directs.

## 6. Design research and references

See audit §5. The most useful sources:
- Anthropic's `frontend-design` skill: principles only; **not installed or executed**.
- Chrome's `prefers-reduced-transparency` guidance.
- Axess Lab and PatternFly on accessible glass.
- web.dev on CLS and image dimensions.
- MIT CommLab on engineering portfolios: whole system first, then your part.

## 7. Files changed

| File | Status |
|---|---|
| `index.html` | Rewritten (previous working copy backed up to `reports/previous-drafts/index.before-redesign.html`) |
| `main.js` | Rewritten: capability map + GitHub stats |
| `css/design-system.css`, `css/home.css`, `js/site.js` | **New** |
| `leadops-ai.html`, `leadops-ai.css`, `leadops-ai.js` | Rewritten (untracked drafts backed up to `reports/previous-drafts/`) |
| `vercel.json` | `includeFiles` now covers `css/**`, `js/**` and `leadops-ai.*`. **Before this, the LeadOps page would have 404'd on deploy** |
| `ai-operations-hub.html`, `restaurant-ai.html`, `ai-voice-receptionist.html`, `dineflow-whatsapp-ai.html` | One switcher link added to each |
| `reports/PORTFOLIO_DESIGN_AUDIT.md`, `reports/PORTFOLIO_REDESIGN_FINAL_REPORT.md` | **New** |
| `style.css`, `light-refresh.css`, `imgs/*` | **Unchanged and no longer linked from the homepage.** Kept, not deleted |

## 8. Build and test results

The project has no build step and no test suite (`npm test` is a placeholder). I did the following instead:

- Served the site with the project's own `server.js` (Express) and ran headless Chrome over the DevTools protocol against every page.
- **`index.html` and `leadops-ai.html`, at 1440×900 and 390×844:**
  - 0 broken images (6 and 15 respectively).
  - 0 console errors and 0 failed requests (after adding a favicon).
  - No horizontal overflow, no text under 13 px, no broken in-page anchors, no duplicate IDs.
- **The four existing case-study pages:** 0 broken images, 0 console errors, 0 failed requests.
- **Interaction tests, all passing:**
  - Capability tabs (click and ArrowDown), with the pipeline lighting the matching stages.
  - Mobile menu (opens, focus moves in).
  - D06 strip (exactly one detail visible).
  - BANT detail (hover, click and focus).
  - Lightbox (opens, image loads, closes, focus returns).
  - The CV URL returns `200 application/pdf`; the View link has `target=_blank`, and Download has a `download` attribute.
- HTML tag balance checked on both pages; `node --check` passes on all three JS files; `vercel.json` parses.

## 9. Desktop and mobile verification

I inspected full-page and viewport screenshots at 1440 px and 390 px. Problems found and fixed during review:
- Mobile overflow on the case study (718 px): grid items needed `min-width: 0`.
- Timeline locations drifting to the bottom of tall rows.
- The empty area above the featured project's screenshot.
- Clipped labels in the D07 ERD.
- Code ligatures turning `>=` into `≥`.
- Text under 13 px.

The Contact section was confirmed readable in a real viewport: link colour `rgb(22,25,29)` on white.

**Not verified:**
- Safari/iOS rendering of `backdrop-filter`. The code has the `-webkit-` prefix and an opaque fallback, but I only tested Chromium.
- Screen-reader output, beyond ARIA structure.
- The production Vercel deployment.

## 10. Remaining issues and recommendations

1. **Deploy check:** after pushing, confirm on Vercel that `/css/*`, `/js/*`, `leadops-ai.html` and `assets/Leadops2.0/*` (capital L) load.
2. **`assets/Leadops2.0/` is publicly served,** including `portfolio.md`, the `.mmd` sources and `screenshots/originals/`. None of it is sensitive, but you may want to move the working sources out of the served folder.
3. **Untracked asset change:** `assets/AlyyanAhmed_CV.pdf` is deleted in the working tree and replaced by `Alyyan_Ahmed_Resume.pdf`. The site now links the new file.
4. **CV wording:** align the LeadOps entry with the verified behaviour (see §3).
5. **Capture the spec's E5 assets** when convenient, especially `qualification-api-response.png` (Swagger). Section 6.4 has a slot for it.
6. **Older case-study pages** (`ai-operations-hub`, `restaurant-ai`, `ai-voice-receptionist`, `dineflow`) still use their own separate styles and fonts. Moving them onto `css/design-system.css` would finish the visual unification.
7. **`server.js` chat context** still describes old roles. It isn't user-visible (no chat UI), but update it or remove the `/chat` route.
8. **Cleanup:** once you're happy with the result, delete `light-refresh.css`, `reports/previous-drafts/` and (if unused elsewhere) `style.css` and the `imgs/` covers.
