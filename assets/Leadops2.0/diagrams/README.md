# LeadOps AI 2.0: Portfolio diagrams

There are five technical diagrams for the portfolio case study. I drew each one from the implementation, not from the planning documents. Each diagram comes in three formats:

| Format | Use |
|---|---|
| `.svg` | Polished, hand-authored vector. Use this on the portfolio page |
| `.png` | 2× raster export of the SVG, rendered with headless Chrome. Use it for Markdown, slides and social previews |
| `.mmd` | Editable Mermaid source with the same content and palette. Mermaid's automatic layout differs from the hand-laid SVG |

**Shared visual language:**

| Element | Style |
|---|---|
| Background | Warm off-white `#F7F6F3` |
| Text | Charcoal `#1C2025` |
| Core components | Muted-blue fill `#EEF3F9` |
| Qualification path | Accent blue `#2E5C93` |
| External services | Dashed border |
| Unverified, warning and failure states | Muted amber |
| Font | Segoe UI / system UI |

## Diagrams

| ID | File | Canvas | Best use on the portfolio page |
|---|---|---|---|
| D01 | `D01-system-architecture.{svg,png,mmd}` | 1600×1000 | "Solution" and "Architecture" sections, full width |
| D02 | `D02-qualification-workflow.{svg,png,mmd}` | 1640×2060 (tall) | "Workflow orchestration". Use it in a lightbox, or crop steps 1–4 / 5–10 |
| D03 | `D03-bant-scoring-model.{svg,png,mmd}` | 1600×1000 | **Centrepiece of the "AI qualification engine" section** |
| D04 | `D04-job-processing-reliability.{svg,png,mmd}` | 1600×1160 | "Reliability and engineering decisions" |
| D05 | `D05-hubspot-sync.{svg,png,mmd}` | 1600×1240 | "HubSpot integration" |

**Final webpage paths:** this folder holds the working sources. On the portfolio website, the SVGs are copied to `asset/leadops-2.0/diagrams/` under the same filenames, for example `asset/leadops-2.0/diagrams/D03-bant-scoring-model.svg`. Use only those paths in the page. The matching screenshots are in `../screenshots/` (final location `asset/leadops-2.0/screenshots/`). The full asset reference, with placement and caveats, is in Part E of [`portfolio.md`](../../../portfolio.md).

**Screenshot pairings:**

| Diagram | Screenshot |
|---|---|
| D01 | `dashboard-overview.png` |
| D02 | `n8n-qualification-workflow.png` (the real canvas; D02 is the readable explanation) |
| D04 | `operations-qualification-jobs.png` |
| D05 | `operations-hubspot-status.png` (0 synced) |
| D03 | `lead-qualification-details.png` (crop to the qualification history column) |

**Most useful for the case study:** D03, then D01. D03 shows the project's central design decision: Gemini only proposes evidence and component scores, while code computes the total and tier and the database enforces both. D01 gives readers the whole system in one view.

---

### D01: System architecture

- **What it shows:**
  - The six components and every communication path between them, with the caller and callee for each.
  - n8n coordinates qualification. It calls Gemini and writes everything back through FastAPI.
  - FastAPI is the only client of PostgreSQL and HubSpot.
  - HubSpot sync is a manual, on-demand backend call.
- **Why it matters:** it makes clear that nothing bypasses the API. The browser has no direct path to Gemini, HubSpot or the database, and n8n never touches the database.
- **Verified against:**
  - `frontend/src/App.jsx`: `API = '/api/v1'`, `QUALIFY_URL = '/n8n/webhook/leadops-qualify'`.
  - `frontend/vite.config.js`: the proxies.
  - `backend/app/main.py` and `backend/app/api/v1/leads.py`, `integrations.py`.
  - `backend/app/db/session.py`.
  - `backend/app/services/hubspot.py`.
  - Both n8n exports: every HTTP node's URL, and the Gemini node with its credential reference.
- **Limitations:**
  - HubSpot is marked *mocked tests only*.
  - The diagram shows the local development topology: the Vite proxy and ports. The Docker/Nginx topology in `docker-compose.yml` is not validated and is not drawn.

### D02: Lead qualification workflow

- **What it shows:** a single qualification run as a sequence diagram across the dashboard, n8n, Gemini, FastAPI and PostgreSQL, with numbered badges for the ten lifecycle steps. It also shows two extra real steps:
  - the branch on the job's existing status,
  - "Mark Job Running".

  A failure band explains the NA10 error workflow.
- **Why it matters:** it shows the real sequence, including where validation happens (n8n, then FastAPI), where scoring happens (in the backend, during the persistence call), and which status codes come back.
- **Verified against:**
  - The 21 nodes and their connections in `workflows/n8n/LeadOps AI - Lead Qualification (Gemini + FastAPI) - Phase 2 Hardened.json`.
  - `LeadOps AI - NA10 Error Recovery.json`.
  - `backend/app/api/v1/leads.py`: `create_qualification_job` (202), `update_qualification_job`, `create_qualification_result` (201, or 200 on an identical replay), `get_icp_profile`.
  - `backend/app/services/scoring.py`.
  - `frontend/src/App.jsx`: `qualifyLead` builds `request_id = dashboard-${lead.id}-${Date.now()}` and refreshes leads, analytics and jobs afterwards.
- **How it differs from the requested ordering:**
  - **Score and tier calculation (step 7)** is not a separate step before persistence. It happens inside the backend's handling of `POST …/qualification-results`. The diagram shows it as a backend note after that request.
  - **The job is never created by the dashboard.** The workflow creates it or reuses it.
- **Limitations:**
  - The error-recovery path has not been exercised by a fault-injection test.
  - The export does not link NA10 as the error workflow. That is a manual setting in n8n.

### D03: BANT scoring model

- **What it shows:**
  - The fields Gemini generates: four 0–25 integer scores, a summary, per-dimension evidence, red flags, at most 3 talking points, and a 0–1 confidence value.
  - The three validation layers: the n8n Code node, the Pydantic schema and the PostgreSQL `CHECK` constraints.
  - The deterministic calculation: `total = B + A + N + T`, with hot at a total of 75 or more, warm at 50–74, and cold below 50.
  - What is persisted, plus a score-composition bar and a tier ruler.
- **Why it matters:** it shows exactly which values the AI proposes and which values the code decides.
- **Verified against:**
  - The Gemini node prompt (`bant-v1`) and the `Validate Gemini Output` node.
  - `backend/app/schemas/qualification.py`.
  - `backend/app/services/scoring.py`.
  - The `CHECK` constraints in `backend/app/models/qualification_result.py`.
  - `create_qualification_result` in `leads.py`, which updates the lead score, tier and status and writes the `lead_qualified` activity.
- **Limitations:** the prompt defines no per-dimension rubric beyond the evidence rules, so the diagram doesn't invent one. Confidence is self-reported by the model and isn't used in scoring. No accuracy claim is made.

### D04: Job processing and reliability

- **What it shows:**
  - The job state machine exactly as the `transitions` dict in `update_qualification_job` defines it, labelled with what actually triggers each transition.
  - How a repeated `(lead_id, request_id)` is handled.
  - How duplicate results are prevented: the idempotency key plus a SHA-256 request hash.
  - Which retries actually exist.
- **Why it matters:** it shows that repeated requests cannot create duplicate jobs or results, and it is honest about what the system does not do automatically.
- **Verified against:**
  - `backend/app/api/v1/leads.py`: `create_qualification_job` returns the existing job for the same `request_id`, the `transitions` dict, `create_qualification_result`.
  - `backend/app/models/qualification_job.py`: the unique constraint on `(lead_id, request_id)`.
  - The `IF Job Succeeded / Pending / Running` and `Respond …` nodes. **`IF Job Pending` continues only for `queued`. `retryable` and `failed` fall through to the "Respond Job Not Runnable" node, which returns 409.**
  - The NA10 export, which only ever sets `retryable`.
  - The `retryOnFail` / `maxTries: 3` settings on the HTTP nodes.
- **Confirmed:** re-sending the same `request_id` after a failure returns **HTTP 409**, and a new `request_id` is required. The 409 comes from the **n8n workflow**. The backend's job-creation endpoint itself returns the existing job with 202.
- **Discrepancy found:** the API allows the `→ failed` transitions, but neither workflow ever sets `failed`. The API also allows `retryable → running`, but the workflow never routes that transition. Both are drawn dashed and labelled as such.
- **Limitations:** no scheduler or worker re-runs jobs. Concurrent qualification requests have not been tested.

### D05: HubSpot synchronization

- **What it shows:**
  - The real sync flow: the user clicks Sync, then the backend locks the lead row and gets or creates its `hubspot_syncs` row (recovering from unique-key races).
  - The token check: no token means `pending` and HTTP 503.
  - Field mapping.
  - The contact decision: update the mapped contact; otherwise update an exact-email match; otherwise create a contact.
  - The outcomes: `synced` with HTTP 200, or `failed` with HTTP 502 and only the HTTP status stored.
  - Side panels for field mapping, persisted state and verification status.
- **Why it matters:** it shows how duplicate CRM contacts are avoided and how errors are recorded without leaking contact data.
- **Verified against:**
  - `backend/app/api/v1/integrations.py` (`sync_lead_to_hubspot`).
  - `backend/app/services/hubspot.py` (`upsert_contact`, `_request`, `lead_to_hubspot_properties`).
  - `backend/app/models/hubspot_sync.py`.
  - `frontend/src/App.jsx` (`syncHubSpot`, called from the Leads row and from the lead profile).
  - `backend/tests/test_hubspot_service.py`: 10 tests with mocked HTTP, re-run on 2026-11-30, all passing.
- **How it differs from the brief:** the brief suggested that a qualification result or lead update triggers synchronization. **No such trigger exists.** Sync runs only when a user clicks Sync, and the diagram says so. Qualification scores and tier are **not** sent to HubSpot; only seven standard contact fields are.
- **Limitations:**
  - Verified with mocks only. **No live HubSpot write has been performed.**
  - No webhooks and no reconciliation jobs.
  - HTTP 429 is recorded as `failed` and is not retried.

---

## Validation performed

| Check | Result |
|---|---|
| Every component, arrow, endpoint, state and status code | Checked against the source files listed above. Nothing was drawn from planning documents |
| SVG well-formedness | All 5 parse as XML |
| Visual inspection | Each SVG was rendered with headless Chrome and inspected. I fixed overlapping labels in D04 and two label issues in D01, then re-rendered and re-inspected both |
| PNG exports | 2× device scale: D01 3200×2000, D02 3280×4120, D03 3200×2000, D04 3200×2320, D05 3200×2480 |
| Mermaid sources | **Reviewed by hand against Mermaid 11 syntax, but not machine-rendered.** The automated check, which loads Mermaid from a CDN in headless Chrome, was blocked by this environment's permission policy. Paste each `.mmd` file into https://mermaid.live to confirm. If they disagree, the SVG and PNG files are the authoritative versions |

No application code, schema, migration, workflow or environment file was changed to produce these diagrams.

**Fonts:** the SVGs use system fonts (Segoe UI on Windows, the San Francisco system font on macOS). On other platforms, line lengths can shift slightly. For pixel-exact output, use the PNGs, or convert the SVG text to outlines in a design tool.
