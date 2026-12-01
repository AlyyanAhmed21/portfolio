# LeadOps AI 2.0: Portfolio Case Study and Page Blueprint

This document is the source material for the LeadOps AI 2.0 project page on my portfolio. It contains:

- the page copy, section by section,
- the layout for each section and the design-system rules to follow,
- specifications for the diagrams to draw,
- the asset reference: the selected screenshots and diagrams, their final paths under `asset/leadops-2.0/`, where each one goes, and the screenshots still to capture (Part E),
- and a ledger of which claims are verified.

Everything here was checked against the source code and the recorded test evidence on 2026-11-30. The audit is in [`reports/FINAL_PROJECT_AUDIT.md`](reports/FINAL_PROJECT_AUDIT.md).

> **Ground rules for the page**
> - Present it as a **portfolio project, validated locally**. No customers, no production deployment, no revenue or conversion claims, and no accuracy percentages.
> - The 100/100 "Strong BANTTest" run is **one synthetic demonstration**, not a benchmark.
> - HubSpot sync is **implemented and tested with mocked responses**. No live CRM write has been made.
> - Only screenshots of the real application, real n8n workflow and real terminal output count as screenshots. Diagrams must look like diagrams and must never be passed off as application UI.

---

## Part A. Facts at a glance

| | |
|---|---|
| **What it is** | A full-stack, AI-assisted lead management and qualification system |
| **Classification** | Personal portfolio project, AI engineering and full-stack development |
| **Status** | Core functionality complete for its demonstration scope. Validated locally, not publicly deployed |
| **Timeline** | 13 Oct 2026 → Nov 2026: 7 commits across Phases 0–4, then final integration and validation |
| **Stack** | React 19 + Vite 8 · Python 3.12 + FastAPI · PostgreSQL + SQLAlchemy 2 + Alembic · n8n · Google Gemini · HubSpot CRM API |
| **Size** | 20 REST operations on 14 paths · 6 database tables · 7 migrations · 21-node workflow plus a 3-node error workflow · 5 dashboard views · 63 automated backend tests |
| **Verified** | 63/63 backend tests and 10/10 mocked HubSpot tests passed, and the production build passed (all re-run on 2026-11-30). Separately, a live dashboard → n8n → Gemini → database run was completed on 2026-11-17 |

---

## Part B. Design system for the project page

The page must use the same visual system as the main portfolio: a **BMW-inspired light system with Mirage-style floating glass navigation**.

### B1. Colour tokens

| Token | Value | Use |
|---|---|---|
| `--bg` | `#F6F3EE` (warm cream) | Page background |
| `--bg-alt` | `#FBFAF7` (off-white) | Alternating section bands |
| `--surface` | `#FFFFFF` | Cards |
| `--gradient-soft` | `linear-gradient(180deg, #EEF2F6 0%, #E3E9F0 100%)` | Hero band, diagram plates (use sparingly) |
| `--text` | `#16191D` | Headings and body |
| `--text-2` | `#454C55` | Secondary text (still ≥ 7:1 contrast on cream) |
| `--text-3` | `#5F6670` | Captions and labels (≥ 4.5:1); never lighter than this |
| `--border` | `rgba(22, 25, 29, 0.12)` | Card and table borders |
| `--border-strong` | `rgba(22, 25, 29, 0.20)` | Dividers, diagram strokes |
| `--accent` | `#1F5FA8` (restrained blue) | Links, active nav item, key diagram arrows. Limit to roughly one accent per viewport |
| `--accent-soft` | `rgba(31, 95, 168, 0.08)` | Accent chip backgrounds |
| `--plate` | `#0E1322` | Dark "window" behind dashboard screenshots (see B5) |
| Semantic (diagrams only) | hot `#C8553D`, warm `#C98A2B`, cold `#3F7CB8` | Tier colours, desaturated versions of the app's `#ff927e`, `#ffc477` and `#83bdf2` so they read well on a light background |

Avoid neon colours, large saturated gradients and blue-on-blue sections.

### B2. Typography

- **Stack:** `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", "Segoe UI", system-ui, sans-serif`.
- **Weights:** body 500, labels 600, headings 650–700. Avoid weights below 500 anywhere.
- **Scale:**

  | Element | Size / line-height | Weight | Letter-spacing |
  |---|---|---|---|
  | Display | 56 / 60 | 700 | −0.02em |
  | H2 | 36 / 42 | 680 | — |
  | H3 | 22 / 28 | 650 | — |
  | Body | 17 / 28 | 500 | — |
  | Small | 15 / 22 | 500 | — |
  | Eyebrow labels | 13 / 16 | 650 | +0.06em, uppercase |

  Never set text smaller than 13 px. Captions under screenshots are 15 px.
- **Paragraphs:** at most about 70 characters per line and at most 3–4 sentences each. Use bullet lists and tables for dense facts.

### B3. Shape, depth, spacing

- **Radius:** cards 14 px, screenshot frames 16 px, chips 8 px, navigation 18 px. Avoid pill-shaped cards.
- **Shadows:**
  - Cards: `0 1px 2px rgba(16,20,26,.06), 0 8px 24px rgba(16,20,26,.06)`.
  - Raised screenshot frames: `0 2px 4px rgba(16,20,26,.08), 0 24px 60px rgba(16,20,26,.14)`.
- **Spacing scale:** 4 / 8 / 12 / 16 / 24 / 32 / 48 / 72 / 112. Sections are separated by 112 px on desktop and 72 px on mobile.
- **Width:** text column max 720 px; media max 1200 px; full-bleed bands for the hero and the architecture diagram.

### B4. Floating glass navigation

The navigation is a floating bar, 64 px tall and inset 16 px from the top, with a max width of about 960 px, centred. It must look genuinely translucent, with page content visibly blurred behind it.

```css
.glass-nav {
  position: fixed; top: 16px; left: 50%; transform: translateX(-50%);
  width: min(960px, calc(100% - 32px)); height: 64px; border-radius: 18px;
  background: linear-gradient(180deg, rgba(255,255,255,.62) 0%, rgba(255,255,255,.38) 100%);
  backdrop-filter: blur(20px) saturate(170%);
  -webkit-backdrop-filter: blur(20px) saturate(170%);
  border: 1px solid rgba(255,255,255,.55);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.85),      /* top reflective edge */
    inset 0 -1px 0 rgba(22,25,29,.06),        /* bottom definition   */
    0 10px 30px rgba(16,20,26,.10);
}
.glass-nav::before {                          /* delicate specular sheen */
  content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  background: linear-gradient(115deg, rgba(255,255,255,.45) 0%, rgba(255,255,255,0) 38%);
}
@supports not (backdrop-filter: blur(1px)) { .glass-nav { background: rgba(251,250,247,.94); } }
```

- **Contents:** "← Projects" on the left, then section anchors (Problem · Solution · Qualification · Workflow · Reliability · Stack · Status). The active anchor gets `--accent` text and a 2 px underline.
- **Where it should be tested:** the hero (`dashboard-overview.png`) and architecture (D01) sections both sit under the bar while scrolling. Check the glass effect there, because those sections have enough detail behind the bar to show the blur.

### B5. How screenshots are presented

The application UI is **dark navy** (`#090d18`), while the page is light. Present the screenshots as product windows:

- Put each screenshot inside a `--plate` frame with a 16 px radius, a 1 px `rgba(255,255,255,.06)` inner border, an optional 28 px faux title bar with three muted dots, and the raised shadow from B3.
- Don't put dark screenshots directly on cream without a frame.
- **Resolution:** the existing screenshots are 1× captures about 1900 px wide (see E3). That is adequate for slots up to about 1200 px wide, but don't upscale them. Capture new screenshots at **2× device pixel ratio**, because the app's 11–12 px UI text blurs at 1×.
- Every screenshot gets a caption: a bold label, then one sentence on what it shows, e.g. **"Operations:** persisted qualification jobs with status and attempt count."
- Use a small `SCREENSHOT` / `DIAGRAM` / `CODE` eyebrow above each media item so readers can always tell real UI from illustrations.

### B6. Diagram style

- Light diagrams on `--surface` or `--gradient-soft`, with 1.5 px `--border-strong` strokes, 12 px box radius and 15 px / 600 labels.
- Use `--accent` only for the primary data path. Use the tier colours only where a tier is the subject.
- Each component box carries a small text label with its technology (e.g. "FastAPI"). Don't use third-party logos unless you are sure their brand guidelines allow it; a monochrome icon plus a text label is safer.
- Arrows must show the real communication paths (Part D). Don't draw an arrow that doesn't exist, such as Frontend → Gemini or n8n → PostgreSQL.

### B7. Motion and interaction

- Keep motion minimal: a 150–200 ms fade/translate-in for sections (respect `prefers-reduced-motion`) and hover lift on cards (`translateY(-2px)`).
- **Interactive elements that earn their place:**
  - The workflow stage strip (Section 7): clicking a stage highlights it and shows its detail.
  - The BANT breakdown (Section 6): hovering a dimension shows its evidence rule.
  - A screenshot lightbox (click to enlarge at 2×).
- Avoid parallax, auto-playing carousels, animated gradients and typing effects.

---

## Part C. Page narrative and layout map

The page should read as an engineering case study: **problem → system → the hard part (qualification) → how it runs (workflow) → why it is reliable → what you can see (ops) → integration → stack → how it was built → evidence → conclusion**.

Media names below are the **final webpage paths**, relative to the portfolio site root. `SS:` = screenshot (`asset/leadops-2.0/screenshots/`), `DG:` = diagram (`asset/leadops-2.0/diagrams/`). Items marked *(to capture)* or *(to create)* don't exist yet; see Part E5.

| # | Section | Layout | Primary media |
|---|---|---|---|
| 1 | Hero | Split: copy left (5/12), framed screenshot right (7/12), bleeding off the edge | SS: `dashboard-overview.png` |
| 2 | The problem | Two-column: problem statements beside "what a good system needs" | Text only, plus 4 icon rows |
| 3 | The solution | Intro paragraph, then **full-bleed architecture diagram** | DG: `D01-system-architecture.svg` |
| 4 | Application dashboard | Full-width framed screenshot, then a 3-card annotation row | SS: `dashboard-overview.png` |
| 5 | Lead management | Leads table full width, then lead profile (7/12) beside the Add lead form (5/12) | SS: `leads-management.png`, `lead-qualification-details.png`, `add-lead-form.png` |
| 6 | AI qualification engine | **Centrepiece**: D03 large → real result (cropped profile) → prompt rules → output anatomy table → ICP card | **DG: `D03-bant-scoring-model.svg`**, SS: `lead-qualification-details.png` (crop), `icp-settings.png`, C01, C02 |
| 7 | Workflow orchestration | Horizontal 10-stage strip (interactive), full-width n8n canvas, sequence diagram in a lightbox | D06 *(to create, HTML)*, SS: `n8n-qualification-workflow.png`, DG: `D02-qualification-workflow.svg` |
| 8 | Reliability and engineering decisions | Split rows "Problem → Mechanism → Where"; job/idempotency diagram after row 3 | DG: `D04-job-processing-reliability.svg`, SS: `operations-qualification-jobs.png`, C03, C04 |
| 9 | Operations and analytics | Two-up screenshot grid, then the "descriptive, not accuracy" note | SS: `operations-qualification-jobs.png`, `analytics-qualification-outcomes.png` |
| 10 | HubSpot integration | Diagram + status screenshot + code card + honest status callout | DG: `D05-hubspot-sync.svg`, SS: `operations-hubspot-status.png`, C05 |
| 11 | Architecture and stack | Stack table (layer → tech → role) + data-model ERD | DG: `D01-system-architecture.svg` (compact), D07 *(to create)* |
| 12 | Building it | Horizontal timeline of phases + 4 challenge cards | D08 *(to create)* |
| 13 | Validation and status | Evidence table + limitations list (two columns) | Text; optional pytest screenshot *(to capture)* |
| 14 | Closing | Short conclusion, links (GitHub repository, other projects) | — |

---

## Part D. Section-by-section content

Copy in quotation blocks is **proposed page text**. Notes in *italics* are layout guidance.

### 1. Hero

*Layout: on cream, with the soft blue-grey gradient band behind the lower half. Copy left, framed `dashboard-overview.png` right at a slight 2° perspective tilt (optional; flat is fine). Floating glass nav overlays the top.*

- **Eyebrow:** `AI ENGINEERING · FULL-STACK · PORTFOLIO PROJECT`
- **Title:** **LeadOps AI 2.0**
- **One-liner:**
  > A full-stack lead management system where Gemini extracts the evidence and the backend makes the decision: BANT qualification orchestrated by n8n, persisted in PostgreSQL, and surfaced in a React operations dashboard.
- **Problem statement (one line, bold):**
  > Lead qualification is usually a judgement call made in someone's head, recorded nowhere, and impossible to audit later.
- **Tech chips:** React · Vite · FastAPI · PostgreSQL · SQLAlchemy · Alembic · n8n · Google Gemini · HubSpot API
- **Meta row (small, `--text-2`):** Role: sole designer and engineer · Status: validated locally (Nov 2026) · Type: portfolio project
- **CTA buttons:** "View on GitHub" (primary, accent outline) and "Jump to the qualification engine" (text link).
- **Media:** `asset/leadops-2.0/screenshots/dashboard-overview.png` in a dark plate frame. Alt text: "LeadOps AI dashboard with lead totals, a tier distribution donut and a pipeline-by-status bar."

### 2. The problem

*Layout: two columns with equal weight. Left column "What goes wrong", right column "What a better system needs". Each item is an icon plus a bold 3–5 word heading and one sentence. No statistics.*

**What goes wrong when leads are evaluated manually**

- **Inconsistent judgement.** Two people reading the same notes reach different conclusions, and the criteria are rarely written down.
- **Decisions without evidence.** A lead is marked "hot", but nobody can say later which facts justified it.
- **Fragmented tools.** Notes live in one place, scoring in a spreadsheet, the CRM somewhere else, and automations run out of sight.
- **Silent automation failures.** A workflow fails halfway, and there is no record of what ran, what was saved, or whether a retry will duplicate it.

**What a better system needs**

- A consistent, explicit framework (BANT) applied the same way every time.
- AI that **reads and summarises evidence** but does not make the final call on its own.
- One place where leads, qualification history and activity live together.
- Persisted, inspectable job state so every automated run has a traceable outcome.

*Do not add industry statistics or revenue figures.*

### 3. The solution

> LeadOps AI brings the pieces into one application. Leads live in the app's own PostgreSQL database. The React dashboard manages them and starts qualification. An n8n workflow coordinates each run: it creates a tracked job, gathers the lead and Ideal Customer Profile from the API, asks Gemini for an evidence-based BANT assessment, validates the answer and hands it back to the API. The API calculates the final score and tier, stores everything in one transaction, and the dashboard shows the result, the job and the activity history.

*Media: **D01, the system architecture** (`asset/leadops-2.0/diagrams/D01-system-architecture.svg`), full-bleed on `--gradient-soft`. The legend is built into the diagram.*

Three small cards under the diagram:

| Card | Text |
|---|---|
| **The app owns the data** | PostgreSQL through FastAPI is the source of truth. n8n never touches the database directly. |
| **The workflow owns the coordination** | n8n sequences the steps, retries transient failures and reports job status back to the API. |
| **Code owns the decision** | Gemini proposes four component scores; the backend computes the total and tier. |

### 4. Application dashboard

> The dashboard is the operational home screen. Everything on it is computed from the database by `/api/v1/leads/analytics/summary`, not from the 100 rows the table happens to load:
>
> - total leads,
> - processed, hot and cold counts,
> - the tier distribution,
> - the pipeline by status,
> - the average score,
> - a 30-day lead-creation trend.

*Layout: `asset/leadops-2.0/screenshots/dashboard-overview.png` full-width in a frame. Under it, three annotation cards that point to regions of the screenshot (numbered markers ①②③ placed on the image):*

1. **Stat cards:** total, processed, hot (score ≥ 75) and cold (score < 50).
2. **Lead distribution and pipeline:** an SVG donut by tier and bars across the nine pipeline statuses.
3. **Pipeline overview:** lead counts across the pipeline statuses (all four demo leads are *Qualified*).

*The screenshot cuts off at the "Lead quality" header, so the average-score panel and the 30-day creation trend are not visible. Don't annotate them. Capture a second dashboard screenshot if you want to show them (Part E5).*


### 5. Lead management

> Leads are created with normalised, duplicate-checked email addresses, and every change is written to an activity timeline. The Leads view supports search, tier and status filters, and sorting by score or date. Each row has a one-click **Qualify** action.
>
> Opening a lead shows:
>
> - its contact details,
> - its current score, tier, pipeline status and HubSpot sync state,
> - the full history of qualification results with the four BANT scores and red flags,
> - a chronological activity timeline (created, status changed, qualified).

*Layout: `asset/leadops-2.0/screenshots/leads-management.png` full-width in a frame. It shows the search box, tier and status filters, sort control, four synthetic leads with AI score bars and tier pills (100 hot, 35 / 0 / 45 cold), the per-row **Qualify** and HubSpot-sync actions, and the "Showing 4 of 4" footer. Below it, a two-column row: `asset/leadops-2.0/screenshots/lead-qualification-details.png` (7/12) with the caption "Lead profile: score, tier, status, HubSpot state, contact details, discovery notes and the persisted qualification history.", and `asset/leadops-2.0/screenshots/add-lead-form.png` (5/12) with the caption "Qualification notes: the discovery evidence the AI is asked to read."*

Caption bullets:

- Email uniqueness is enforced twice: by the API and by a unique index on `lower(trim(email))`.
- Status changes and qualifications write typed `lead_activities` rows with JSON metadata.

### 6. AI qualification engine (centrepiece)

*This is the longest section. Use a light `--bg-alt` band to set it apart. Four sub-blocks.*

#### 6.1 Code makes the decision, AI provides the evidence

> The most important design decision in LeadOps is what the model is **not** allowed to do. Gemini doesn't decide whether a lead is hot. It reads the lead record and discovery notes and scores four dimensions, Budget, Authority, Need and Timeline, from 0 to 25 each, citing the evidence it found. The backend adds those scores up and assigns the tier using fixed thresholds. The database rejects any row where the numbers don't add up.

*Media (**the page's primary visual**): **D03, the BANT scoring model** (`asset/leadops-2.0/diagrams/D03-bant-scoring-model.svg`), at the widest width on the page. Three columns: generated by Gemini → validated in three layers → calculated by the application. Below them sit the score-composition bar and the tier ruler. Presentation notes are in Part E2.*

| Responsibility | Gemini (via n8n) | Deterministic code |
|---|---|---|
| Read lead record, notes, ICP | ✔ | |
| Score B / A / N / T (0–25 each) | ✔ proposes | ✔ validates range (n8n + Pydantic + DB) |
| Evidence per dimension, summary, red flags, ≤ 3 talking points, confidence | ✔ | ✔ type-checks |
| Total score | ✘ told not to return it | ✔ `sum()` in `scoring.py` |
| Tier (hot / warm / cold) | ✘ | ✔ ≥ 75 / ≥ 50 / < 50 |
| Integrity | | ✔ `CHECK total = B+A+N+T`, tier and confidence checks |
| Update lead, log activity | | ✔ one transaction |

#### 6.2 The prompt's rules

Show these as a short list of quoted rules from the real prompt (`bant-v1`):

> - "Evaluate only evidence present in the supplied lead record. Do not invent facts."
> - "Missing evidence should lower the score and be noted in red_flags."
> - "Do not infer budget, decision-making authority, business pain, or purchase timeline from job title/company alone."
> - "Do not return total_score or tier; the API calculates them."

*Optional: C02, the prompt excerpt, in a code card.*

#### 6.3 The score, visualised

*Media: the lower half of **D03** (score composition and tier ruler). Optionally, build an interactive version on the page with a marker at a real result's total.*

Use the actual demonstration values:

- **Strong BANTTest:** B 25 · A 25 · N 25 · T 25 → **100 · hot**.
- **Optional contrast** from the recorded scenario run: weak lead → **0 · cold**, intermediate lead → **35 · cold**.

Label them clearly: *"Synthetic test leads. Illustrates scoring behaviour; not an accuracy measure."*

Pair D03 with a crop of `asset/leadops-2.0/screenshots/lead-qualification-details.png` showing the **Qualification history** column. It shows two persisted runs for the same synthetic lead, both 100/100 hot, each with its summary, BANT 25/25 grid and red flags. Caption: *"The scoring model in the real UI: Gemini's summary and red flags, with the backend-computed total and tier."*

The two runs are a useful, honest detail. They reached the same scores but raised **different red flags**: the 3 Nov run flagged that the job-title field ("Synthetic QA Contact") conflicts with the notes describing a CTO, while the 17 Nov run did not. This shows why the evidence and red flags are stored per run, and why no accuracy claim is made.

#### 6.4 Output anatomy

> Each qualification is stored as a structured, versioned record rather than free text.

*Media: an annotated field list (below). A Swagger response screenshot would strengthen this but **has not been captured** (Part E5). Until it is, present the table as text and don't mock up a JSON screenshot.*

| Field | Meaning |
|---|---|
| `budget_score` … `timeline_score` | Model-proposed, range-validated (0–25) |
| `total_score`, `tier` | Computed by the backend |
| `reasoning` | The model's evidence-based summary |
| `evidence.budget` … `evidence.timeline` | Per-dimension evidence, or "unknown" |
| `evidence.red_flags`, `evidence.talking_points` | Concerns and up to three follow-up questions |
| `confidence` | 0–1, as reported by the model |
| `model`, `prompt_version` | `gemini-3.6-flash`, `bant-v1`, so results stay traceable when the prompt changes |

> Note for the page: the dashboard's lead profile shows the scores, summary and red flags. Evidence, talking points and confidence are stored and served by the API, which is why the API response is shown here.

#### 6.5 Ideal Customer Profile as context

> Qualification can be tuned to a business through a persisted ICP: target industries, roles, company size, priority needs, and budget and timeline guidance. The workflow fetches it before every run and passes it to Gemini **as context only**. The prompt still forbids assuming facts the lead didn't provide, and saving a new profile never rescores historical results.

*Media: `asset/leadops-2.0/screenshots/icp-settings.png` as a card. It shows the persisted profile "LeadOps Local Test ICP" and its JSON criteria: company size, priority needs, budget guidance, target roles and industries.*

### 7. Workflow orchestration

> One click on **Qualify** sends `{ lead_id, request_id }` to an n8n webhook. The workflow is the coordinator: it never writes to the database itself. Every read and write goes through the FastAPI API, and each step's outcome is recorded on a persisted qualification job.

*Media 1: **D06, the stage strip** (to be built as HTML on the page), horizontal and interactive. The full static sequence is **D02** (`asset/leadops-2.0/diagrams/D02-qualification-workflow.svg`); offer it in a lightbox. Each stage is a card. Clicking a stage expands its detail below the strip.*

| # | Stage | n8n node(s) | What happens |
|---|---|---|---|
| 1 | Request received | Qualification Webhook | `POST /webhook/leadops-qualify` |
| 2 | Validate | Validate Trigger | UUID check; `request_id` ≤ 200 chars; derive the idempotency key |
| 3 | Create or reuse job | Create or Get Qualification Job → Inspect Job Response | Job unique per `(lead_id, request_id)` |
| 4 | Decide whether to run | IF Job Succeeded / Pending / Running | Done → return the existing result · running → 202 · not runnable → 409 · queued → continue |
| 5 | Mark running | Mark Job Running | `attempt_count + 1`, `started_at` |
| 6 | Gather context | Fetch Lead → Fetch ICP Profile → Prepare Gemini Request | Requires id, name and email |
| 7 | Gemini | Gemini – Message a Model | Evidence-only BANT prompt |
| 8 | Validate output | Validate Gemini Output | Find the JSON (even inside fences or surrounding text), check ranges and types |
| 9 | Persist | Persist Qualification | `POST …/qualification-results` with `Idempotency-Key` |
| 10 | Complete | Code → Mark Job Succeeded → Respond | Link `result_id`; return `{ success, lead_id, result_id, job_id, status }` |

> If any step fails after retries (every HTTP node retries up to three times), a separate **error workflow** rebuilds the lead and job from the failed execution and marks the job `retryable` with the error message, the failed node and the execution ID.

*Media 2: `asset/leadops-2.0/screenshots/n8n-qualification-workflow.png`, the real n8n canvas with all 21 nodes, full-width. Node labels are small, so enable the lightbox (click to enlarge). Caption: "The n8n qualification workflow: validate, create or reuse the job, branch on job status, then Mark Job Running → Fetch Lead → Fetch ICP → Gemini → Validate → Persist → Mark Job Succeeded."*
*Optional zoom cards (to capture, Part E5): the job-state branching, and the Gemini node with output validation.*

### 8. Reliability and engineering decisions

*Layout: seven rows. Each row has three columns: **Problem** (bold, 1 sentence) → **Mechanism** (2 sentences) → **Where** (monospace path, `--text-3`). Put **D04** (`asset/leadops-2.0/diagrams/D04-job-processing-reliability.svg`: job state machine, duplicate-request handling and duplicate-result prevention) after row 3.*

| Problem | Mechanism | Where |
|---|---|---|
| **The same request runs twice** (double click, webhook retry) | Jobs are unique on `(lead_id, request_id)`. A repeat request returns the existing job, and the workflow branches on its state instead of running again. | `qualification_job.py`, `create_qualification_job`, IF nodes |
| **An automated run's outcome is unknown** | Each run is a persisted job with a validated state machine (`queued → running → succeeded / retryable / failed`), attempt count, timestamps, linked result and last error. Invalid transitions return 409. | `update_qualification_job` |
| **A retry writes a duplicate result** | The result endpoint takes an `Idempotency-Key` and stores a SHA-256 hash of the canonical request. An identical replay returns the original (200); a different payload with the same key returns 409; a concurrent insert race is recovered. | `create_qualification_result` |
| **The model returns malformed or out-of-range output** | Three layers of validation: the n8n Code node, the Pydantic schema and the database `CHECK` constraints. Nothing is written unless every check passes. | `Validate Gemini Output`, `schemas/qualification.py`, `qualification_result.py` |
| **Partial writes** | The result, the lead score, tier and status, and the activity log are committed in one transaction. | `create_qualification_result` |
| **Duplicate CRM contacts** | HubSpot sync reuses the stored contact ID, otherwise searches for an exact email match before creating. A one-to-one mapping per lead is enforced, and the first-sync race is handled. | `services/hubspot.py`, `integrations.py` |
| **Leaking data through errors** | HubSpot errors keep only the HTTP status; response bodies, which may contain contact data, are never stored. ICP write failures roll back and return a generic 503. | `hubspot.py`, `update_icp_profile` |

**Test coverage callout (card):**

> 63 automated backend tests run against an isolated SQLite database:
>
> - leads (16),
> - Phase 2 job and scoring contract (14),
> - HubSpot with mocked HTTP (10), including a concurrent first-sync test,
> - activities (6),
> - qualification and idempotency (6),
> - models (4),
> - ICP and analytics (4),
> - Phase 1 contract (2),
> - health (1).

*Optional code cards: C03 (the job transition table) and C04 (the idempotency check).*

### 9. Operations and analytics

> The Operations view shows the latest persisted qualification jobs, with lead, request ID, status, attempt count and an error flag. It also shows HubSpot sync counters (configured, synced, failed, pending), all read from the database. Analytics covers lead sources with conversion rates and aggregate qualification outcomes: result count, average score, average confidence, tier and prompt-version counts, and job outcomes.

*Layout: a two-up grid with `asset/leadops-2.0/screenshots/operations-qualification-jobs.png` (ten persisted jobs, all *Succeeded*, 1 attempt each, with their request IDs) and `asset/leadops-2.0/screenshots/analytics-qualification-outcomes.png` (2 lead sources, 12 results, average score 49.67, average confidence 0.946, 0 failed jobs, prompt versions), equal width. Under it, a slim callout using the exact wording the app itself displays:*

> "Operational summary only; no labeled evaluation dataset or accuracy estimate is available."

### 10. HubSpot integration

> LeadOps can push a lead to HubSpot as a contact. The backend alone holds the private-app token. The sync is designed to avoid duplicate contacts and to leave a record of every outcome:
>
> 1. If the lead is already mapped, update that contact.
> 2. Otherwise, search HubSpot for an exact email match. If one exists, update it.
> 3. Only if neither applies, create a new contact.
>
> The mapping and status (`synced`, `failed` or `pending`, plus the last error and timestamp) are stored per lead and shown in the lead profile and the Operations view.

*Media: **D05, the HubSpot sync flow** (`asset/leadops-2.0/diagrams/D05-hubspot-sync.svg`), plus `asset/leadops-2.0/screenshots/operations-hubspot-status.png` cropped to the "HubSpot synchronization" panel (Configured · Synced 0 · Failed 0 · Pending 0), plus C05 (the `upsert_contact` code card). Caption the screenshot: "A token is configured, but no sync has been run: 0 synced."*

**Honest status callout (bordered card, `--text-2`):**

> **Tested with mocks, not live.** Ten automated tests cover field mapping, exact-email matching, mapped-contact updates, missing credentials, malformed responses, safe error recording, repeated syncs and concurrent first syncs, all against mocked HTTP responses. No sync has been run against a real HubSpot account. Webhook ingestion and reconciliation jobs are not implemented.

### 11. Architecture and technology stack

| Layer | Technology | Role in LeadOps |
|---|---|---|
| Frontend | React 19 + Vite 8 | Single-page dashboard. Dev proxy routes `/api` to FastAPI and `/n8n` to n8n |
| API | FastAPI, Pydantic v2 | 20 REST operations (14 paths), validation, scoring, transactions |
| Persistence | PostgreSQL, SQLAlchemy 2 | 6 tables with CHECK constraints, unique indexes, JSONB |
| Migrations | Alembic | 7 revisions, including a merge revision; single head |
| Orchestration | n8n | 21-node qualification workflow + 3-node error workflow |
| AI | Google Gemini (`gemini-3.6-flash`) | Evidence extraction and component scoring only |
| CRM | HubSpot CRM v3 API via httpx | Outbound contact upsert |
| Testing | pytest, FastAPI TestClient | 63 tests on isolated SQLite |

*Media: D01 (compact variant) and **D07, the data model**, a small ERD (not yet created).*

**Data-flow rules to state explicitly on the page:**

- The browser talks to **FastAPI** and the **n8n webhook** only.
- **n8n** talks to **FastAPI** and **Gemini**. It has no database access.
- **FastAPI** is the only component that talks to **PostgreSQL** and **HubSpot**.

### 12. Building it: how the project evolved

*Layout: horizontal timeline (D08, not yet created), then a 2×2 grid of challenge cards. Each card has a title, "What happened" and "How it was resolved".*

| Phase | Dates (commits) | Focus |
|---|---|---|
| 0 | 13 Oct | Backend foundation: models, migrations, lead/activity/qualification APIs, first tests |
| 1 | 14–15 Oct | n8n → Gemini → FastAPI contract; first React dashboard |
| 2 | 23 Oct | Backend-owned scoring, persisted jobs, hardened workflow, error workflow (47 tests) |
| 3 | 29 Oct | HubSpot integration, lead profile, Operations view, Docker scaffold |
| 4 | 31 Oct | ICP settings, source analytics, qualification report (62 tests) |
| Final | Nov | Job-state branching in the workflow, race-safe HubSpot sync (63 tests), live end-to-end run |

**Challenge cards** (all documented in the repository):

1. **Making n8n and the API understand each other.** The HTTP node sometimes returned a raw response stream, and Gemini's JSON arrived wrapped in different ways. → The workflow decodes the stream bytes and searches recursively for the BANT object before validating it.
2. **"The dashboard isn't showing up."** New dashboard work initially didn't appear in the UI. → I traced the entry point (`main.jsx → App.jsx →` views), confirmed the wiring, then verified all five views visually in a browser against live data.
3. **A race nobody had hit yet.** A review found that two simultaneous first syncs for the same lead could crash one request, because a lock can't be taken on a row that doesn't exist yet. → The code now locks the lead, recovers from the unique-constraint conflict, and a threaded test proves both requests succeed.
4. **Knowing when to stop debugging Docker.** The Compose stack failed on an Alembic path mismatch inside the container. → I deliberately validated the system through the local environment instead, and documented Docker as unvalidated rather than claiming it works.

### 13. Validation and project status

*Layout: two columns. Left, the "What was verified" table. Right, "Known limitations" as a plain list. No green ticks on anything unverified.*

**What was verified**

| Check | Result | When |
|---|---|---|
| Backend test suite | 63 passed | Re-run 30 Nov 2026 |
| HubSpot integration tests (mocked HTTP) | 10 passed | Re-run 30 Nov 2026 |
| React production build | Passed (Vite 8.3.4) | Re-run 30 Nov 2026 |
| Database migrations | Single Alembic head; local PostgreSQL at head | 30 Nov / 17 Nov 2026 |
| Live qualification from the dashboard | Synthetic lead scored 100/100 hot; job succeeded after 1 attempt | 17 Nov 2026 |
| Three synthetic BANT scenarios + idempotent replay | 20/20 checks passed | 3 Nov 2026 |
| All five dashboard views rendered against the live API | Verified in browser | 8 and 17 Nov 2026 |

**Known limitations**

- No authentication or workspace authorization. The app is designed to run locally.
- HubSpot sync has not been verified against a live CRM.
- Not publicly deployed: no TLS, production monitoring or deployment pipeline.
- The Docker Compose configuration has a known migration-path issue and is not validated.
- No labelled evaluation dataset, so no accuracy claims.
- Not implemented: follow-up sending, batch/CSV import, HubSpot webhooks.

*Optional media: a pytest terminal screenshot ("63 passed") as a small card, if captured (Part E5).*

### 14. Closing

> LeadOps AI 2.0 is less about any single technology than about how they fit together. A React interface, a typed FastAPI backend, a constrained PostgreSQL schema, an n8n workflow and a large language model each do one job, connected by explicit contracts, idempotency keys and persisted state. The model contributes what it is good at, reading messy notes and surfacing evidence, while the decisions that need to be consistent and auditable stay in code.

Links: **GitHub repository** · **Back to projects** · *(next project card)*

---

## Part E. Asset reference (diagrams and screenshots)

### E1. Final asset locations

The repository folders are the **working sources**. The portfolio website uses its own asset directory. Copy the files there manually, and reference them on the webpage **only** by the final paths below.

| Source in this repository | Final location in the portfolio project |
|---|---|
| `docs/portfolio/diagrams/D0x-*.svg` | `asset/leadops-2.0/diagrams/` |
| `docs/portfolio/screenshots/*.png` (top level only, not `originals/`) | `asset/leadops-2.0/screenshots/` |

```text
portfolio/
└── asset/
    └── leadops-2.0/
        ├── diagrams/
        │   ├── D01-system-architecture.svg
        │   ├── D02-qualification-workflow.svg
        │   ├── D03-bant-scoring-model.svg
        │   ├── D04-job-processing-reliability.svg
        │   └── D05-hubspot-sync.svg
        └── screenshots/
            ├── dashboard-overview.png
            ├── leads-management.png
            ├── icp-settings.png
            ├── n8n-qualification-workflow.png
            ├── operations-qualification-jobs.png
            ├── operations-hubspot-status.png
            ├── analytics-qualification-outcomes.png
            ├── lead-qualification-details.png
            └── add-lead-form.png
```

Notes on what to copy:

- **Diagrams:** use the SVGs on the page. The 2× PNGs in the repository are fallbacks (for social previews and Markdown); copy them as well if you want them.
- **Not for the website:** the `.mmd` sources and `docs/portfolio/screenshots/originals/`. Keep them in the repository.

### E2. Diagrams

All five diagrams were verified against the source code, then rendered and visually inspected. Verification details are in [`docs/portfolio/diagrams/README.md`](docs/portfolio/diagrams/README.md).

| Final path | Explains | Page section | Emphasis |
|---|---|---|---|
| `asset/leadops-2.0/diagrams/D03-bant-scoring-model.svg` | What Gemini proposes (four 0–25 scores, summary, evidence, red flags, ≤ 3 talking points, confidence) → three validation layers → the code-calculated total and tier (hot ≥ 75, warm 50–74, cold < 50) | 6 (centrepiece) | **Primary visual of the page** |
| `asset/leadops-2.0/diagrams/D01-system-architecture.svg` | Components and every real call between them; external services; HubSpot is on demand and mock-verified only | 3 (full-bleed); 11 (compact) | Secondary hero visual |
| `asset/leadops-2.0/diagrams/D02-qualification-workflow.svg` | One qualification run end to end (ten steps, job-status branching, NA10 failure path) | 7 (lightbox; tall 1640×2060) | Supporting |
| `asset/leadops-2.0/diagrams/D04-job-processing-reliability.svg` | Job state machine with the real triggers; a repeated `request_id` → 409 once the job is retryable (a new ID is required); idempotency key + hash | 8 | Supporting |
| `asset/leadops-2.0/diagrams/D05-hubspot-sync.svg` | Manual sync flow: mapped ID → email match → create; status recording; field mapping; mocked-only status | 10 | Supporting |

**How to present D03:**

- Give it the widest slot on the page, max ~1200 px wide, on a light plate.
- Put a one-line lead-in above it: *"Gemini reads the evidence; the application makes the decision."*
- Repeat its three column titles as small anchor labels underneath, so the idea survives on mobile, where the diagram scales down.
- On screens narrower than 700 px, offer click-to-enlarge.

### E3. Screenshots

All screenshots are real captures of the locally running application and n8n (30 Nov 2026; nine files), showing synthetic test data only. Each file is a byte-identical copy of an original in `docs/portfolio/screenshots/originals/`.

| Final path | Original file | What it shows | Demonstrates | Page placement |
|---|---|---|---|---|
| `asset/leadops-2.0/screenshots/dashboard-overview.png` (1897×902) | `Screenshot 2026-11-30 194319.png` | Dashboard: 4 stat cards (4 total, 4 processed, 1 hot, 3 cold), tier donut, pipeline overview (4 qualified) | Persisted analytics on the overview screen | **Hero** (Section 1) and Section 4 |
| `asset/leadops-2.0/screenshots/leads-management.png` (1917×903) | `…194340.png` | Leads view: search, tier/status filters, sort, 4 synthetic leads with AI score (100 / 35 / 0 / 45) and tier, Qualify and sync actions | Lead management and per-lead qualification trigger | Section 5, full width |
| `asset/leadops-2.0/screenshots/icp-settings.png` (1897×902) | `…194426.png` | ICP settings: profile "LeadOps Local Test ICP" with JSON criteria and the evidence-based guidance note | Configurable qualification context | Section 6.5, card |
| `asset/leadops-2.0/screenshots/n8n-qualification-workflow.png` (1508×547) | `…193841.png` | Full n8n canvas, 21 nodes: validation → job create/reuse → IF succeeded / pending / running branches → Gemini → validation → persistence → job update | Real orchestration matching D02 | Section 7, full width with lightbox |
| `asset/leadops-2.0/screenshots/operations-qualification-jobs.png` (1902×901) | `…194408.png` | 10 persisted jobs: lead, request ID, *Succeeded*, 1 attempt, timestamps (3–17 Nov 2026) | Persisted job tracking | Section 9 (two-up); optional in Section 8 |
| `asset/leadops-2.0/screenshots/analytics-qualification-outcomes.png` (1910×907) | `…194415.png` | Lead sources and conversions; qualification outcomes (12 results, avg score 49.67, avg confidence 0.946, 0 failed jobs); the "no accuracy estimate" note; prompt versions | Descriptive analytics, honestly labelled | Section 9 (two-up) |
| `asset/leadops-2.0/screenshots/operations-hubspot-status.png` (1900×903) | `…194352.png` | Operations view: HubSpot panel *Configured*, Synced 0 / Failed 0 / Pending 0, top of the jobs table | Integration status surface; evidence that **no live sync was run** | Section 10, cropped to the HubSpot panel |
| `asset/leadops-2.0/screenshots/lead-qualification-details.png` (1916×876) | `…202831.png` | Lead profile modal for *Strong BANTTest*: Score 100/100, Hot, Qualified, HubSpot *Not Synced*; contact details, source and discovery notes; qualification history with two runs (17 Nov and 3 Nov 2026), each 100/100 hot with summary, BANT 25/25 grid and red flags; *Sync with HubSpot* button | **The core feature in the real UI**: the persisted BANT result, the AI summary and red flags, and the qualification history | Section 5 (7/12) and Section 6.3 (cropped to the history column, paired with D03) |
| `asset/leadops-2.0/screenshots/add-lead-form.png` (1911×900) | `…202523.png` | Add a lead modal: first/last name and email (required), company, job title, phone, website, and **Qualification notes**. Placeholder text only; nothing entered | Lead input and where the AI's evidence comes from | Section 5 (5/12) |

**Excluded (kept in `originals/`):**

| Original | Reason |
|---|---|
| `Screenshot 2026-11-30 193852.png`, `…193909.png` | Duplicates of the n8n canvas. Smaller scale, more empty space, and they show connection hover controls |
| `Screenshot 2026-11-30 194332.png` | Scrolled Dashboard view. Its leads table duplicates `leads-management.png`, and its "Qualify smarter" workflow card is decorative UI |

### E4. Caveats the webpage must communicate

These come from what is actually visible in the screenshots.

1. **Synthetic data only.** Every lead, email (`@example.com`), company and ICP value ("Test budget") is test data. Caption the first screenshot, for example: *"Local demo with synthetic test leads."*
2. **Job request IDs such as `phase4-batch-001` are just labels from manual test runs.** They don't indicate a batch-processing feature, which does not exist. Don't caption them as batch processing.
3. **All jobs shown are *Succeeded* with 1 attempt.** The screenshots show no failed or retried jobs, so don't imply that recovery was demonstrated.
4. **HubSpot "Configured" means only that a token is present.** Synced = 0 confirms that no live CRM sync was run. Say "tested with mocked responses".
5. **The analytics figures are descriptive.** 12 results across 4 leads reflects repeated test runs. The 0% conversion and the source names are artefacts of the test data. Average confidence is the model's self-reported value. None of these is an accuracy measure.
6. **Static UI elements.** The sidebar's green "Local services" dot, "Connected to local API", "LOCAL ENVIRONMENT" and the "LA" avatar are hardcoded labels in `App.jsx`, not live health checks or a signed-in user (there is no authentication). Don't describe them as monitoring.
7. **The n8n canvas has small node labels.** Always enable click-to-enlarge, and keep D02 nearby as the readable explanation.
8. **The lead profile is scrolled to the qualification history.** The activity timeline is below the fold and not visible, and the second result card is cut off at the bottom. The "Sync with HubSpot" button is visible but was not used: the profile shows *Not Synced*.
9. **The lead profile shows two runs with differing red flags.** Present this as transparency about model variability, not as an inconsistency to hide.

Sensitive-content review: none of the selected screenshots shows credentials, tokens, real personal data, real CRM records, browser chrome or the OS taskbar. Request IDs contain only fragments of synthetic lead UUIDs.

### E5. Still to create or capture

| Priority | Asset (suggested final filename) | Why it matters | Notes |
|---|---|---|---|
| **High** | `qualification-api-response.png`: Swagger `GET /api/v1/leads/{id}/qualification-results` response | Shows the stored evidence, talking points, confidence, model and prompt version, which the UI doesn't display | Read-only request |
| Medium | `n8n-gemini-validation.png`: zoom on Prepare → Gemini → Validate Gemini Output (or the Gemini node's prompt panel) | The canvas labels are too small to read the AI step | Make sure no credential value is visible |
| Medium | `n8n-job-status-branching.png`: zoom on the IF Job Succeeded / Pending / Running nodes | Illustrates duplicate-execution protection | — |
| Low | `dashboard-quality-trend.png`: Lead quality panel and 30-day creation trend | The current dashboard screenshot cuts off before these panels | Scroll the Dashboard view |
| Low | `backend-tests-passing.png`: terminal showing `63 passed` | Test evidence | — |
| — | D06 workflow stage strip | Interactive Section 7 element | Build as HTML/CSS on the page, from the Section 7 table |
| — | D07 data-model ERD, D08 development timeline | Sections 11 and 12 | Specs below |

Capture tips:

- Use a 1440×900 viewport at 2× DPR, with no browser chrome or taskbar.
- Use only the existing synthetic leads.
- **Never press the HubSpot sync button.**
- **Qualify triggers a live Gemini call** and adds a new job and result.

New captures go into `docs/portfolio/screenshots/` under the suggested filename, and then into `asset/leadops-2.0/screenshots/`.

**D07. Data model (Section 11).** An ERD with `leads` at the centre and 1-to-many relationships to `qualification_results`, `qualification_jobs` and `lead_activities`. Draw `qualification_jobs.result_id` as an optional link to `qualification_results`. Show `hubspot_syncs` as 1-to-1 with `leads` (unique `lead_id`), and `icp_profiles` standalone with key `default`.

**D08. Development timeline (Section 12).** Six nodes (0, 1, 2, 3, 4, Final), labelled with the dates and focus areas from Section 12, with test-count chips 33 → 47 → 50 → 62 → 63.

---

## Part F. Image handling on the page

- **Frames:** put every screenshot in a dark plate frame (B5), with a `SCREENSHOT` eyebrow and a caption. Diagrams sit on light plates with a `DIAGRAM` eyebrow.
- **Formats and loading:** serve the PNG screenshots as they are, or as WebP conversions (keep the filenames, change only the extension). Lazy-load everything below the hero. Give every image explicit width and height attributes to avoid layout shift.
- **Crops:** CSS cropping (`object-fit` / `object-position`) is fine for `operations-hubspot-status.png` (HubSpot panel only). Never edit the pixels of a screenshot to change what the application shows.
- **Alt text:** describe the content, e.g. "Operations view listing ten succeeded qualification jobs with one attempt each".

## Part G. Optional code snippet cards

These are short, real excerpts. Keep each card to 18 lines or fewer, and put the file path in the card header.

| ID | File | Excerpt | Section |
|---|---|---|---|
| C01 | `backend/app/services/scoring.py` | `calculate_score()`: range check, `sum`, tier thresholds (whole function, 9 lines) | 6.1 |
| C02 | Workflow, Gemini node prompt | The rules block from "Evaluate only evidence…" to "Do not return total_score or tier…" | 6.2 |
| C03 | `backend/app/api/v1/leads.py`, `update_qualification_job` | The `transitions` dict and the "duplicate running callback doesn't count as an attempt" lines | 8 |
| C04 | `backend/app/api/v1/leads.py`, `create_qualification_result` | Canonical JSON → SHA-256 → existing-key lookup → 409 on a hash mismatch | 8 |
| C05 | `backend/app/services/hubspot.py`, `upsert_contact` | Mapped ID → exact-email search → patch, or create | 10 |

C01, verbatim:

```python
def calculate_score(budget: int, authority: int, need: int, timeline: int) -> Score:
    values = (budget, authority, need, timeline)
    if any(type(value) is not int or not 0 <= value <= 25 for value in values):
        raise ValueError("Each BANT component must be an integer from 0 to 25.")
    total = sum(values)
    tier = "hot" if total >= 75 else "warm" if total >= 50 else "cold"
    return Score(total=total, tier=tier)
```

---

## Part H. Claims ledger

Use this ledger to check every sentence on the page before publishing.

| Category | Items |
|---|---|
| **Implemented** | Lead CRUD with normalised duplicate checks, activity timeline · 5-view React dashboard · n8n qualification workflow with job-state branching + error workflow · Gemini evidence extraction with backend-computed total and tier · persisted jobs with state machine · idempotent result writes · ICP settings used as prompt context · source analytics + qualification report · HubSpot contact upsert with mapping and status · Dockerfiles/Compose (scaffold only) |
| **Verified** | 63 backend tests, 10 mocked HubSpot tests, production build (re-run 30 Nov 2026) · single Alembic head · one live dashboard → n8n → Gemini → DB run on a synthetic lead (17 Nov 2026) · 3 synthetic BANT scenarios + idempotent replay (3 Nov 2026) · five views rendered in a browser against the live API (8 and 17 Nov 2026) |
| **Not verified** | Live HubSpot writes · Gemini failure recovery under fault injection · concurrent qualification requests · Docker Compose startup |
| **Proposed / future** | Authentication and workspace authorization · live HubSpot test-portal validation · fixing the Docker migration path and the configurable API URL · a labelled evaluation set · showing evidence and talking points in the lead profile · follow-up drafting with human approval · monitoring/alerting · batch import |
| **Do not say** | "production-ready", "deployed", "used by sales teams", "increases conversions", "X% accurate", "syncs with HubSpot" (without "tested with mocks"), "processes leads in bulk", "real-time" |

---

## Part I. Responsive and accessibility notes

- **Below 900 px:** split layouts stack (copy first, media second). The workflow stage strip becomes a vertical list. Screenshot grids become one column.
- **Below 600 px:** the glass nav collapses to "← Projects" plus a section menu button. Keep the 16 px side gutter.
- Every screenshot needs descriptive `alt` text, e.g. "LeadOps dashboard showing 4 stat cards, a tier donut chart and pipeline bars". Diagrams also need a text equivalent: the tables in Part D serve that purpose.
- Maintain at least 4.5:1 contrast for all text, including text over the glass nav. Test the nav over both the hero screenshot and plain cream.
