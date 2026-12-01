# Portfolio Design Audit

**Date:** 30 Nov 2026 · **Scope:** homepage (`index.html`), LeadOps AI 2.0 case study, CV integration, shared styling. Written before major edits.

---

## 1. Architecture overview

| Aspect | Finding |
|---|---|
| Framework | None: hand-written static HTML, CSS and vanilla JS. No build step |
| Server | `server.js` (Express 5) serves the folder statically, plus `/github-stats` (GitHub GraphQL, needs `GITHUB_TOKEN`) and `/chat` (Groq; no UI currently calls it) |
| Deployment | Vercel, `@vercel/node` with an **explicit `includeFiles` allow-list** in `vercel.json`. Any new root file (for example `leadops-ai.html`, `light-refresh.css`) is **not deployed** unless added there |
| Pages | `index.html` (home), four project case studies (`ai-operations-hub`, `restaurant-ai`, `ai-voice-receptionist`, `dineflow-whatsapp-ai`), plus an untracked draft `leadops-ai.html` |
| Homepage CSS | `style.css` (the original **dark** neon/cyan theme, 1,430 lines) overridden by `light-refresh.css` (untracked, five stacked "V1–V5" layers, heavy `!important`) |
| Homepage JS | `main.js`: AOS init, GitHub stats counter and a full-screen "skill wheel" overlay |
| External deps | Google Fonts (Space Grotesk, Inter, JetBrains Mono, **plus** DM Sans and Manrope via `@import`), Font Awesome 6.4 (cdnjs), AOS 2.3.1 (unpkg) |
| Tests | None (`npm test` is a placeholder) |

## 2. Existing design assessment

**Strengths to keep**
- A clear move toward a light, warm canvas, a floating glass navigation and system (Apple) typography. This is the approved direction.
- Project case-study pages exist for four systems and are cross-linked with an "Other projects" switcher.
- Honest captions on some pages (for example the DineFlow mock is labelled "illustrative UI").
- Reduced-motion queries exist in places.

**Problems**

| # | Problem | Severity |
|---|---|---|
| 1 | **Contact section text is invisible.** `style.css` sets `.contact-item { color: white }`, and no light-theme layer overrides it. The email and phone number render white on a cream card | High |
| 2 | **Fabricated numbers in the LeadOps card and draft page.** "1,284 total leads", "846 qualified", "218 hot", "92/100", "+12.8%". None of these exist; the real demo has 4 synthetic leads. This violates the case study's ground rules | High |
| 3 | **Wrong image on the Restaurant Voice Agent card.** It uses `ai-operations-workflow.png`, the AI Operations Hub's Make.com workflow | High |
| 4 | **CSS override cascade.** A dark theme repainted light through five generations of `!important` overrides. Background gradients are redefined four times and the nav glass five times. It is fragile and it caused bug 1 | High (maintainability) |
| 5 | **Dark media on light cards.** Measured mean luminance: 20–30/255 for nearly every project screenshot, versus a ~235 cream page. Screenshots sit edge-to-edge in light cards with dark gradient overlays and a "CLICK TO EXPLORE" pill, so the result reads as a black hole in a white card | High (visual) |
| 6 | **AI-generated neon covers** (`imgs/1–6.png`) clash with the light system, and several bake in **unverifiable metrics** ("93% accuracy", "96% accuracy" and a garbled "03%") | Medium |
| 7 | **Outdated experience.** It differs from the CV: iOPTIME starts **Oct 2025** (site says Nov); CSERA is **"AI & Machine Learning Engineer", Jun–Nov 2025** (site says Intern, Jul–Sep). AuditX is unnamed, and certifications and Kaggle results are missing | Medium |
| 8 | **Skills section.** Eight domain buttons open a full-screen radial "wheel" that **auto-closes when the pointer moves outside a radius**. The wheel has no visible close button (it is hidden by CSS), no focus management and no keyboard access to items. It contains a typo ("LangCommunity") and claims not supported by the CV ("Diffusion Models", "Signal Processing", "C") | Medium |
| 9 | **Navigation.** On narrow screens Experience and Skills are hidden with `display:none`, so they are unreachable. There is no mobile menu, no active-section state and **no CV link**. The nav label font goes down to 7 px | Medium |
| 10 | **Hero stats.** "Public repos / commits" show `--` whenever `GITHUB_TOKEN` is missing, which looks broken. The hero copy is generic ("production-grade… real-world impact") and does not reflect the agentic/automation work | Medium |
| 11 | **Motion excess.** An infinitely rotating hero orbit ring, a 17 s atmosphere animation, a pulsing halo around "Projects" and a perpetually bouncing arrow, plus a floating "Explore projects" pill that duplicates the nav | Low–Medium |
| 12 | **Text sizes.** 9 px kickers and link labels, and 6–7 px text in the LeadOps mock, are below the 13 px floor | Medium (a11y) |
| 13 | Six font families are loaded across two mechanisms (`<link>` and CSS `@import`), and the `@import` is render-blocking | Low (perf) |
| 14 | `vercel.json` omits `leadops-ai.*` and `light-refresh.css`, so the new work would 404 on deploy | High (deploy) |
| 15 | The CV file was renamed: `assets/AlyyanAhmed_CV.pdf` is deleted in the working tree, and `assets/Alyyan_Ahmed_Resume.pdf` is new. Nothing links to either | Medium |

## 3. Content updates required (CV-derived)

The CV is `assets/Alyyan_Ahmed_Resume.pdf`, extracted with `pdftotext`. It is a 1-page text PDF.

- **Headline:** "AI / ML Engineer — LLM Systems, Computer Vision & MLOps".
- **Experience:**
  - iOPTIME, AI Engineer, Oct 2025 – May 2026: AuditX 6-agent rebuild; Ollama → vLLM (8–10 s → 3–5 s); EV battery models at 91% on 1,200+ synthetic records from 64 datasets; FastAPI inference services for a Ford-affiliated UK research team.
  - CSERA, AI & ML Engineer, Jun–Nov 2025.
  - Digital Bytes, AI & Web Dev Intern, Jun–Sep 2024: retail client pipelines, FastAPI/Flask.
  - Air University, ML Intern, Jul–Sep 2023: CICIDS anomaly detection.
- **Skills:**
  - LLMs & agents: LangChain, LangGraph, RAG, vLLM, Ollama, QLoRA, multi-agent systems, tool calling, MCP, OpenAI, Gemini, Llama 3, n8n.
  - ML/DL: PyTorch, TensorFlow, scikit-learn, XGBoost, LightGBM, CatBoost, LSTM, ViT, PINNs.
  - Computer vision: OpenCV, YOLOv5/v8, ResNet-50, EfficientNet.
  - MLOps: MLflow, DVC, Docker, GitHub Actions, FastAPI, Flask, AWS, HF Spaces, Gradio, Streamlit.
  - Data and languages: Python, SQL (PostgreSQL, MySQL), MongoDB, Pandas, NumPy, ChromaDB, FAISS, Pinecone, Qdrant, JavaScript, C++.
  - From verified projects: React, SQLAlchemy, Alembic, Make.com, LiveKit.
- **Credentials:**
  - Kaggle: Top 10% Customer Churn (0.917 AUC), Top 12% Irrigation Need (0.9802 bal. acc.), 0.955 ROC-AUC Heart Disease.
  - Generative AI (Coursera 2024), Complete MLOps Bootcamp (Udemy 2025), YOLO Video Object Detection (Udemy 2024).
- **Remove:** "Diffusion Models", "Signal Processing", "C", "Keras" as a separate skill, "LangCommunity". None of these are in the CV.
- **CV/repo discrepancy to flag (not resolved on the site):** the CV's LeadOps entry mentions "a Streamlit chat assistant with a Vapi voice agent". Neither the repository README nor `portfolio.md` mentions it, so the case study omits it. The CV also says "deterministic rules set the scores". The verified behaviour is that **Gemini proposes the four component scores and code computes the total and tier**. The site uses the verified wording.

## 4. LeadOps integration plan

**Sources read:**
- `assets/Leadops2.0/portfolio.md` (full spec, Parts A–I).
- `diagrams/README.md`.
- All 5 SVG diagrams (well-formed, no scripts, system fonts).
- 9 screenshots plus `originals/`.
- The public GitHub repo `AlyyanAhmed21/leadops-ai-2.0` README. Its claims match `portfolio.md`: local only, 63/63 and 10/10 tests, mocked HubSpot, Docker not working.

**Asset path deviation:** the brief and spec say `asset/leadops-2.0/…`, but the files are actually at **`assets/Leadops2.0/…`** (on case-sensitive Vercel, the capital L matters). The page references the real path. Files are not moved or duplicated.

**Missing asset:** `qualification-api-response.png` (listed in the brief) does not exist. Following spec 6.4, the output anatomy is shown as a text table and no JSON screenshot is mocked.

**Plan:**
- Replace the draft `leadops-ai.html`, which has fabricated KPIs, five empty video placeholders and a hand-drawn architecture that contradicts D01. Back up the draft to `reports/previous-drafts/` first.
- Build the 14-section narrative from Part C/D:
  - D03 as the widest visual, paired with a CSS crop of the qualification-history column.
  - D01 full-bleed.
  - D06 interactive stage strip (HTML), with D02 in a lightbox.
  - D04 after reliability row 3.
  - D05 next to a CSS crop of the HubSpot panel.
  - D07 ERD and D08 timeline built as HTML/CSS from the spec.
  - Interactive BANT breakdown, a screenshot/diagram lightbox and a section-aware glass nav.
- Preserve every caveat in Part E4 and Part H. The "Do not say" list is a checklist for the final copy.

## 5. Research references (most useful)

| Source | What I took from it |
|---|---|
| Anthropic `frontend-design` skill (anthropics/claude-code `plugins/frontend-design`, mirrored on skills.sh / mcpservers.org) | Guidance against "generic AI aesthetics": clichéd purple gradients, default font stacks, template layouts. It argues for one committed aesthetic direction. I applied the principles only and **did not install or execute it**. It is relevant because the old site's neon/purple remnants are exactly what it warns against |
| Chrome Developers: *CSS prefers-reduced-transparency* | Drop `backdrop-filter` for a near-opaque surface when the OS asks for reduced transparency. Applied to the nav, menus and lightbox |
| Axess Lab: *Glassmorphism meets accessibility*; PatternFly *Glass mode handbook* | Keep the blur moderate (≤ 20 px), maintain 4.5:1 text contrast on glass, test over both busy and plain backgrounds, never nest glass inside glass, and keep glass to the nav only |
| web.dev: *Optimize CLS*, *Learn Images: performance issues* | Put `width`/`height` on every image, use `aspect-ratio` for crops, and don't lazy-load above-the-fold media. Applied to every image |
| MIT CommLab: *Engineering portfolios* | Show the whole system before your part, and make your contribution explicit. This drives the case-study order (architecture before details) and the "Role" line |
| UX Planet / LogRocket case-study structure guides | Reviewers scan first: use clear hierarchy, captions on every complex visual, and context → approach → evidence |

## 6. Recommended improvements (implemented next)

1. **A single design system.** Replace `style.css` and `light-refresh.css` on the homepage with `css/design-system.css` (tokens, nav, buttons, media frames, footer) and `css/home.css`. The case study uses the same design system plus `leadops-ai.css`. The old files are kept on disk, unlinked, so nothing is lost.
2. **Navigation.** A glass bar per spec B4 with an active-section indicator, a keyboard-accessible mobile menu, and a **CV control** (View opens the PDF in a new tab; Download uses the `download` attribute).
3. **Hero.** CV-accurate positioning, the real LeadOps screenshot in a product frame instead of fake KPIs, and a strip of verified highlights. The GitHub stats line hides itself when the endpoint is unavailable instead of showing `--`.
4. **Skills → "capability map".** A pipeline strip (Data → Models → Retrieval → Agents → Orchestration → Serving) linked to seven capability domains. Selecting a domain lights up its pipeline stages and shows its tools and **evidence (which role or project used it)**. No proficiency scores. It is built as an accessible tablist, collapses to a scrollable chip row on mobile, and respects reduced motion.
5. **Projects.** One consistent "product plate" treatment (dark window with a title bar inside the light card) for all real screenshots, the correct image for each project, and problem → contribution → stack copy. Earlier ML/CV repos move to a compact text-first index without the neon covers or unverified accuracy badges.
6. **Contact.** Rebuilt with explicit dark-on-light colours, clickable `mailto:`/`tel:` links, LinkedIn, GitHub and View/Download CV, plus visible focus states.
7. **Motion.** Drop AOS (an external dependency) in favour of a ~20-line IntersectionObserver reveal (180 ms, disabled under reduced motion). Remove the infinite animations.
8. **Deploy.** Add the new files to `vercel.json` `includeFiles`.
