# Agent Log

The prompts in this Claude Code session are written and sent through a Claude chat on my behalf, as in my Website Project Part 2. I review each result and decide what changes in the next round.

## Outline for each entry

### Date and topic
- **Asked:** the prompt for this round, shortened where it is long.
- **Agent produced:** what the agent built or changed.
- **Checked or changed:** what I or the agent checked, and what was fixed afterwards.

## 2026-12-12 — Project setup and version 1 (About and first work item)

**Asked**

Set up the project and build version 1 of my portfolio website, with the About content and the first work item. I will add more work items in later rounds. Summary of the prompt:

1. Project files: `AGENTS.md` (plain HTML, CSS and JavaScript with no build step; relative paths and exact file-name case for GitHub Pages; never invent facts or numbers; no phone numbers, addresses, passwords, keys or private documents; solid black text with no grey; works at 375 px; credit group work, data sources and other people's code; no placeholder text, agent wording or raw code dumps; compressed images with alt text and sizes; small commits, a log entry and a pull request each round), `AGENT_LOG.md`, and `README.md` with the title, one sentence, the live URL and how the site is built.
2. Structure: `index.html` with a header and menu (Work, About, Contact) that collapses on phones, a short introduction, a Work section with one card per item, an About section and a Contact section; one page per work item in `work/`, with a way back to the home page and to the other work; a shared header and footer ("© 2026 Sixian Song").
3. Design: clean and calm, white background, Inter with a system-font fallback, one green accent used sparingly, few boxes, comfortable line length, visible keyboard focus, good contrast, no motion for visitors who prefer reduced motion.
4. About content: only the facts I supplied (current MSBA study, undergraduate degrees, interests, five experience lines, skills, languages, and email, LinkedIn and GitHub links; no phone, address or photo), as a short paragraph of 3 to 4 sentences followed by lists.
5. Work item 1: College-Town Home Sales: A Data Report Website, my Website Project Part 2 for BDI 475 / ACCY 593 (Fall 2026). Every fact and number taken from that repository's README; four to six headline findings copied exactly; the price rule; tools; screenshots of the live site taken with headless Chromium (top of page, one chart section, Explore with the map; desktop width and one at 375 px), compressed under `images/college-town-home-sales/`; links to the live site and repository; the dataset credit line; a card on the home page.
6. Before the pull request: open every page at 375, 768 and 1280 px; check for sideways scrolling, console errors, broken links and images, and the phone menu; look at the screenshots and fix problems; add this log entry; open a pull request into `main`.

**Agent produced**

- `AGENTS.md`, `AGENT_LOG.md` and `README.md` as described above.
- `css/site.css` (shared styles) and `js/site.js` (phone menu only).
- `index.html` with the introduction, the Work card, the About section (paragraph, experience, skills, languages) and the Contact section.
- `work/college-town-home-sales.html` with the description, what I did, six headline findings (Q1, Q3, Q4, Q5, Q6, Q10), the price rule, screenshots, tools, links and credits.
- Four compressed WebP screenshots in `images/college-town-home-sales/`.

**Checked or changed**

- All numbers and wording in the headline findings and the price rule were compared with the README of the College-Town Home Sales repository.
- Both pages were opened in headless Chromium at 375, 768 and 1280 px: no sideways scrolling, no console errors, no failed requests, and every image loads with alt text, width and height. Text is solid `#111` or the green link colour. The phone menu opens, and it closes with the button, with the Escape key and after a link is chosen.
- The live College-Town Home Sales site could not be reached from the agent's environment, so the screenshots were taken from a local clone of that repository. The OpenStreetMap map tiles could not be loaded either, so the map screenshots show the city circles without the street map; the caption says so. These two screenshots should be retaken once tiles can load.
- The first screenshots included the sticky section bar in the middle of the picture. It was hidden for the final screenshots, and the Explore screenshot was cropped to the filters, map and key numbers.
- The README of the College-Town Home Sales repository says the numbers were checked independently; the word "pandas" appears in that repository's `AGENT_LOG.md`, not in its README. The page uses the wording from the prompt.
- Added space between the Skills and Languages headings in the About section.
