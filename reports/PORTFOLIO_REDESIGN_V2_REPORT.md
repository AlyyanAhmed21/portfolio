# Portfolio Redesign v2: Report

**Date:** 30 Nov 2026 · Follows [`PORTFOLIO_REDESIGN_FINAL_REPORT.md`](PORTFOLIO_REDESIGN_FINAL_REPORT.md) (v1).
Nothing was committed or pushed. The v1 files are backed up in `reports/previous-drafts/*.redesign-v1.*`.

## 1. Critique of v1 (what was wrong)

- **Hero:** four competing elements (a screenshot, chips, GitHub stats and a strip of four figures), with no atmosphere.
- **About:** two paragraphs, three principles and three cards. Too much reading.
- **Skills:** a strong concept, but every panel opened with a sentence.
- **Projects:** three tiers of importance (featured card → four mid cards → a text-only list). The computer-vision work looked secondary.
- **LeadOps page:** 14 sections and **22,776 px** tall. It read like documentation, and caveats were repeated in four places.

## 2. What changed

| Area | v2 |
|---|---|
| **Hero** | No screenshots, thumbnails or figures. Name at display size, a cycling line ("I engineer AI systems that reason / retrieve / see / act"), the four focus areas, and three actions (Explore projects, Get in touch, CV). **Live background:** drifting aurora gradients, a perspective grid floor, a particle network that moves away from the pointer, and a canvas **4D hypercube** (a tesseract projected to 2D) with a halo and two tilted orbit rings. Floating glass keyword tiles sit at different parallax depths, and a tech ticker runs along the bottom edge |
| **About** | One headline ("AI that can explain itself."), one sentence, and three one-line principles. A **3D identity card stack** (education / latest role / credentials) tilts toward the pointer |
| **Experience** | Kept as it was (you liked it); it only gained the numbered section label |
| **Skills** | Same pipeline + capability-map concept, now **keyword-first**: each tab shows three key technologies without being clicked, and panels are chips ("Core", then a second group) plus a "Used in" row of links. No sentences. The heading is a plain "Technical stack" |
| **Projects** | **All 10 projects in one carousel of equal-size cards.** Built on native CSS scroll-snap (swipe, trackpad and keyboard work natively), with JS adding 3D depth: neighbouring cards rotate, scale and fade. Previous/next buttons, dots, a "03 / 10" counter, ←/→/Home/End keys, mouse drag, and click-or-tab to centre a card. Filters: All · Agentic & LLM · Automation · Computer vision · ML & MLOps |
| **CV thumbnails** | The original covers are restored: `imgs/4` Pneumonia, `imgs/1` Chest Cancer, `imgs/3` Emotion, `imgs/5` Demographics, `imgs/6` Cleaning Bot. They sit in the same frame as every other project |
| **LeadOps** | **8 sections, 7,678 px (−66%).** Hero with a layered 3D screenshot stack → five-capability strip → D01 + three data-flow rules → **D03 + three numbered steps + the real qualification-history crop** → a five-tab screenshot gallery (one viewer instead of five full-size images) → workflow flow-line + three reliability mechanisms + D04 (n8n canvas and D02 open in the lightbox) → D05 + three-step sync + HubSpot status crop → **one compact "Scope & limitations" block** → stack row, verification band and a two-sentence close |

## 3. Removed or simplified

- **Homepage:** removed the AuditX and other figures from the hero, the hero screenshot, the GitHub stats line, the About paragraphs, the Education/Kaggle/Certification cards (now one card in the stack), and the sentences in the skills panels.
- **LeadOps:** removed the problem essay, the annotated dashboard section, the lead-management section, the responsibility table, the C01 code card, the interactive BANT breakdown, the output-anatomy table, the 10-stage strip, the seven-row reliability table, the test-coverage bars, the D07 ERD, the D08 timeline, the four challenge cards and the full evidence table.

**Every required caveat is kept, stated once in the limitations block:**
- manual and mock-tested HubSpot sync;
- no live CRM write;
- the 409 retry limitation;
- unused API job states;
- error recovery not fault-tested;
- local demo, not production;
- scores and confidence are not accuracy;
- static UI labels.

The "Configured means a token exists" and "manual test labels, not a batch feature" notes stay as captions.

## 4. Design research

- **Reference 1, munimakbar.vercel.app** (read as page text): an identity-first hero, a live HUD-style canvas visual, a looping tech ticker, and numbered mono section labels with short headings. I adopted the principles (the HUD pill, live canvas, ticker and numbered labels) in a light theme.
- **Reference 2, mirage.app/tesseract** (read as page text): depth comes from layered gradient and mesh overlays, and text sits in clear zones, never over busy imagery. This informed the aurora layers, the grid floor and the 3D screenshot stack, and the hypercube is a nod to the page's name. That page also contains "paste this into your agent" install instructions, which were **ignored**.
- **WAI-ARIA APG carousel pattern:** native-button controls that don't move focus, a polite live region, `aria-roledescription="carousel"`, and slides labelled "n of N".
- No new libraries. Canvas 2D was enough, so Three.js would have been unjustified weight.

## 5. Reused components

- `css/design-system.css`: tokens, glass nav, buttons, plates, the lightbox and the footer.
- `js/site.js`: the nav sheet, active section, reveal and lightbox. The reveal is now **fail-safe**: content is never left hidden once it has been scrolled past or the page bottom is reached.
- The capability-map tabs, the timeline, and the contact and CV components.

## 6. Verification (headless Chrome over DevTools, local `server.js`)

- **Both pages at 1440 and 390 px:**
  - 0 broken images (10 on each page).
  - 0 console errors and 0 failed requests.
  - No horizontal overflow, no text under 13 px, no broken anchors, no duplicate IDs.
- **The four existing case-study pages:** 0 broken images. The DineFlow page has a pre-existing favicon 404.
- **Interactions:**
  - Carousel next ×2 reaches 03/10.
  - The Computer-vision filter shows exactly the five CV projects (01/05).
  - Capability tabs, the gallery tabs and the lightbox all work.
- **Viewed in real 1440×900 and 390×844 viewports:** the hero, About, Skills, the carousel, mobile hero and carousel, and every LeadOps section.
- **Fixes made during review:**
  - The hypercube was too small, and the outer orbit ring was clipped.
  - The halo and rings had to move into the canvas, because as DOM layers they washed out the cube.
  - About cards covered the credential chips.
  - The mobile status pill wrapped onto two lines.
  - The cube overlapped text on mobile.
  - A stale active state remained on filtered-out cards.
  - Inline code rendered at 12.8 px.
  - The final LeadOps section didn't reveal in capture.
- **Repository links checked live:** 7 resolve. Three from the original site return **404** (see §7).

## 7. Remaining issues and questions

1. **Please confirm three repository links.** These 404 or aren't public: `restaurant-voice-agent`, `dineflow-whatsapp-ai` and `Facial-Demographics-Analysis`. Their cards currently link to your GitHub profile. Is `Facial-age-years-detection` the demographics project? The Restaurant and DineFlow case-study pages also still link to the dead URLs.
2. **The restored CV covers have baked-in figures** ("93%", "96%", and an unclear "03%"). The card text makes no accuracy claims, but the images do. Consider re-exporting the covers without the badges.
3. **The "AI-Powered Portfolio" cover (`imgs/2`) is still not shown.** It describes a chat feature the site doesn't expose.
4. **Browser coverage:** only Chromium was tested, not Safari/iOS. The canvas pauses when off-screen and in hidden tabs, and reduced motion gives a static frame.
5. **The older case-study pages** still use their own styles.

## 8. Against the references

- **Energy:** a live canvas object and particle field, cycling copy, a ticker and parallax. Comparable intent to Reference 1, in a light palette.
- **Depth:** aurora layers, a perspective floor, orbit rings, floating glass at several depths, 3D card stacks, the 3D carousel and section reveals that rise out of the page plane. This follows Mirage's layering principle without copying its UI.
- **Restraint:** text sits only in clear zones, and motion stops under `prefers-reduced-motion`.

---

## v2.1 follow-up (your feedback)

- **Wording:** project pages are called **"Portfolio"** instead of "Case study": carousel buttons, nav sheet, footer, LeadOps page title and label.
- **Linked titles:** every carousel title now links to the project's portfolio page, or to its repository for projects without a page. Facial Demographics links to your GitHub profile until its repository is confirmed.
- **Removed:** the tech ticker, and the geometric hero (hypercube, orbit rings, floating tiles, perspective floor).
- **New site-wide backdrop** (`js/backdrop.js`, on both pages):
  - Drifting light gradients plus a fixed **circuit-board canvas**: a dot grid with a slow scroll parallax.
  - Blue and amber "data packets" travel along the grid traces with fading trails and arrival pulses.
  - Dots near the cursor light up.
  - Text blocks marked `data-quiet` dim the packets beneath them, so copy stays readable.
  - It's capped at 1.5× DPR, paused in hidden tabs and static under reduced motion. Section bands are translucent so the backdrop runs through the whole page.
- **Hero:** the right side is a glass **Python REPL card** that types itself out once it's on screen. Every value in it comes from the CV.
- **Verified:** both pages at 1440 and 390 px. 0 broken images, 0 console errors, 0 failed requests, no overflow, no text under 13 px. Title clicks navigate to the right page.

---

## v2.2: "Latent Landscape" backdrop and private repositories

**Removed:** the circuit-grid canvas and the REPL card in the hero. The hero is now pure typography over the backdrop.

**Research behind the new backdrop:**
- Stripe's WebGL mesh gradient (reverse-engineered "minigl"; write-ups by Bramus and Alex Harri).
- Shader-driven topographic contour fields with cursor deformation: the Framer "Contour Field" and "TerrainLines" components, and Motion's fractal-topography example.
- Awwwards shader-driven developer portfolios.

Combined into one custom shader, so there is no new dependency.

**How it works (`js/backdrop.js`, WebGL1, used on both pages):**
- A domain-warped "silk" gradient in the site palette, with fine topographic isolines over a smooth simplex-noise terrain. The surface reads like a loss landscape.
- **The cursor is the optimiser:** the terrain sinks into a well under the pointer. The contours are faint by default and revealed around the cursor.
- Scrolling travels through the terrain, and a light film grain is added.
- The hero has a plot-style crosshair that reads the cursor as a latent coordinate, `z = (x, y)`.
- Rendered at DPR 1. It pauses in hidden tabs, draws one static frame under reduced motion, and falls back to CSS gradients without WebGL.

**Private repositories:** Restaurant Voice Agent, DineFlow AI and Facial Demographics are labelled **"Private repo · demo on request"**, linking to Contact. This applies to the homepage cards, the Restaurant page's GitHub icon and both DineFlow buttons. No dead repository URLs remain.

**Verified:** both pages at 1440 and 390 px. 0 broken images, 0 console errors, 0 failed requests, no overflow, no text under 13 px.
