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

## 2026-12-12 — Round 2: three new work items and housekeeping

**Asked**

Start from the latest `main` on a new branch, and do the following. Summary of the prompt:

0. Housekeeping: delete the `v/` folder, keep test screenshots outside the repository and add that rule to `AGENTS.md`, and merge `origin/assets-round-2` (screenshots I prepared) into the branch so the history shows where the images came from. All sales figures in the Pfizer and DTP images are simulated, and the novel library images use sample books.
1. College-Town Home Sales page: replace the two Explore screenshots that have no street map with `explore-map-live.webp`, optionally use the other live-site images, delete unused images, and remove the caption about missing map tiles.
2. New work item, `work/pfizer-daily-sales-report.html`: Daily Sales Report Automation at Pfizer China, from the facts I gave (the problem, what I built, the result), with a clear note near the top that all figures and files are simulated, and captions for the six images.
3. New work item, `work/dtp-weekly-report.html`: Lorbrena DTP Weekly Report Automation, from the facts I gave, with the two screenshots of the original tool (version r21) run again on simulated input files.
4. New work item, `work/novel-library-extension.html`: Baihua Novel Library, a Chrome Extension, from the facts I gave, with the two sample-book screenshots.
5. Home page: add the three new items as cards after College-Town Home Sales, in the given order, each with an image, a one-line description and two or three tags.
6. Checks before the pull request: every page at 375, 768 and 1280 px, no sideways scrolling, no console errors, every link and image working, phone menu working; proofread the new pages and check each number against the facts; do not commit the screenshots.

**Agent produced**

- Branch `claude/round-2-work-items` from the latest `main`, with `origin/assets-round-2` merged in (its commit is in the history).
- Removed the `v/` folder. The folder had been committed by mistake in round 1. Added the rule to `AGENTS.md` that test screenshots stay outside the repository.
- College-Town Home Sales page: now uses the three live-site images (`top-live.webp`, `q4-chart-live.webp`, `explore-map-live.webp`). The four older screenshots were deleted, and the caption about the missing street map was removed. The 375 px screenshot was dropped along with the old Explore images.
- Three new work pages, each with a "More work" list that links to the other pages. The Pfizer page and the DTP page both state near the top that the data is simulated; the novel library page states that the books are samples.
- Home page: three new cards in the requested order. Card images are cropped to one shape (16:9) so the cards line up.
- New styles in `css/site.css` for the notes, bullet lists, "More work" lists and uniform card images.

**Checked or changed**

- All five pages were opened in headless Chromium at 375, 768 and 1280 px: no sideways scrolling, no console errors, no failed requests, every internal link and anchor resolves, every image loads with alt text, width and height, and all text is `#111` or the green link color. The phone menu opens, and closes with the button, the Escape key and after a link is chosen. The test screenshots were saved outside the repository, except for one test run that wrote them into a `v/` folder by mistake and was committed; that folder was removed in the next commit, so the final branch does not contain it, but the branch history does.
- I read the text of the three new pages again and compared every number with the facts in the prompt (2 hours, 2 days, about 50 hours a month, 3 sales groups, 12 regions, 16 pages, 17 slides, 24 days, 1 pm, 15 MB). I changed British spellings to American spellings to match the rest of the site, and removed a sentence from a DTP caption that was not in the facts (about the export buttons being off).
- The image `01-background.webp` says "sales operations intern", while the page says Business Analyst Intern, as in the facts. The image was not changed. It should be checked and, if needed, replaced.
- Image `06-check-table.webp` names the sales system "Spider". The page calls it "the sales system", as in the facts.
- The first DTP screenshots showed a few Chinese labels in the tool's run-flow steps, so the page did not call the interface fully English (see the follow-up below).

**Follow-up in the same round**

- I pushed a new commit (`8cee83e`) to `assets-round-2` that replaces four images with English versions under the same file names (two for the DTP page, two for the novel library page). The agent merged `origin/assets-round-2` again to use them.
- Novel library page: the note about the interface now sits next to the screenshots: "Screenshots show the interface translated into English, with sample book titles. The original interface is in Chinese." The Chinese name appears once, next to the English name, and the image descriptions were updated for the English interface.
- DTP page: the screenshot note now says that a few labels that the tool shows only in Chinese were translated into English for these screenshots.
- Home page: the alt text of the novel library card was updated. All pages were checked again at 375, 768 and 1280 px with no problems.

## 2026-12-13 — Round 3: Becker's Healthcare work item

**Asked**

Start from the latest `main` on a new branch, merge `origin/assets-round-3` (the full poster, 1600 x 2400, and its top part for the card), and add one new work item. Summary of the prompt:

- New page `work/beckers-executive-contacts.html`: Keeping Executive Healthcare Contacts Current (Becker's Healthcare), a Chicago LEAD student project with Northwestern FORGE, Fall 2026. Only the facts I gave: the team, the client and the poster session; the problem; the four-step agentic workflow; the key finding that full automation was not the right answer; what we tested (without restating the poster's numbers); my part (the Business Priorities and Validation workstream, the Snowflake SQL queries written with Jiayi Zheng, and the final version 4 evidence rules run with Firecrawl); and the current state from the poster.
- Show the full poster on the page with my note next to it, and make it open at full size when clicked or tapped, because its text is small. Credit the team and the client on the page.
- Home page: add the item as a card after the Pfizer and DTP items and before Baihua Novel Library, using the top part of the poster. Add it to the "More work" lists on the other work pages.
- Same checks as before (375, 768 and 1280 px; no sideways scrolling; no console errors; links and images work; phone menu), with test screenshots kept outside the repository. Then add today's log entry and open a pull request into `main`.

**Agent produced**

- Branch `claude/round-3-beckers` from the latest `main`, with `origin/assets-round-3` merged in (its commit is in the history).
- `work/beckers-executive-contacts.html`: the context and credits, the problem, the four steps, the key finding, what we tested, my part, the current state, and the full poster. The poster image is a link to the image file, and the caption also has a text link to it.
- Home page: a new card after DTP and before Baihua Novel Library. The "More work" lists on the four other work pages now include the new page.
- `css/site.css`: styles for the poster, a little more space under the tags on work pages, and a wider heading limit so long titles wrap less.

**Checked or changed**

- All six pages were opened in headless Chromium at 375, 768 and 1280 px: no sideways scrolling, no console errors, no failed requests, every link and image works, all text is `#111` or the green link color, and the phone menu opens and closes. Clicking or tapping the poster opens the full-size image at both phone and desktop width. The test screenshots were kept outside the repository.
- I compared the text of the page with the facts in the prompt and with the poster. The text does not restate the poster's evaluation numbers; the only numbers are the ones given for the current state (60 executives, 3 tools), the 2 sources rule, and the version 4 rules.
- The card image is cropped to the card's shape, so the right-hand logo is partly cut off on the home page. The full poster on the work page is not cropped.
- Fixed the intro paragraph that sat too close to the tags, and the heading that wrapped to four lines.

## 2026-12-13 — Round 4: Schneider Electric research item and a card fix

**Asked**

Start from the latest `main` on a new branch, and do the following. Summary of the prompt:

- Small fix: crop the Becker's card image on the home page so both logos show.
- New work item, `work/schneider-healthcare-research.html`: Powering Medical Labs and Infectious-Disease Hospitals in China, industry research from my Schneider Electric (China) internship. A text page with two tables and one chart, written from the text I supplied (the agent could fix grammar and layout, but had to keep every fact and number exactly as written and add nothing). It has an eyebrow line, a subtitle, three tags, a note near the top about the sources, the sections "Why this research", the four numbered sections (the industry chain, why labs need such reliable power, market size and policy drivers, infectious-disease hospitals vs specialty disease-prevention institutes), and "What I took from it".
- The chart: a bar chart of the China ICL routine market, drawn as inline SVG from my numbers, with a value label on each bar, the 2025 bar visibly different and labelled as a forecast, the sources line under it, and a text alternative for screen readers.
- Home page: a card after Baihua Novel Library, with an image made by rendering the chart (or the top of the page) in headless Chromium and saving it under `images/schneider-healthcare-research/`. Add the item to the "More work" lists on the other work pages.
- Same checks as before (375, 768 and 1280 px; no sideways scrolling, especially for the two tables and the chart; no console errors; links and images work; phone menu), with test screenshots kept outside the repository. Then add today's log entry and open a pull request into `main`.

**Agent produced**

- Card fix: a new image, `images/beckers-executive-contacts/beckers-card.webp`, cropped to the card's 16:9 shape from the top of the full poster, so both logos and the title show. The old top crop of the poster, `beckers-poster-top.webp`, is no longer used on the site, so it was deleted.
- `work/schneider-healthcare-research.html` with all the text from the prompt, two comparison tables, and the bar chart as inline SVG. The chart has a value on every bar, an outlined 2025 bar labelled "(forecast)", the sources line, and a hidden table with the same numbers for screen readers.
- Tables: on wide screens they have columns. On phones each row turns into a stacked block, with the column name above each value, so nothing scrolls sideways.
- Home page: a new card after Baihua Novel Library, with a rendered image of the chart (`images/schneider-healthcare-research/icl-market-chart.webp`). The "More work" lists on all other work pages now include the new page.
- `css/site.css`: styles for the tables, the chart and screen-reader-only text.

**Checked or changed**

- All seven pages were opened in headless Chromium at 375, 768 and 1280 px: no sideways scrolling (including the tables and the chart), no console errors, no failed requests, every link and image works, all text is `#111` or the green link color, and the phone menu opens and closes. I looked at the new page at phone and desktop width. The test screenshots were kept outside the repository.
- I read the new page against the prompt and kept the facts, numbers, names and standards as written. Layout changes only: the numbered sections, bullet lists, and splitting the biosafety levels P1 and P2, P3 and P4 into a short list.
- The 2025 bar is outlined with a dashed line and labelled "(forecast)", so it does not rely on color alone.
- One item to double-check in the source text: the "1+5+N" layout is described as one national center and regional centers covering seven regions. The page keeps it exactly as written.

## 2026-12-13 — Round 5: vaccine market model, Excel file and calculator

**Asked**

Start from the latest `main` on a new branch and merge `origin/assets-round-5` (it adds `data/vaccine-model-inputs.csv`). Summary of the prompt:

- A new work item that rebuilds, with simulated numbers, a vaccine market-sizing method from my BenHealth (Shanghai) Medical Consulting internship. Every number is made up; no real market figures, client names or report names.
- The method in five steps: base-year doses for 2024; doses for 2025 to 2030 from each vaccine's own growth rate; value as doses times price, with an optional annual price change for Class I and Class II (default 0%); grouping into Class I (government-funded) and Class II (self-paid); and the results (total value, year-on-year growth, CAGR 2024 to 2030, class shares, and the value in EUR at 7.8 RMB per EUR).
- With the defaults, the results must be RMB 36,540 million in 2024 and RMB 44,533 million in 2030, CAGR 3.35%, Class II share 90.8% and 93.5%, Class I CAGR −2.54%, Class II CAGR 3.86%, and 473.0 million doses in 2024.
- An Excel file, `files/vaccine-market-model-simulated.xlsx`, built with openpyxl and real formulas, with the sheets Read me, Inputs, Volume, Value and Summary (with a stacked column chart). Input cells in blue, everything else black, no grey text. Recalculate it and confirm the default results.
- A page, `work/vaccine-market-model.html`, with the given title, eyebrow, tags and note box; "My part" with one sentence only; the five steps in plain words; an interactive calculator that reads the CSV and uses the same formulas as the Excel file (growth adjustment, price change for each class, RMB or EUR with an exchange rate, results that update at once, a labeled stacked bar chart in inline SVG, a table by vaccine, polite announcements for screen readers, labeled controls and a Reset button); and a download link for the Excel file with its size.
- A home card after the Schneider item, with an image rendered from the calculator's chart in headless Chromium, and the item added to the "More work" lists.
- The usual checks at 375, 768 and 1280 px, and at least three non-default settings in the page compared with the same calculation in Python. Then today's log entry and a pull request into `main`.

**Agent produced**

- `files/vaccine-market-model-simulated.xlsx` (23 KB) with the five sheets and live formulas: Volume and Value refer to Inputs, class rows use SUMIF, and Value has year-on-year growth, CAGR, class shares and the EUR total. Number formats, frozen header rows and column widths are set. The file was recalculated in LibreOffice so that it opens with values already filled in; the formulas are kept.
- `work/vaccine-market-model.html` with all the required sections, and `js/vaccine-model.js`, which reads `data/vaccine-model-inputs.csv` and computes everything in the browser. The stacked bar chart is inline SVG with a value at the end of each bar and a hidden table with the same numbers; the by-vaccine table also shows the Class I, Class II and total rows. Result changes are announced in a polite live region.
- `css/site.css`: styles for the calculator, the by-vaccine table and the download block.
- Home page: a new card after the Schneider item, with `images/vaccine-market-model/calculator-chart.webp`, rendered from the calculator's own chart at its default settings. The "More work" lists on all other work pages include the new page.

**Checked or changed**

- A Python version of the method gives all the required default results: 36,540 and 44,533 million RMB, CAGR 3.35%, Class II share 90.8% and 93.5%, Class I CAGR −2.54%, Class II CAGR 3.86%, and 473.0 million doses.
- The recalculated Excel file has no formula errors on any sheet and matches the required default results. Two non-default input sets also matched Python.
- The page was tested at the defaults and at five non-default settings (including negative and positive growth adjustments, price changes for each class, and EUR with exchange rates 7.5 and 8.2). For each, 39 values were compared with Python (the result tiles, all 14 vaccine values for 2024 and 2030, the class and total rows and their CAGRs), with no mismatches. Reset returns to the defaults.
- All eight pages were opened in headless Chromium at 375, 768 and 1280 px: no sideways scrolling (including the calculator, chart and table), no console errors, no failed requests, every link and image works, all text is `#111` or the green link color, and the phone menu opens and closes. The Excel and CSV downloads return successfully. The test screenshots were kept outside the repository.
- One addition beyond the listed assumptions: the Inputs sheet has an extra "volume growth adjustment" cell (default 0), so that the Excel file and the calculator have the same controls. At the default it changes nothing.
- The external links and the Inter font could not be tested from this environment.

## 2026-12-13 — Round 6: machine translation research item (the eighth and last)

**Asked**

Start from the latest `main` on a new branch and merge `assets-round-6` (it adds the English project poster and the card image). Summary of the prompt:

- A new work item, `work/machine-translation-research.html`: Machine Translation of Financial Texts: A Research Project and Paper. The page content came from text I supplied (the agent could fix grammar and layout, but had to keep every fact, name and date exactly as written and add nothing). Chinese words go in `lang="zh"` spans. No link, DOI or download for the paper, because it is not online.
- Sections: the project, the two published papers, my paper (what it covers, what we compared, what we looked at, an example, findings), the project poster, and credits.
- The poster shown like the Becker's one: a figure that links to the full-size image, a caption that says to click or tap it, the given note above it and the given alt text.
- Home page: a card after the vaccine model item, with the supplied card image and alt text. The page is added to the "More work" lists on all other work pages, and the other pages to its list.
- The usual checks at 375, 768 and 1280 px, plus checking that the Chinese characters display. Then today's log entry and a pull request into `main`.

**Agent produced**

- `work/machine-translation-research.html` with the sections above. The Chinese title, journal names and example terms are in `lang="zh"` spans. There is no link to the paper.
- The poster figure links to `images/machine-translation-research/project-poster-en.webp` with width and height set (1600 x 2588).
- Home page: a new card after the vaccine model item, using `project-card.webp`. The "More work" lists on all other work pages include the new page.

**Checked or changed**

- All nine pages were opened in headless Chromium at 375, 768 and 1280 px: no sideways scrolling, no console errors, no failed requests, every link and image works, all text is `#111` or the green link color, and the phone menu opens and closes. I looked at the new page at phone width, and the Chinese characters display. The test screenshots were kept outside the repository.
- I compared the page text with the prompt. Layout changes only: headings for the parts of my paper, bullet lists, and curly quotation marks. Journal names are in italics.
- The external links and the Inter font could not be tested from this environment.

## 2026-12-13 — Round 7: graduation date fix

**Asked**

Start from the latest `main` on a new branch. In the About section of `index.html`, change "with an expected graduation in January 2028" to "with an expected graduation in December 2027", and change nothing else. Check the home page at 375 and 1280 px, add a short log entry and open a pull request into `main`.

**Agent produced**

- One word change in the About paragraph of `index.html`: the expected graduation is now December 2027. No other file was changed except this log.

**Checked or changed**

- I searched the site's HTML and the README for other mentions of the old date and found none.
- The home page was opened in headless Chromium at 375 and 1280 px: no sideways scrolling and no console errors, and the About paragraph shows the new date. Test screenshots were kept outside the repository.

## 2026-12-13 — Round 8: Work section split into two groups

**Asked**

Start from the latest `main` on a new branch. On the home page, keep the "Work" heading and split the cards into two groups with their own subheadings (h3, with card titles one level below) and a short intro line each: "Internship work" (Daily Sales Report Automation at Pfizer China; Lorbrena DTP Weekly Report Automation; Powering Medical Labs and Infectious-Disease Hospitals in China; Sizing China's Vaccine Market) and "Projects" (College-Town Home Sales; Keeping Executive Healthcare Contacts Current; Machine Translation of Financial Texts; Baihua Novel Library). Keep the card text, images and tags; make the groups easy to tell apart without grey text; give the groups the ids `internship-work` and `projects`. On every work page, split the "More work" list the same way under two small labels, leaving out the page itself. Same checks as before, including heading order. Then a log entry and a pull request into `main`.

**Agent produced**

- `index.html`: two groups inside the Work section, each with an h3 subheading, its intro line and its own card grid, in the requested order. The card titles are now h4. The card text, images and tags are unchanged.
- `work/*.html`: the "More work" list on all eight work pages is split under the labels "Internship work" and "Projects" (h3), in the same order, without the page itself.
- `css/site.css`: spacing and size for the group headings, the h4 card titles with the same look as before, and the "More work" labels. All text stays `#111`.

**Checked or changed**

- All nine pages were opened in headless Chromium at 375, 768 and 1280 px: no sideways scrolling, no console errors, no failed requests, every link and image works, all text is `#111` or the green link color, and the phone menu opens and closes. The heading order has no skipped levels on any page, and each page has one h1. The test screenshots were kept outside the repository.
- On wide screens the four internship cards wrap as three plus one, because the grid fits three cards in a row. I left this as it is.
- Follow-up in the same round: at my request, both groups are now 2 × 2 (two cards per row) from 640 px wide upward, including at 768 and 1280 px, so neither group ends with a single card on its own row. On phones there is still one card per row. This replaced the three plus one wrap noted above. I re-ran all the checks (all nine pages at 375, 768 and 1280 px): no sideways scrolling, no console errors, links, images and the phone menu work, and the heading order has no skipped levels.

## 2026-12-13 — Round 9: a third group, an even layout and a cache fix

**Asked**

Start from the latest `main` on a new branch. (1) Move Baihua Novel Library out of Projects into a new third group, "Personal tools" (id `personal-tools`, intro "Small tools I built for my own use."), and split the "More work" lists on every work page into the same three groups. (2) Replace the card grid with one item per row in every group: on wide screens the image on the left (about 40% of the width, the same size in every row) and the text on the right, top-aligned; on phones the image on top. (3) One consistent vertical rhythm, a larger equal space before each group heading with a thin divider above the second and third, clear space after the tags, and no grey text. (4) Add a version query to every stylesheet and script link, and note in `AGENTS.md` that it must be raised when a CSS or JS file changes. Same checks as before, then a log entry and a pull request into `main`.

**Agent produced**

- `index.html`: three groups (Internship work with 4 items, Projects with 3, Personal tools with 1). The card text, images and tags are unchanged.
- `css/site.css`: the card grid is replaced by one item per row. From 48 em (768 px) upward, the image takes 40% of the width on the left and the title, description and tags sit on the right, top-aligned. Below that, the image is on top. The gap between rows is the same in every group, each group after the first has a larger space and a thin divider above its heading, and the tags have clear space below.
- `work/*.html`: "More work" is split into the same three groups, in the same order, without the page itself (a group with no other page is left out).
- Cache fix: all stylesheet and script links on all nine pages now end in `?v=9` (including `js/vaccine-model.js`). `AGENTS.md` has a new rule to raise the number on every page whenever a CSS or JS file changes.

**Checked or changed**

- All nine pages were opened in headless Chromium at 375, 768 and 1280 px: no sideways scrolling, no console errors, no failed requests, every link and image works, all text is `#111` or the green link color, the phone menu opens and closes, and the heading order has no skipped levels. The test screenshots were kept outside the repository.
- I measured the home page at all three widths: every card image has the same size, and the space between rows inside a group is 56 px everywhere. I looked at the group transitions on a phone and on a desktop.
- The divider is a thin light green-grey line, not text, so the no-grey-text rule is not affected.

## 2026-12-13 — Round 10: group intro lines use the full width

**Asked**

Start from the latest `main` on a new branch. Remove `max-width: var(--prose)` from `.group-intro` only, so the three group intro lines on the home page can use the full content width and do not wrap early on wide screens. Leave body paragraphs as they are. Raise the version query on all pages to `?v=10`. Check the home page at 375, 768 and 1280 px (at 1280 px each intro should fit on one line), add a log entry and open a pull request into `main`.

**Agent produced**

- `css/site.css`: `.group-intro` no longer has a maximum width. No other rule changed.
- Every stylesheet and script link on all nine pages now ends in `?v=10`, and the example in `AGENTS.md` shows `?v=10`.

**Checked or changed**

- At 1280 px all three intro lines fit on one line. At 768 px the first intro takes two lines and the other two take one; at 375 px they take three, two and one. The introduction paragraph under the name is unchanged.
- All nine pages were opened in headless Chromium at 375, 768 and 1280 px: no sideways scrolling, no console errors, no failed requests, every link and image works, the phone menu opens and closes, and the heading order has no skipped levels. The test screenshots were kept outside the repository.

## 2026-12-13 — Round 11: text as wide as the images, on every page

**Asked**

Start from the latest `main` on a new branch. Text on the work pages stopped at 40rem while the screenshots used the full content width. Make every text block use the same full content width as the images, on all nine pages: `.prose` paragraphs and lists, the home page introduction, the About text, `figcaption`, `.note`, `.chart-source`, `.vm-note`, any other text block and the work page h1 (remove `max-width: 26ch`). Tables, the posters and the Schneider chart should also use the full width. Search the CSS, HTML and JavaScript for any other width limits on text and remove them. Keep phones as they are. Raise the version query to `?v=11`. Check every page at 1280 px for shared left and right edges, and at 375 and 768 px for the usual checks. Then a log entry and a pull request into `main`.

**Agent produced**

- `css/site.css`: removed the width limits on `.prose`, `figcaption`, `.note`, `.chart-source`, `.vm-note`, the work page h1 (26ch), `.poster` (52rem), `.compare` and `.vtable` (56rem) and `.chart svg` (32rem), and deleted the now unused `--prose` variable. The screenshots on the College-Town page are narrower than the content width as files, so figure images now fill the width (`width: 100%`).
- I searched all HTML files and the JavaScript for inline styles or other width limits on text and found none. The only remaining `max-width` rules are the 984 px content column, `img { max-width: 100% }` and the phone breakpoints.
- Every stylesheet and script link on all nine pages now ends in `?v=11`, and the example in `AGENTS.md` shows `?v=11`.

**Checked or changed**

- At 1280 px I measured the left and right edges of every paragraph, caption, note, heading, image, table, poster and chart on all nine pages: they share the same edges (148 and 1132 px), and no wrapped text block ends well before the right edge. The only exceptions are by design: the home card images (40% column) and the cells and tiles inside tables and the calculator grid.
- The home page About section keeps its two-column block (Experience on the left, Skills and Languages on the right) under the full-width paragraph. The block itself spans the full content width.
- All nine pages were opened at 375, 768 and 1280 px: no sideways scrolling, no console errors, no failed requests, every link and image works, the phone menu opens and closes, and the heading order has no skipped levels. The test screenshots were kept outside the repository.
- At full width the Schneider chart is very large, with oversized labels, because the chart scales with its width.
- Follow-up in the same round, at my request: (1) The Schneider chart is redrawn for the full width instead of scaled up. A new wide layout (viewBox 984 × 380, bars spread across the width) is used from 768 px wide upward, so at 1280 px it is 380 px tall and its text is 17 px. Below 768 px the earlier compact chart is used (at most 360 px wide, text 12 to 14 px at 375 px). The numbers, the dashed forecast bar, the "(forecast)" label and the screen-reader table are unchanged. At exactly 768 px the wide chart's text is about 12.6 px. (2) In About, Experience now has the full content width, one item per row with the job title and then the organization and dates on one line (on phones the dates may wrap), and Skills and Languages sit below it side by side from 640 px wide upward. The version query is now `?v=12` on all pages. I re-ran all checks on all nine pages at 375, 768 and 1280 px: no sideways scrolling, no console errors, links, images and the phone menu work, no skipped heading levels, and text blocks and images still share the same edges.

## 2026-12-13 — Round 12: rework of the two Pfizer pages and a new caption style

**Asked**

Start from the latest `main` on a new branch and merge `assets-round-12` (the DTP demo video and its poster, new DTP and Pfizer screenshots). Summary of the prompt:

- Captions on every page: smaller (about 0.875rem), light (weight 300), italic, still solid `#111`; load Inter light and italic in the Google Fonts link on every page.
- A reusable video block (a figure with a native `<video controls preload="metadata" playsinline>`, the poster, width and height, a caption and a "Download the video (MP4)" link) that fills the content width, keeps 16:9 and works on phones.
- DTP page: a new note, a "Watch the demo" section after "About the tool", and a numbered "How it works" walkthrough with three steps, each with its image, caption and alt text; the two old screenshots removed and deleted; "What it does", "The key rule" and "How it was delivered" kept; the home card image changed to `report-page-example.webp`.
- Daily report page: a new note; the new pivot image; a numbered "How it works" walkthrough with four steps (five images); the three "I added / I maintain / I made" bullets replaced by a "Keeping it reliable" section with three points; the new result image; the unused old image files deleted; the home card image changed to `report-page-franchise.webp`; room left for a demo video in the next round.
- Version query `?v=13` on all pages, the usual checks including that the video loads and plays, then a log entry and a pull request into `main`.

**Agent produced**

- `css/site.css`: figure captions are 0.875rem, weight 300, italic, in `#111`. New styles for the numbered walkthrough (a number badge in front of each step, images at the full content width) and for the video block (full width, 16:9, rounded border, download link below).
- The Google Fonts link on all nine pages now also loads Inter light and the italics.
- `work/dtp-weekly-report.html`: the new note, the "Watch the demo" section with the video block (`videos/dtp-weekly-report-demo.mp4`, poster `video-poster.webp`), and the three-step "How it works" walkthrough with the requested text, captions and alt text. The two old r21 screenshots are gone from the page and deleted.
- `work/pfizer-daily-sales-report.html`: the new note, the new pivot and result images, the four-step "How it works" walkthrough inside "What I built", and the "Keeping it reliable" section. The five old stills (02, 04, 05, 06, 07) are deleted; `01-background.webp` is still used.
- `index.html`: the two cards use the new images and alt text.
- Every stylesheet and script link ends in `?v=13`, and `AGENTS.md` shows `?v=13`.
- Nothing visible was added for the next video on the daily report page; the new walkthrough section simply has no gaps in it that need rebuilding.

**Checked or changed**

- All nine pages were opened in headless Chromium at 375, 768 and 1280 px: no sideways scrolling, no console errors, no failed requests, every link and image works, the phone menu opens and closes, the heading order has no skipped levels, and at 1280 px all text blocks and images share the same left and right edges.
- The video was tested through a server that supports range requests: at all three widths it loads its metadata (57.7 s), keeps a 16:9 shape (335 × 188, 728 × 410 and 984 × 554 px), and plays. The poster shows before play and the download link works.
- The test screenshots were kept outside the repository.
- Google Fonts cannot be reached from this environment, so the light and italic Inter files could not be loaded here; the captions were checked with the fallback font.

## 2026-12-13 — Round 13: demo video on the daily report page

**Asked**

Start from the latest `main` on a new branch and merge `assets-round-13` (it adds `videos/daily-sales-report-demo.mp4`, 4 min 34 s with voice, 27 MB, and `images/pfizer-daily-report/video-poster.webp`). On `work/pfizer-daily-sales-report.html`: replace the note box with the given text; add a "Watch the demo" section between the note box and "The problem" using the same video block as on the DTP page, with the given caption and the download link "Download the video (MP4, 27 MB)"; change nothing else. Keep the version query at `?v=13` unless CSS or JS changes. Check the page at 375, 768 and 1280 px (the video loads and plays with sound controls, no sideways scrolling, no console errors), keep test screenshots outside the repository, add a log entry and open a pull request into `main`.

**Agent produced**

- `work/pfizer-daily-sales-report.html`: the new note box text and the "Watch the demo" section with the existing video block (poster `video-poster.webp`, width 1920 and height 1080, the given caption and download link). Nothing else on the page changed. No CSS or JavaScript file changed, so the version query stays at `?v=13`.
- The merged branch added the video and the poster image.

**Checked or changed**

- The video file is 27,126,503 bytes, so "27 MB" is correct. It has an H.264 video track at 1920 x 1080 and an AAC audio track, and it is 274 seconds long.
- At 375, 768 and 1280 px the video loads its metadata, keeps a 16:9 shape, has an audio track, is not muted, shows the browser's controls including the volume control, and plays.
- All nine pages were checked at 375, 768 and 1280 px: no sideways scrolling, no console errors, no failed requests, every link and image works, the phone menu opens and closes, the heading order has no skipped levels, and at 1280 px all text and images share the same edges.
- My page check first reported one image as not loaded on this page at 768 and 1280 px. The cause was the test, not the page: it scrolled back to the top before the last lazy-loaded images had finished loading. With a short pause at the bottom of the page, all images load at all three widths. I changed the test script to pause, and the test screenshots were kept outside the repository.
- The 27 MB video downloads only when a visitor presses play or the download link (the page loads just the video's metadata first).

## 2026-12-13 — Round 14: text and spacing fixes on the two Pfizer pages

**Asked**

Start from the latest `main` on a new branch. (1) Daily report page: replace the note box with the given text. (2) DTP page: replace the note box and the subtitle with the given texts, and make "About the tool" explain DTP, TTH and the weekly report first, then keep the sentence that this was my second tool, built with Codex. (3) On both pages remove the "Download the video" link, and make the space after a video block the same as after any other figure; check that all section gaps on the two pages look even. If CSS changes, raise the version query to `?v=14`. Check both pages at 375, 768 and 1280 px (videos still play, no sideways scrolling, no console errors), add a log entry and open a pull request into `main`.

**Agent produced**

- `work/pfizer-daily-sales-report.html`: the new note text, and the download link removed.
- `work/dtp-weekly-report.html`: the new note text, the new subtitle, "About the tool" rewritten as two paragraphs (the terms first, in the requested order, then "This was my second tool during the same Pfizer (China) internship, built with Codex."), and the download link removed.
- `css/site.css`: the unused rule for the download link is deleted. The extra space after the video came from the link's paragraph on top of the figure's own bottom margin. After the link was removed, the video gap matched the other figures, but the gaps between sections still varied (80, 104 or 112 px depending on what ended the previous section), so I added a rule that the last item in a section adds no bottom margin. All gaps between sections on the work pages are now 64 px.
- The version query is `?v=14` on all pages, and `AGENTS.md` shows `?v=14`.

**Checked or changed**

- I measured the gap before every section heading on all eight work pages at 375 and 1280 px: all are 64 px, including the two Pfizer pages (the gap after the video block is the same as every other).
- Both videos still load and play at 375 and 1280 px, and the 768 px layout was checked for overflow.
- All nine pages were checked at 375, 768 and 1280 px: no sideways scrolling, no console errors, no failed requests, every link and image works, the phone menu opens and closes, the heading order has no skipped levels, and at 1280 px all text and images share the same edges. The test screenshots were kept outside the repository.
- The CSS change applies to all work pages, so the gaps between sections are now even on every work page, not only on the two Pfizer pages.

## 2026-12-13 — Round 15: new DTP demo video, and the Windows .exe made clear

**Asked**

Start from the latest `main` on a new branch and merge `origin/assets-round-15`, which replaces `videos/dtp-weekly-report-demo.mp4` (now a 3:23 walkthrough with voice, 8.8 MB) and `images/dtp-weekly-report/video-poster.webp`; these two files must not be edited. On the DTP page: a new video caption, the video fallback text reduced to "Your browser cannot play this video.", a new meta description, a new first sentence in "What it does", and "How it was delivered" moved right after "What it does", renamed "Packaged as a Windows .exe", with two new paragraphs; and the stray "</p>" line after the note removed. On the daily report page: the same fallback text and the same stray line removed. No CSS or JavaScript change, so the version query stays at `?v=14`. Check both pages at 375 and 1280 px, add a log entry and open a pull request into `main`.

**Agent produced**

- The merged branch replaced the DTP video (8,765,935 bytes, 1920 x 1080, 202.6 s with an audio track) and its poster (1600 x 900). I did not edit either file.
- `work/dtp-weekly-report.html`: the new figcaption, the shorter fallback text, the new meta description, the new first sentence of "What it does" (the rest of the paragraph is unchanged), the section moved right after "What it does" with the heading "Packaged as a Windows .exe" and the two new paragraphs (with `&rsquo;` and `&ldquo;`/`&rdquo;` entities), and the stray line removed. The page order is now: About the tool, Watch the demo, What it does, Packaged as a Windows .exe, How it works, The key rule.
- `work/pfizer-daily-sales-report.html`: the shorter fallback text, and the stray line removed.
- No CSS or JavaScript changed, so the version query stays `?v=14`.

**Checked or changed**

- Both videos load and play at 375, 768 and 1280 px, keep a 16:9 shape, and have controls and sound. The new DTP video reports a duration of 202.7 s.
- All nine pages were checked at 375, 768 and 1280 px: no sideways scrolling, no console errors, no failed requests, every link and image works, the phone menu opens and closes, the heading order has no skipped levels, and at 1280 px text and images share the same edges. The gaps between sections on both pages are all 64 px, including the moved section. The test screenshots were kept outside the repository.
- The stray "</p>" line was a leftover from my round 14 edit of the note box; it is now removed from both pages, and no other page has one.

## 2026-12-13 — Round 16: updated DTP demo video

**Asked**

Start from the latest `main` on a new branch and merge `origin/assets-round-16`, which replaces `videos/dtp-weekly-report-demo.mp4` (now 3:56, 12.7 MB) with a version that also shows the think-cell datasheet steps; the poster stays the same, and the video file must not be edited. On the DTP page, replace the video figcaption with the given text. No CSS or JavaScript change, so the version query stays `?v=14`. Check the page at 375 and 1280 px, add a log entry and open a pull request into `main`.

**Agent produced**

- The merged branch replaced the video (12,713,829 bytes, 1920 x 1080, 235.8 s with an audio track). I did not edit it, and the poster is unchanged.
- `work/dtp-weekly-report.html`: the new figcaption ("... the weekly routine by hand in Excel and think-cell ..."). Nothing else changed.

**Checked or changed**

- The video loads and plays at 375, 768 and 1280 px, keeps a 16:9 shape, has controls and sound, and reports a duration of 235.8 s.
- All nine pages were checked at 375, 768 and 1280 px: no sideways scrolling, no console errors, no failed requests, every link and image works, and the phone menu opens and closes. The gaps between sections on the DTP page are still all 64 px. The test screenshots were kept outside the repository.

## 2026-12-13 — Round 17: updated DTP demo video, again

**Asked**

Start from the latest `main` on a new branch and merge `origin/assets-round-17`, which replaces `videos/dtp-weekly-report-demo.mp4` (now 5:01, 18.4 MB). The new version adds the Excel steps of the manual routine (pivot table, daily trend running totals, the VLOOKUP sheet, the TTH sheet) and shows all three think-cell datasheets being updated. The video file must not be edited, and the poster and the caption stay as they are. No HTML, CSS or JavaScript change. Check the DTP page at 375 and 1280 px (the video loads and plays to the end, no console errors), add a log entry and open a pull request into `main`.

**Agent produced**

- The merged branch replaced the video: 18,448,658 bytes, 1920 x 1080, 301.3 s of video with 301.4 s of audio. I did not edit it. No HTML, CSS or JavaScript changed, and the poster and caption are as before.

**Checked or changed**

- The whole file decodes without errors (checked with ffmpeg).
- On the DTP page at 375 and 1280 px, the video loads its metadata (301.4 s), keeps a 16:9 shape, plays from the start, and plays through to the end (it reached the "ended" event from 4 seconds before the end). There were no console errors and no sideways scrolling. At 768 px it also loads and plays.
- All nine pages were checked at 375, 768 and 1280 px: no sideways scrolling, no console errors, no failed requests, every link and image works, and the phone menu opens and closes. The test screenshots were kept outside the repository.
- I did not play all 5 minutes in real time; I tested the start, and the last seconds through the end event.

## 2026-12-13 — Round 18: DTP demo video with its own color

**Asked**

Start from the latest `main` on a new branch and merge `origin/assets-round-18`, which replaces `videos/dtp-weekly-report-demo.mp4` (now 5:05, 18.4 MB) and `images/dtp-weekly-report/video-poster.webp`. In the new version, the scenes drawn for the video (title card, chapter labels, diagrams, result page) use a green accent, so it looks different from the daily report video; the screen recordings of the tool itself are unchanged. Neither file may be edited. No HTML, CSS or JavaScript change, and the caption stays. Check the DTP page at 375 and 1280 px (the new poster shows, the video loads and plays to the end, no console errors), add a log entry and open a pull request into `main`.

**Agent produced**

- The merged branch replaced the video (18,391,375 bytes, 1920 x 1080, 304.5 s with an audio track) and the poster (1600 x 900, 33,044 bytes). I did not edit either file. No HTML, CSS or JavaScript changed, and the caption is as before.

**Checked or changed**

- The whole video file decodes without errors (checked with ffmpeg).
- On the DTP page at 375 and 1280 px, the new poster shows before play (the title card with the green accent line), and the video loads its metadata (the player shows 5:04, the file is 304.5 s), keeps a 16:9 shape, plays from the start, and plays through to the end (it reached the "ended" event from 4 seconds before the end). There were no console errors and no sideways scrolling. At 768 px it also loads and plays.
- All nine pages were checked at 375, 768 and 1280 px: no sideways scrolling, no console errors, no failed requests, every link and image works, and the phone menu opens and closes. The test screenshots were kept outside the repository.
- I did not play all 5 minutes in real time; I tested the start, and the last seconds through the end event.

## 2026-12-13 — Round 19: the previous DTP demo video put back

**Asked**

Start from the latest `main` on a new branch and merge `origin/assets-round-19`, which restores `videos/dtp-weekly-report-demo.mp4` (5:01, 18.4 MB, the version from round 17) and `images/dtp-weekly-report/video-poster.webp` (the poster from round 17), because we decided against the green accent. Neither file may be edited. No HTML, CSS or JavaScript change, and the caption stays. Check the DTP page at 375 and 1280 px (the poster shows, the video loads and plays, no console errors), add a log entry and open a pull request into `main`.

**Agent produced**

- The merged branch restored the video (18,448,658 bytes, 1920 x 1080, 301.3 s with an audio track) and the poster (1600 x 900, 33,094 bytes). I did not edit either file. No HTML, CSS or JavaScript changed, and the caption is as before.

**Checked or changed**

- I compared the restored video with the round 17 version in the git history: the two files are byte-for-byte identical. The restored poster has the same checksum as the poster from rounds 15 to 17.
- The whole video file decodes without errors (checked with ffmpeg).
- On the DTP page at 375 and 1280 px, the poster shows before play (the title card with the blue accent line), and the player shows 5:01. The video keeps a 16:9 shape, plays from the start, and plays through to the end (it reached the "ended" event from 4 seconds before the end). There were no console errors and no sideways scrolling. At 768 px it also loads and plays.
- All nine pages were checked at 375, 768 and 1280 px: no sideways scrolling, no console errors, no failed requests, every link and image works, and the phone menu opens and closes. The test screenshots were kept outside the repository.
- I did not play all 5 minutes in real time; I tested the start, and the last seconds through the end event.

## 2026-12-13 — Round 20: no downloads anywhere, and a more visual vaccine model page

**Asked**

Nothing on the site may be downloadable. On the vaccine model page, delete the "Download the Excel file" section and the CSV link, move the 14 input rows into `js/vaccine-model.js` and delete the CSV and the Excel file. On both Pfizer pages add `controlslist="nodownload"` and turn off the right-click menu on the video. Replace the numbered steps with a five-step diagram, and replace the single wide chart with two charts side by side (value by year and class; value by vaccine, 2024 vs 2030) whose text is 13 to 15 px and at most about 320 px tall. Keep the four result tiles, the "By vaccine" table and the default numbers. Raise the version query to 15, run the checks, add a log entry and open a pull request into `main`.

**Agent produced**

- Deleted `data/vaccine-model-inputs.csv` and `files/vaccine-market-model-simulated.xlsx` (and the empty folders). The calculator now holds the 14 input rows as a constant and no longer fetches anything. No page has a `download` attribute or a link to a .xlsx, .csv, .pdf, .zip or .docx file. I added this rule to `AGENTS.md` as well.
- Both Pfizer videos have `controlslist="nodownload"` and `oncontextmenu="return false"`.
- "How the model works" is now a five-step diagram (five in a row from 64em wide, two columns from 40em, stacked on phones), each step with a title, one short line and a formula chip.
- Two charts, drawn at their real pixel width so the text stays 13 px: stacked columns by year and class with the total above each column, and paired 2024/2030 bars for the eight vaccines with the largest 2030 value, with an "I" or "II" tag. Both have a legend, a hidden data table and the "All values are simulated" line, and they sit in two columns from 900 px.
- The version query is `?v=15` on all pages.

**Checked or changed**

- Defaults: 36,540 and 44,533 RMB million, CAGR 3.35%, Class II share 93.5% in 2030 (90.8% in 2024), 473.0 million doses. These match the earlier Python model, now run from a copy of the CSV kept outside the repository.
- Six settings (including EUR at 7.5, 8.2 and 7.8) matched the Python calculation on all 39 values each, and the chart 2 values and order matched too. Reset works, every control has a label and the live region announces the results.
- Chart text is 13 px in solid `#111`. The charts are 300 and 292 px tall and at most 576 px wide. Moving the growth and Class II price sliders changes both charts. The Class I price slider changes only chart 1, because all Class I vaccines are below the top eight by 2030 value.
- Two layout problems found and fixed: the hidden data table of chart 2 caused sideways scrolling at 375 px, and neighboring column totals touched at 375 px.
- All nine pages passed at 375, 768 and 1280 px: no sideways scrolling, no console errors, no failed requests, links, images and the phone menu work, heading order is correct and section gaps are 64 px. Test screenshots were kept outside the repository.
- The page's meta description, introduction and note box still mention the Excel file (your earlier wording). Please say if they should change now that the file is gone.

## 2026-12-13 — Round 21: the Schneider research page made more visual

**Asked**

Make `work/schneider-healthcare-research.html` more visual with much less text: a flow diagram for the lab industry chain, cards with a tolerance scale for the three building types, a P1 to P4 ladder, hospital-lab and ICL cards, a smaller chart beside a policy timeline with a "roughly doubled" highlight and a takeaway callout, two cards with energy meters for infectious-disease hospitals and prevention institutes, a "1+5+N" tier diagram and two badges, and three regional cards. Keep every fact, the header, the note box and "More work". Put the styles in `css/site.css`, raise the version query to 16, check at 375, 768 and 1280 px, add a log entry and open a pull request.

**Agent produced**

- New HTML for all sections except the header, note box and "More work", and a new block of `rs-` styles in `css/site.css`. All text is `#111` or the green link color.
- The ICL chart is redrawn at 460 x 280 (text 14 px, 280 px tall) beside the policy timeline (55% and 45% from 900 px, stacked below). The dashed 2025 forecast bar, the hidden data table and the sources line are kept.
- The version query is `?v=16` on all pages, and in `AGENTS.md`.

**Checked or changed**

- All nine pages passed at 375, 768 and 1280 px: no sideways scrolling, no console errors, no failed requests, heading order correct, section gaps 64 px, phone menu works. Chart text is 13 to 14 px on screen on every width. Test screenshots were kept outside the repository.
- The body text is about 10% shorter by word count (669 to 603 words, counted from "Why this research" to "More work"), not half. The facts you listed are all still there, and I did not cut them. Most of the change is in layout: lists and tables became cards, a ladder, a timeline and badges.
- I did not put a "5" in the "1+5+N" diagram. It shows national, regional (centers covering seven regions) and provincial tiers, so it does not contradict the seven regions.

## 2026-12-13 — Round 22: novel library page reworked, renamed, and a second chart color

**Asked**

Merge `origin/assets-round-22` (six new images, including an animated one). Rename the item to "Novel Library, a Chrome Extension" everywhere and remove the Chinese name and every mention of the forum group from the site. Rebuild the page with short text and pictures first: the save animation with a still for reduced motion, a four-step row, reading notes, the library, and shorter privacy and design sections. Give the vaccine and Schneider charts and diagrams two clearly different greens (deep `#0a6b36` and leaf `#8cc63f`) plus the light tint. Raise the version query to 17, check at 375, 768 and 1280 px, add a log entry and open a pull request.

**Agent produced**

- The merged images are unchanged. I deleted `library-shelf.webp` and `library-book-detail.webp`, which nothing uses any more.
- New page structure: header and note box, "Save a book from a post" (animation in a `<picture>` with the still for `prefers-reduced-motion: reduce`, and a four-step row), "Reading notes" (two images side by side from 640 px, a short list, the image viewer), "The library", and two-sentence "Privacy by design" and "Design". Backups appear as one clause (a ZIP file) in the privacy text.
- The home card and every "More work" link now say "Novel Library, a Chrome Extension". The card uses `library-notes.webp` with a new alt text.
- Colors: vaccine charts use leaf green for Class I and 2024 and deep green for Class II and 2030, with matching legends. On the Schneider page the chart bars are deep green and the 2025 forecast bar is dashed leaf green, and the chain cards, hospital cards, meters, P1 to P4 ladder and 1+5+N tiers use the two colors. Text is `#111` (white only on the deep green "National" tier).
- The version query is `?v=17` on all pages, and in `AGENTS.md`.

**Checked or changed**

- All nine pages passed at 375, 768 and 1280 px: no sideways scrolling, no console errors, no failed requests, heading order correct, links, images and the phone menu work, section gaps 64 px. No page mentions Baihua, Douban or the Chinese name, and no page has a download attribute or a link to a downloadable file. Test screenshots stayed outside the repository.
- The animation loops forever (loop count 0) and showed six different frames over 12 seconds. With reduced motion the still is used instead.
- The calculator still matches the Python model on all test settings, and both charts still update with the sliders.
- The earlier entries in this log still mention the old name, because they describe past rounds. I left them as they are.
- I dropped the Safari packaging sentence from the Design section, to keep it to two sentences.

## 2026-12-13 — Round 23: the two reading-notes images fixed

**Asked**

Merge `origin/assets-round-23`, which replaces `notes-timeline.webp` and `note-edit.webp` (both now 900 x 750, and the second now shows a note being edited in place). Update their width and height attributes, captions and alt texts. No CSS or JavaScript change, keep `?v=17`, check the page at 375 and 1280 px, add a log entry and open a pull request.

**Agent produced**

- The merged images are unchanged. On `work/novel-library-extension.html` both now have `width="900" height="750"`. The captions read "Notes as a timeline, newest first, with a screenshot of a passage and a comment." and "Editing a note in place: change the text, then confirm or cancel." The alt texts match.

**Checked or changed**

- At 375 and 1280 px both images load at their real size (900 x 750), appear side by side from 640 px and stacked below, and show the edited note with its confirm and cancel buttons. There was no sideways scrolling and no console errors. All nine pages still pass the standard page checks, and the version query is still `?v=17`. Test screenshots stayed outside the repository.

## 2026-12-13 — Round 24: animated reading-notes images, and lighter palettes for two pages

**Asked**

Merge `origin/assets-round-24` (three animated WebP images with stills) and use them in "Reading notes" on the novel library page, each as a `<picture>` with the still for reduced motion. Delete the three images they replace. Recolor the charts, diagrams and cards on the vaccine and Schneider pages with two light palettes (ice-water cyan and celadon mint), with no deep or saturated green in those components. Raise the version query to 18, check every page at 375, 768 and 1280 px, add a log entry and open a pull request.

**Agent produced**

- The merged animations and stills are unchanged. "Reading notes" now uses `notes-write.webp`, `note-edit-anim.webp` and `image-viewer-anim.webp`, each in a `<picture>` whose reduced-motion source is the still, with the right width and height, new captions and new alt texts. I deleted `notes-timeline.webp`, `note-edit.webp` and `image-viewer.webp`.
- Palettes are CSS variables scoped to `.pal-vaccine` and `.pal-schneider` in `css/site.css`. On the vaccine page the step cards, sliders (track, fill and thumb), radio buttons, Reset button, result panel, chart bars, gridlines, axes, legends and class tags follow your color list. On the Schneider page the chain cards, building cards, medical lab card, meters, P1 to P4 ladder, ICL chart, timeline, callout, hospital and institute cards, tiers, badges and regional cards follow it too.
- The vaccine charts now take their colors from CSS classes (instead of colors set in the script), and I added light gridlines to both charts.
- The version query is `?v=18` on all pages and in `AGENTS.md`. I added a line to `AGENTS.md` saying that the two palette text colors on these two pages are allowed (they are dark blue-green, not grey).

**Checked or changed**

- All nine pages passed at 375, 768 and 1280 px: no sideways scrolling, no console errors, no 404s, heading order correct, section gaps 64 px, phone menu works. Test screenshots were kept outside the repository.
- A scan of the computed colors of the components on both pages found no `#0a6b36`, `#8cc63f` or old tint. The page text, headings, note box, tags and links keep the site style.
- The three animations showed several distinct frames over several seconds, and with reduced motion all four images (including the save animation) load their stills.
- The calculator numbers are unchanged (36,540 and 44,533, CAGR 3.35%) and match the Python model. Moving the growth and Class II sliders updates both charts. The Class I slider changes only the first chart, because chart 2 holds only Class II vaccines.
- The bars in the vaccine charts have no outline, as in your color list, so they are separated by thin white lines. They are light, so their contrast against white is low; the values are written next to each bar.

## 2026-12-13 — Round 25: one palette per page

**Asked**

The vaccine page must use only the ice-water cyan palette and the Schneider page only the celadon mint palette, with no color of the other palette on either page. Where two groups must be told apart, use different shades of the same palette. Raise the version query to 19, check both pages at 375 and 1280 px, add a log entry and open a pull request.

**Agent produced**

- The palette variables are now scoped per page: only the cyan ones on the vaccine page and only the mint ones on the Schneider page.
- Vaccine page: chart 1 uses `#8FC8D4` for Class II and `#4FA8BC` for Class I, and chart 2 uses `#8FC8D4` for 2030 and `#D9EEF2` with a 1 px `#8FC8D4` outline for 2024. The legends match.
- Schneider page: the card, step, chart, tier, badge and regional-card colors follow your list of mint shades. The card classes are renamed from `rs-mint` and `rs-cyan` to `rs-tint` and `rs-pale`.
- The version query is `?v=19` on all pages and in `AGENTS.md`.

**Checked or changed**

- A scan of the computed colors (text, background, border, fill, stroke) of the components found no color of the other palette on either page, and no deep or saturated green. Both pages at 375 and 1280 px have no sideways scrolling and no console errors. All nine pages passed the standard checks. The calculator numbers still match the Python model. Test screenshots were kept outside the repository.

## 2026-12-13 — Round 26: text that no longer matched the site

**Asked**

Fix the vaccine note, lead and description (the Excel file is no longer offered), the vaccine and DTP card descriptions, the DTP note (video windows re-drawn), and the novel library note (animations, added pointer). Then read every page once more and fix any other text, caption, alt text or description that no longer matches the site, without changing what is still correct. No CSS or JavaScript change; keep `?v=19`.

**Agent produced**

- The four requested text changes, with your wording.
- A read-through of the home page and all eight work pages (visible text, captions, alt texts, meta descriptions and titles), and a search for "above", "below", "download", "Excel file", "CSV" and removed names. Two further fixes: the vaccine card title on the home page now uses a typographic apostrophe like the page title, and `README.md` now says "About section" instead of "About page".

**Checked or changed**

- All nine pages passed at 375, 768 and 1280 px: no console errors, no failed requests, no sideways scrolling. Nothing else needed changing. Test screenshots were not needed this round.
- Not changed, for you to decide: the About section writes "Benhealth" while the vaccine page writes "BenHealth", and the home card image for the vaccine item (`calculator-chart.webp`) still shows the older green chart, although its alt text is still accurate.

## 2026-12-13 — Round 27: new home card image for the vaccine model

**Asked**

Merge `origin/assets-round-27`, which replaces `images/vaccine-market-model/calculator-chart.webp` (1280 x 720) with the two current cyan charts, without editing it. Update the card's alt text, make no CSS or JavaScript change (keep `?v=19`), check the home page at 375 and 1280 px, add a log entry and open a pull request.

**Agent produced**

- The merged image is unchanged (1280 x 720, 44 KB). The alt text of the vaccine card in `index.html` is now: "Two charts with simulated numbers: market value by year from 2024 to 2030, split into Class I and Class II, and the 8 largest vaccines in 2024 and 2030."

**Checked or changed**

- The home page at 375 and 1280 px has no sideways scrolling, no console errors and no broken images, and the card shows the two cyan charts. All nine pages passed the standard checks. This also settles the open point from round 26 about the old green card image.

## 2026-12-13 — Round 28: visual polish, one palette per page

**Asked**

New home card images for the vaccine and Schneider items (from `origin/assets-round-28`); remove the old dark green from the whole site and use the ice-water cyan palette by default and the mint palette on the Schneider page; step rows on the vaccine page; a flatter Schneider page; "BenHealth" in About; `?v=26`.

**Agent produced**

- Card images `card-results-charts.webp` and `card-market-policy.webp` with your alt texts; the two old card images are deleted.
- `css/site.css`: the default palette in `:root` is cyan and `.pal-schneider` overrides it with mint. Links are `#111` with an accent underline (2 px on hover), the focus outline is 3 px in the darkest color, tags use the lightest color, step numbers follow the page palette, and no white text on dark fills is left. No old green remains in any CSS, HTML or JS file.
- Vaccine page: the five steps are full-width rows from 48em, with the formula chip in a fixed right-hand column on one line. Phones keep the stacked cards.
- Schneider page: cards are white with a mint border. Only the Medical lab card, the P4 step, the National tier, the takeaway and the "roughly doubled" line keep a fill. The regional and 1+5+N rows size to their own content.
- About: "BenHealth". Version query `?v=26` on all pages and in `AGENTS.md`.

**Checked or changed**

- The chip column is 20rem wide, not about 17rem: the longest formula measures 316 px on one line, so a narrower column would break it. All five chips fit at 768 and 1280 px.
- All nine pages passed at 375, 768 and 1280 px: no sideways scrolling, no console errors, no 404s. A computed-color scan found none of the old greens. The calculator still matches the Python model and both charts update with the sliders. Test screenshots stayed outside the repository.

## 2026-12-13 — Round 29: step animations on the two Pfizer pages

**Asked**

Merge `origin/assets-round-29` (seven animated WebP images with stills) and use them in "How it works" on the daily report and DTP pages, with new captions and alt texts, a note sentence about the pointer, and deletion of the replaced images.

**Agent produced**

- Daily report page: four animations (load, generate, pages, check), each a `<picture>` with its still for reduced motion, width and height set, `loading="lazy"` and your captions. The single step 3 animation replaces both report-page images.
- DTP page: step 1 and step 2 animations replace the two screenshots, and the export animation sits before the existing report-page image, which keeps its caption.
- Both notes say "The pointer in the animations was added afterwards."; the daily note says "screenshots and animations".
- Deleted the six replaced images, which nothing else used. No CSS or JavaScript changed, so the version query stays `?v=26`.

**Checked or changed**

- Both pages at 375 and 1280 px: no sideways scrolling, no console errors, all animations load at the full content width, and with reduced motion the stills load instead. All nine pages passed the standard checks, and the section gaps are 64 px. Test screenshots stayed outside the repository.

## 2026-12-14 — Round 30: sharper animations

**Asked**

Merge `origin/assets-round-30`, which replaces the 11 animated WebP images and their stills with double-resolution versions, update the width and height attributes, and add `?v=2` so browsers do not keep the old files.

**Agent produced**

- The merged images are unchanged. I checked that each file's real size matches the new attributes (for example 1968 x 1230, 1968 x 830, 960 x 800).
- New width and height on all 11 `<img>` elements on the daily report, DTP and novel library pages, and `?v=2` on the 11 animation `src` values and the 11 still `srcset` values (22 links in total).
- No CSS or JavaScript change.

**Checked or changed**

- The three pages at 375 and 1280 px, with and without reduced motion: every image loads at its stated size and aspect ratio, no sideways scrolling, no console errors and no 404s. All nine pages passed the standard checks. Test screenshots stayed outside the repository.

## 2026-12-14 — Round 31: step viewer for "How it works"

**Asked**

Replace the vertical list of steps on the two Pfizer pages with a viewer that shows one step at a time: text on the left, animation on the right, previous and next buttons, dots and thumbnails, in the site's own style.

**Agent produced**

- Markup in the HTML (`.stepper`), so it works without JavaScript: without it the steps stack as a plain list and the buttons, dots and thumbnails are hidden. The `<picture>` elements, alt texts and captions are kept.
- `js/stepper.js` (plain, deferred): buttons, dots and thumbnails scroll the track; an IntersectionObserver keeps the current item, dots, thumbnails and buttons in sync; Left and Right arrow keys work when the track has focus; the current step is kept on resize; no smooth scrolling with reduced motion.
- Styles for the viewer at the end of `css/site.css`, using the site colors. The old numbered-list styles are removed because nothing else used them. On the DTP page the report-page example is a fourth item, "Example page", and its caption is its text. Version query `?v=26` on all pages.
- Text edits needed by the new layout: each step's bold lead became a heading without its colon or full stop, so the first word after it is capitalized (daily step 1), and the daily step 3 sentence is split at its colon into heading and text. No words were added or removed.

**Checked or changed**

- Both pages at 375 and 1280 px: next, thumbnails and arrow keys move through all steps with dots, thumbnails and disabled buttons in sync; resizing keeps the current step; no sideways scrolling, no console errors, no 404s. With JavaScript off the steps stack and nothing is hidden. All nine pages passed the standard checks. Test screenshots stayed outside the repository.
- Follow-up: below 40em each step now aligns to the top of the panel, so a short step no longer has a large empty area above its text. The desktop layout stays vertically centred. The version query went from `?v=22` to `?v=26`.

## 2026-12-14 — Round 32: step viewer and media panels on the novel library page

**Asked**

Bring the feel of the Pfizer step viewer to the novel library page: one thing at a time, a large picture with a short text in a narrow column beside it, in a quiet frame.

**Agent produced**

- `.media-panel` in `css/site.css`: the same frame as the step viewer, with a 12rem text column and a picture column; one column with the text on top, aligned to the top, below 40em.
- Novel library page: "Save a book from a post" is a panel ("4 steps", the numbered list, the animation with its caption) with the "I designed the extension..." sentence under it. "Reading notes" is a step viewer with three items (Write a note, Edit in place, Open a screenshot), using `js/stepper.js`; the bullet list is gone because its points are now in the items. The two 960 x 800 animations keep their aspect ratio, are centred, and are capped at 34rem high. "The library" is a panel with the text beside the image and no figcaption.
- Removed the unused `.nl-steps` and `.nl-pair` rules. Version query `?v=26` on all pages. Every word, picture, still version and alt text is kept.

**Checked or changed**

- The page at 375 and 1280 px: the arrow keys and thumbnails move through the three notes items, no sideways scrolling, no console errors, no 404s; with JavaScript off the items stack and nothing is hidden. All nine pages passed the standard checks and section gaps are 64 px. Test screenshots stayed outside the repository.

## 2026-12-14 — Round 33: soft, blended look on the work pages

**Asked**

Give the work pages a soft look: a white page with colour seeping in at the edges and fading out, panels and pictures without hard edges, blue as the new default palette, and the vaccine (cyan) and Schneider (mint) palettes kept.

**Agent produced**

- Merged `origin/assets-round-33` (six decoration SVGs in `images/deco/`, unedited).
- `css/site.css`: the default palette is blue (`--accent #1747c4`, `--accent-soft #e6ebfb`, `--line #c9d3f5`, `--darkest #0a1f6b`) with `--glow1`, `--glow2` and `--haze`. `.pal-vaccine` now holds the full cyan set and `.pal-schneider` its glow values, and both classes moved from `<main>` to `<body>`.
- Work pages: `<body class="work-body ...">` with the top glow, the faint rising lines (blue, cyan or mint), and a footer with the dot texture and haze instead of a border line.
- Panels and pictures: borderless panels with soft shadows, a faint glow behind the step viewer, animated pictures fading into the panel, shadow-only figure images and videos, and softer thumbnails and buttons. Version query `?v=26` on all pages.

**Checked or changed**

- The glow behind the step viewer caused sideways scrolling at 375 px (a page width of 445 px). Below 70em it no longer extends past the content. No page scrolls sideways at 375, 768, 1100 or 1280 px.
- All nine pages passed the standard checks (no console errors, no 404s, heading order, 64 px section gaps). The step viewers, thumbnails and the calculator still work. Test screenshots stayed outside the repository.

## 2026-12-14 — Round 34: Schneider research page rebuilt from the approved design

**Asked**

Rebuild `work/schneider-healthcare-research.html` to match the approved reference (`_design/schneider-reference.html` from `origin/assets-round-34`), with its own stylesheet, the site header and back link inside the hero, a "02" section heading in the same style as the others, the "More work" section, and one bug fix for the hidden data table.

**Agent produced**

- New `css/schneider.css`, loaded after `css/site.css` on this page only. All reference rules are scoped to `body.sch`, so the page does not pick up site-wide styles, and the body has neither `work-body` nor `pal-schneider`. Text is black with green accents.
- The page follows the reference: hero with the globe and wash, three stat cards, sections 01 to 05 with the bar chart, timeline, takeaways, comparison columns, P1 to P4 steps, tier diagram, fact badges, chain and region cards, and the closing globe area with the footer. Section 02 now has the kicker "02 Power reliability" and the h2 "Why labs need such reliable power."
- The skip link, the site header with the phone menu, and the "← All work" link sit inside the hero (a `<div>`), on the same left edge as the eyebrow and h1. The existing "More work" section follows section 05.
- The hidden data table is wrapped in `<div class="sr-only">`, so the page is no longer 406 px wide at 375 to 390 px.
- Removed the old Schneider-only rules (`rs-*`, `pal-schneider`, and the page-level glow variant) from `css/site.css`; `.chart` rules stay because the vaccine page uses them. `AGENTS.md` has the updated design exception. The `_design` folder is deleted. Version query `?v=26` on all pages.

**Checked or changed**

- The page was measured against the reference at 375, 390, 768, 1100 and 1280 px: the same left edges, and section heights equal within a few pixels (section 02 is about 28 px taller because of the added kicker). No sideways scrolling at any width, no console errors, no 404s. The phone menu opens and closes. The globes fade out with no hard edge, and the closing fade does not cover any text. All nine pages passed the standard checks, and the calculator still matches the Python model. Test screenshots stayed outside the repository.

## 2026-12-14 — Round 35: vaccine model page rebuilt from the approved design

**Asked**

Rebuild `work/vaccine-market-model.html` to match the approved reference (`_design/vaccine-reference.html` from `origin/assets-round-35`), with its own stylesheet, the reference's calculator script, the site header and back link inside the hero, and the same checks as the Schneider rebuild.

**Agent produced**

- New `css/vaccine.css`, loaded after `css/site.css` on this page only. All reference rules are scoped to `body.vac`, and the body has neither `work-body` nor `pal-vaccine`. Text is black with blue accents.
- The page follows the reference: hero with the wave lines, the headline "Self-paid vaccines carry the market", the simulated-data note, "My part", four big numbers, the five-step flow band, the step blocks beside the sticky "Try the model" calculator, the curve chart with the CAGR box, the class bars, the by-vaccine table, "More work" and the dotted footer. A `<noscript>` note says the calculator needs JavaScript.
- `js/vaccine-model.js` is replaced by the reference's script (same simulated inputs and formulas, its charts, step highlighting and resize handling), loaded with `defer`.
- The skip link, the site header with the phone menu, and the "← All work" link sit inside the hero, on the same left edge as the eyebrow and h1.
- Removed the rules that nothing uses any more from `css/site.css` (the old calculator, step, chart, table and cyan palette rules). `AGENTS.md` has the updated design exception. The `_design` folder is deleted. Version query `?v=27` on all pages and in `AGENTS.md`.

**Checked or changed**

- The page matches the reference at 375, 390, 768, 1100 and 1280 px: identical section heights, computed styles and numbers, no sideways scrolling, no console errors. The calculator is sticky from 1100 px and sits above the steps at 768 px and below. The phone menu opens and closes.
- Defaults: 36,540 and 44,533 RMB million, CAGR 3.35%, Class II share 93.5% in 2030. Five non-default settings (growth, price changes, EUR, exchange rates) matched a Python calculation, and Reset restored the defaults. The Schneider page is unchanged. Test screenshots stayed outside the repository.

## 2026-12-14 — Round 36: new home card images for the two rebuilt pages

**Asked**

Use the new top-of-page images for the Schneider and vaccine cards, with new alt texts, and delete the old card images.

**Agent produced**

- Merged `origin/assets-round-36` (`card-hero.webp` for the Schneider and vaccine items, 1280 × 720, unedited).
- `index.html`: the two cards use the new images with the new alt texts; width, height and loading are unchanged. Deleted `card-market-policy.webp` and `card-results-charts.webp`, which nothing else used. No CSS or JavaScript changed.

**Checked or changed**

- Home page at 375 and 1280 px: both cards show the new images at 1280 px natural width, no sideways scrolling, no console errors, no 404s. Test screenshots stayed outside the repository.

## 2026-12-14 — Round 37: new home card images for the two Pfizer tools

**Asked**

Use the new cover images for the daily sales report and DTP weekly report cards, with new alt texts, and delete old card images only if nothing uses them.

**Agent produced**

- Merged `origin/assets-round-37` (`card-hero.webp` for each item, 1280 × 720, unedited).
- `index.html`: the two cards use the new images with the new alt texts and `width="1280" height="720"`; loading is unchanged. Deleted `report-page-franchise.webp`, which nothing uses any more. `report-page-example.webp` stays because the DTP page uses it. No CSS or JavaScript changed.

**Checked or changed**

- Home page at 375 and 1280 px: all four internship cards show their new images at 1280 px natural width, no sideways scrolling, no console errors, no 404s. Test screenshots stayed outside the repository.

## 2026-12-14 — Round 38: new home page, Projects and Personal tools pages

This round was applied directly by Claude in the chat, at my request, not through the Claude Code session.

**Asked**

Put in my five final single-file pages without changing their structure, colours, fonts or text: the new `index.html`, two new pages `projects.html` and `tools.html`, and new versions of the Schneider and vaccine pages. Keep every other work page as it is, check that all links work, keep the email sixians2@illinois.edu and describe Journalism as a minor.

**Agent produced**

- `index.html` replaced with the new home page. Two link fixes only: the three internship cards became links to their pages (`<div class="project">` to `<a class="project" href="work/…">`, plus `text-decoration:none` and a focus outline), and the footer with the email got `id="contact"` so the Contact links on the older work pages still land on it.
- `projects.html` and `tools.html` added at the root, unchanged.
- The Schneider and vaccine files in the package are the same designs that rounds 34 and 35 already put live, without the later changes (site navigation, the smaller and lighter globe, black text, the phone-width fix). The live versions were kept.

**Checked or changed**

- Crawled the site from the home page: all 11 pages are reachable, no broken links or missing anchors, no 404s. The home cards open their pages, Projects and Personal tools open their pages, the cards there open the work pages, and the name in the navigation goes to the home page everywhere.
- No sideways scrolling at 375 or 1280 px on the three new pages. The DTP weekly report page is not linked from the home, Projects or Personal tools pages, only from the More work lists on the work pages.

## 2026-12-15 — Round 52: new background pattern in the home page hero

Applied directly by Claude in the chat, like rounds 38 onward.

**Asked**

Redesign only the background pattern behind the home page hero, using two screenshots as a visual reference: white background, fine lines in a blue-to-teal gradient, layered ribbons of smooth Bezier curves that read like a data flow, light on the left and fuller on the right rising to the upper right, a very light dot grid on the right with a few softly glowing data nodes and dashed vertical lines, text kept readable, an optional very slow flowing animation with reduced-motion support, plain SVG, CSS and JavaScript, desktop and mobile. Nothing else on the page changes, and the screenshots are not used as an image.

**Agent produced**

- The old static wave SVG inside `header .waves` was removed. A small script at the end of `index.html` now draws the pattern into that same container: four ribbons of fine lines (Catmull-Rom centre lines turned into cubic Bezier paths) that twist, pinch and open up, each with a blue-to-teal gradient stroke.
- A mask fades the lines in from the left and softens them behind the pill, name, tagline and intro text, using the real positions of those elements. A very light dot grid fades in on the right. Up to six data nodes (halo, ring, core) sit on the ribbons with dashed lines dropping from them, and are kept out of the navigation bar and the text.
- Animation: the lines drift very slowly (about 25 updates a second), pausing when the hero is off screen or the tab is hidden. With reduced motion turned on, the pattern is drawn once and does not move, and the halo pulse is off. The pattern redraws when the window is resized.
- Six small CSS rules were added for the nodes. The navigation, text, fonts, buttons, layout, cards, Work, About and footer are untouched (the footer keeps its own copy of the old waves).

**Checked or changed**

- 375, 390, 768, 1024, 1280 and 1920 px: no sideways scrolling, no console errors, nodes clear of the text and navigation.
- Reduced motion: no line changes over 3 seconds. Normal: lines move.
- Site crawl: 10 pages, no broken links or anchors, no 404s.

## 2026-12-15 — Round 53: footer pattern follows the new hero pattern

Applied directly by Claude in the chat.

**Asked**

The footer still showed the old wave lines after round 52. It is meant to mirror the hero pattern (rotated 180 degrees and flipped, so the lines fall to the lower right), so it should use the new pattern too.

**Agent produced**

- The old static SVG inside `footer .foot-lines` was removed. The pattern script now draws into both the hero and the footer: the same ribbons, colours, line widths, dot grid and data nodes. The footer copy is drawn at the hero's height and shows its middle band, so the scale and line spacing match the hero, and the existing `.foot-lines svg` rule mirrors it.
- Lines soften behind the email and the line under it, and nodes stay clear of that text. The footer keeps its long fade from white at the top and the email stays centred.
- The node CSS rules now apply to both copies. Each copy animates only while it is on screen; with reduced motion both are still.

**Checked or changed**

- 375, 768, 1280 and 1920 px: no sideways scrolling, no console errors, element ids unique, hero unchanged.
- Reduced motion: footer lines do not change. Normal: footer lines move while the hero, off screen, stays paused.
- Site crawl: no broken links or anchors, no 404s.

## 2026-12-15 — Round 54: Internship slider, number covers in Projects, wider hero waves

Applied directly by Claude in the chat, from three design packages the owner supplied, after local previews the owner approved.

**Asked**

1. Internship work: use the equal-size slider from the package (three cards in view, a fourth under More work), keeping the original hover and keyboard interaction. Change nothing else.
2. Projects: use the package's three equal number covers (74%, 1st, 35K+) with the existing links, title gradient, staggered tag colours and arrow. Home page wave background: the package's "Expanded" version at 960 px and wider only, with the same animation speed and pulsing dots.
3. Projects fix: the whole card is one link; on hover or keyboard focus the cover lifts 3px with a thin border and light shadow and the corner arrow moves up-right 3px, on top of the existing feedback. Remove any preview-only code that blocks link clicks.

**Agent produced**

- Internship work keeps its heading and simulated-data note. Inside it, the package's slider markup, CSS (scoped to `#song-internship`) and script: Pfizer daily report, BenHealth and Schneider in view, the DTP report after More work (a single column on narrow screens, where More work opens the DTP card below). The daily report keeps its repository name. The four cover drawings were added as `images/<project>/card-art.svg`. On narrow screens the cover height limit is 344px so all four stay the same size.
- Projects keeps its heading and note. Inside it, the package's three cards and CSS (scoped to `.ss-project-row`), lined up with the Internship columns. Card titles are `h4` under the section's `h3`. The claims were checked against the detail pages: 76 to 20 rows sent to review, first author, 35,442 sales. The package's interaction rules were added after the Projects styles.
- Hero: the package patch applied cleanly. At 960 px and wider the header draws the expanded ribbons with a soft top and bottom fade. Narrower layouts and the footer keep the original waves.
- Fonts: the Google Fonts link now loads Inter's weight range (300..800), because the new covers use in-between weights.
- No click-blocking code is in the site. It existed only in the standalone preview files, which are not part of the repository.

**Checked or changed**

- Internship: 125 checks — equal card sizes from 320 to 1460 px, More work / Previous work, Tab order with the hidden card skipped, Enter, hover from every part, reduced motion, no JavaScript, touch swipe and tap.
- Projects and hero: 123 checks at 390, 959, 960 and 1280 px and more — original vs expanded waves, motion, pulse, pause off screen, resize across 960 px, three equal covers, alignment with Internship, hover, keyboard, reduced motion.
- Projects interaction: 181 checks — every part of each card is inside its link, hover and focus feedback, leaving restores, click, Enter and touch tap open the right page, reduced motion keeps colours and the focus ring.
- Site crawl: 10 pages, no broken links or anchors, no 404s.

## 2026-12-15 — Round 55: navigation with LinkedIn, new intro and About, lighter Work layout

Applied directly by Claude in the chat, from a design package the owner supplied (prompt, navigation sketch, preview and a patch based on PR #54), after a local preview the owner approved.

**Asked**

Navigation: Work, About, LinkedIn ↗ and an Email button, shrinking to an in icon and an envelope below 520 px. A wave favicon. A short education label below 390 px. One new intro sentence under the headline. Remove the outer frames of Internship work and Projects, shorten the Internship note, drop the Projects note, and change a few card lines. Replace the three About paragraphs word for word. Point the detail pages' back links to the right home sections. Keep the hero waves, cover drawings, title and tag gradients, More work, and leave both Pfizer detail pages untouched.

**Agent produced**

- The package patch applied cleanly to 1155294 (`git apply --check` passed) and was applied once.
- One change from the patch: it gave the Work section its own side padding, which put Work 7–9 px to the right of the hero and About between 768 and 820 px. That line was removed, so all sections share the same left edge. The 820–828 px single-column jump is fixed by removing the frames' padding.
- Files: `index.html`, new `favicon.svg`, and the back links only in `work/machine-translation-research.html` (Work and All work to `../index.html#work`, About to `#about`), `work/beckers-executive-contacts.html` and `work/college-town-home-sales.html` (Projects crumb and Back to all projects to `../index.html#projects`).
- `work/pfizer-daily-sales-report.html` and `work/dtp-weekly-report.html` are unchanged.

**Checked or changed**

- 320, 360, 375, 390, 520, 768, 820, 821, 827, 828, 1024 and 1280 px: 187 checks — nav on one line with 44 px targets, the right labels and icons, education label never cut, "Schneider Electric" on one line, the same column count for both groups, no clipped text, tags clear of the round arrow, aligned left edges, no frames, no sideways scrolling.
- Content: intro and About word for word, the listed card text, LinkedIn opens in a new tab with `noopener noreferrer`, Email and footer address, favicon, all seven project links, back links land on Work, About or Projects, keyboard order with focus rings.
- Regression: Internship slider (125 checks), Projects interaction (181), hero and Projects layout (122; only the redraw-rate check is below target, as in round 54, because the test machine has no GPU). Site crawl: no broken links or 404s.

## 2026-12-16 — Round 56: BDI 513 iRhythm project in Projects, Projects slider, College-Town fix

Applied directly by Claude in the chat, after a local preview the owner approved.

**Asked**

Add the owner's BDI 513 Data Storytelling team presentation (iRhythm, AI governance) to Projects in the same number-cover style. With four projects, Projects should use the same More work interaction as Internship work. Also fix the College-Town detail page, whose stat boxes ran off the right edge on 320 px phones.

**Agent produced**

- Projects: a fourth card, "AI governance at iRhythm" (Course project, −13%, a small chart of IRTC against the S&P 500 in the deck's navy and orange on a light apricot cover), placed after More work. The Projects grid now sits in the same window and rail as Internship work: three cards in view, More work / Previous work on wide screens, More work / Show less in one column, swipe on wide touch screens, hidden cards out of the tab order. Both groups now share one `railSlider()` function; the Internship labels and behaviour are unchanged.
- New detail page `work/irhythm-ai-governance.html`, in the College-Town page template: the question, the five disclosure events and their three-day abnormal returns, two charts from the deck (`images/irhythm-ai-governance/`), three findings, how the 10-K AI risk wording changed (with a small chart of "AI" mentions), who oversees AI, method and tools. Back links go to `../index.html#projects`, `#work` and `#about`. It is written as team work ("our team") and states that it reflects the first presentation.
- `work/college-town-home-sales.html`: the four stat boxes stack in one column below 400 px. Nothing else on that page changed.

**Checked or changed**

- Projects slider and detail page: 95 checks at 14 widths — equal card sizes matching Internship, the cover's figure clear of its chart, More work / Previous work and Show less, keyboard order and focus, Enter, reduced motion, no JavaScript, touch swipe and tap, the two sliders independent; detail page without sideways scrolling from 320 to 1280 px, images loading, back links landing on the right sections.
- Regression: Internship slider, Projects interaction (181), hero and Projects layout, round 55 home checks. Remaining failures are tests that still count three projects, plus the known redraw-rate check (no GPU on the test machine). Site crawl: 11 pages, no broken links or 404s.

## 2026-12-16 — Round 57: vaccine page on 320 px phones

Applied directly by Claude in the chat, at the owner's request.

**Asked**

Fix the vaccine market page, where the two cards in "Class I vs Class II, vaccine by vaccine" ran past the right edge of the screen at 320 px.

**Agent produced**

- `css/vaccine.css`: below 900 px the two-card grid uses `minmax(0,1fr)` instead of `1fr`, so the cards can shrink to the screen instead of growing to their content's widest size. Below 360 px the cards use slightly smaller padding and the table slightly smaller type and cell padding, so it fits inside its card.
- `work/vaccine-market-model.html`: only the stylesheet version query, `vaccine.css?v=27` to `?v=28`, so browsers load the new rules. Nothing else on the page changed.

**Checked or changed**

- 320, 340, 360, 375, 390, 480, 640, 768, 900, 901 and 1280 px: no element of any card past the screen edge, no sideways scrolling, the chart and table inside their cards, no console errors. Wider layouts are unchanged.

## 2026-12-16 — Round 58: the owner's illustrated redesign, rail dragging, full-size deck page, sharper images

Applied directly by Claude in the chat, at the owner's request ("这次直接实装").

**Asked**

Start from the owner's `sixian-illustrated.zip`. Let the Work and Projects rails move with a mouse drag or a sideways trackpad swipe, not only the button. On the DTP page, let the exported deck page open at full size so it can be read clearly, and narrow the text column of every step so the screenshots get more room. Put the College-Town home sales project last in Projects. Make every image sharper. Give the DTP demo video the same voice-over as the daily report video.

**Agent produced**

- The zip's pages, styles and images merged over `main`: self-hosted Inter (`css/font.css`, `css/inter.woff2`, `css/OFL.txt`), `css/hierarchy.css`, `css/reading.css`, the new detail-page layouts and their figure files. Kept from `main`: `tools.html`, the novel library page, the videos, `AGENTS.md`, this log and the README. The zip's preview-only absolute links (Personal tools, the two videos) were turned back into relative links.
- `index.html`: College-Town is now the fourth Projects card, behind More work, with the button labels updated. `railSlider()` now also follows a mouse or pen drag (the row moves with the pointer, then settles on the nearer position; a drag never opens the card it started on) and a sideways trackpad swipe. Vertical scrolling, the button, keyboard use, touch swipes and the one-column layout below 680 px work as before.
- DTP page: the deck page is a link that opens a full-size view (`js/zoom.js`, a `<dialog>`): fitted to the screen, click to zoom to 1920 px wide around the clicked point, Esc, the close button or the dark area to close, focus back on the page. Without JavaScript the link opens the image. A "Full size" badge and the caption say so. The step rows use a text column of 17% (at least 176 px) instead of 26%, so the screenshots are about 870 px wide instead of 744 px at 1440 px.
- Sharper images, same pictures: the DTP step screenshots at their recorded size (2732 px, the export step 2059 px); the deck page at 1920 px on the page and 3840 px in the full-size view, rendered again from its source; the three daily-report figures at 1920 px from the source video (in the Excel picture, city and province names are letters, as before; the background slide now says "business analyst intern", as on the page); both video posters at 1920 px; the two notes animations on the novel page at their full recorded size, shown at half that width; the iRhythm stock chart shown at most 840 px wide (half its pixel width); the Becker and machine-translation posters' full-size links at 3456 and 3200 px wide.
- DTP video: it already had the voice-over, in the same voice as the daily report video, but about 6 dB quieter (−22.4 against −16.4 LUFS) and in 24 kHz mono. The sound is now at −16.4 LUFS in 48 kHz stereo, like the daily video; the picture is unchanged. The link has `?v=2`.
- Version queries: `?v=58` on the new stylesheets and script, `?v=3` on every replaced image.

**Checked or changed**

- 320, 375, 768, 1024, 1280 and 1440 px on all 11 pages: no sideways scrolling, no element past the screen edge, no console errors. Site crawl: no broken links or 404s.
- Rails (both): mouse drag left and right, short drags snapping back, no leftover inline transform, no page change after a drag, a plain click still opening a project, sideways wheel forward and back, vertical wheel still scrolling the page, the button, and the one-column layout ignoring drags.
- Full-size view: opens with the 3840 px image, zooms to 1920 px, closes with Esc, the button and the dark area, and returns focus.
- New images compared with the old ones at the old size: the same pictures (mean difference 0.4 to 2.6 of 255).

## 2026-12-16 — Round 59: the DTP deck page becomes large in one click

Applied directly by Claude in the chat, at the owner's request ("我要直接一点就能变成大图").

**Asked**

One click on the deck page at the top of the DTP page should turn it straight into the large picture.

**Agent produced**

- `js/zoom.js`: one click grows the deck page from its place on the page into the largest size that fits the screen (1472 px wide on a 1512 px laptop screen), already at full resolution: the 3840 px file now loads in the background after the page has loaded, and the picture on screen is used until it is ready. The extra "click to zoom in" step is gone on laptops and desktops; a click on the large picture, on the dark area, on × or Esc shrinks it back. On phones, where the fitted picture is small, a tap on it still zooms to 1920 px. With reduced motion, it opens and closes without the movement.
- `css/reading.css`: the large view's styles for this, and the hint now reads "Click anywhere or press Esc to close." (phones: "Tap the image to zoom in.").
- Version queries `reading.css?v=59` and `zoom.js?v=59`.

**Checked or changed**

- 1512 × 982 (a 14-inch MacBook), 390 px phone with touch, reduced motion: 13 checks — one click opens the 3840 px file at 1472 px wide, the "Full size" badge opens it too, each way of closing works, focus returns to the picture, phone tap zoom, no page errors. All 11 pages at 320 to 1440 px: no sideways scrolling.

## 2026-12-16 — Round 60: every figure grows into the large view with one click

Applied directly by Claude in the chat, at the owner's request ("网站中所有卡片内示意图都要这个效果").

**Asked**

Give every figure on the site the one-click large view that the DTP deck page has.

**Agent produced**

- `js/zoom.js` now works on every detail page and finds the figures itself:
  - links to a larger file (`a[data-zoom]`): the DTP deck page, and now the Becker and machine-translation posters and their "Full size" caption links, which open in the same view instead of a new tab;
  - every other picture in a figure (screenshots, step animations, charts saved as images): shown at full resolution, as large as the screen allows;
  - every figure drawn in the page (the two vaccine charts, the Schneider ICL chart, the three small Becker evidence charts): a copy on a white sheet, scaled up as vector graphics, so it stays sharp.
  Tall posters open as wide as the screen allows (up to 1100 px) and scroll. The page's own figures, links and charts are unchanged; pictures that are not inside a link keep no link.
- A "Full size" button on each figure: with a mouse it appears when the figure is pointed at or focused, so it never covers part of a screenshot; on touch screens it is a small icon. The DTP deck page keeps its visible button. On small charts the button sits on the corner, clear of the numbers.
- `css/zoom.css` (new) holds these styles, moved out of `css/reading.css`. Every detail page loads `zoom.css?v=60` and `zoom.js?v=60`; `reading.css` is now `?v=60`.

**Checked or changed**

- All 26 enlargeable figures on the 9 detail pages, at 1512 × 982 and on a 390 px touch phone: each opens large (images at full resolution) and closes; no page errors. The DTP deck page's 13 checks from round 59 still pass.
- Picture positions and page heights compared with and without the script at 1440 and 390 px: no change (an early version shrank lazy-loaded full-width pictures; fixed by shrink-wrapping only pictures narrower than their column).
- All 11 pages at 320 to 1440 px: no sideways scrolling, no element past the screen edge.

## 2026-12-16 — Round 61: machine-translation page rewritten, larger poster, school name removed

Applied directly by Claude in the chat, at the owner's request.

**Asked**

Rewrite the machine-translation page from the owner's reference (`financial-translation-research.html`, made with Codex), but keep the poster where it was, make it larger and the text beside it smaller. Remove the Shanghai Lixin University of Accounting and Finance logo and name from the poster, and remove the university's name from the page.

**Agent produced**

- `work/machine-translation-research.html`: the reference's text word for word — the lede, "My contribution", "Findings", "Publications" and the closing credit line — except the eyebrow, which is now "Undergraduate research project · 2024" instead of the university's name. The title is in sentence case, as in the reference and on the home page card. The poster stays on the right of the opening section; on wide screens the columns are now about 45 : 55, so the poster is 587 px wide at 1440 px (was 407 px), and the title (44 px), intro (17 px) and contribution text (16 px) are smaller. On phones the order is title, intro, poster, then "My contribution". Intro, contribution and credit text are black (#111).
- Poster: the source (`poster.html`) was rendered again without the university seal and name; the project number moves to the left and nothing else changes size or position. New `figure-1.jpg` to `figure-3.jpg` (1600 px) and `poster-full.webp` (3200 px), linked with `?v=2`.
- Removed two unused images that still showed the university's seal and name: `images/machine-translation-research/project-poster-en.webp` and `project-card.webp`.

**Checked or changed**

- The university's name no longer appears in any page, script or stylesheet, or on the poster.
- 320 to 1440 px on all 11 pages: no sideways scrolling. The poster opens in the large view from the picture and from the caption link, at 1512 px and on a 390 px phone. Site crawl: no broken links or 404s.

## 2026-12-16 — Round 62: machine-translation page, text moved up beside the poster, project number removed

Applied directly by Claude in the chat, at the owner's request ("去掉，然后整体字往上移，不要留太多空着").

**Asked**

Remove the project number (its middle digits are the university's code). Move the text up so the page does not leave large empty areas.

**Agent produced**

- Poster rendered again without the "Project No." pill; the line above the title moves up into its place. New `figure-1.jpg` to `figure-3.jpg` (1600 × 801/801/802) and `poster-full.webp` (3200 × 4808), linked with `?v=3`. The closing credit line no longer ends with the number.
- Layout: the intro, "My contribution" and "Findings" now run in one column beside the poster, instead of stopping halfway down the poster and starting again below it. "Publications" and the credit line follow in a full-width row, the two papers side by side. On wide screens the poster stays in view (sticky) while the text beside it scrolls. On phones: title, intro, poster, then the text.
- Markup: the page now has a `<header>` for the navigation and a `<main>` for the content, inside one `.band` wrapper that keeps the blue wash and lines at the top. Text styles in the new column are set on the page (16 px body, 21 px headings, black).

**Checked or changed**

- The project number appears nowhere on the site or the poster.
- 320 to 1440 px on all 11 pages: no sideways scrolling. The poster opens in the large view at 1512 px and on a 390 px phone. Site crawl: no broken links or 404s.

## 2026-12-16 — Round 63: daily report page, wider step viewer with larger, sharper animations

Applied directly by Claude in the chat, at the owner's request ("两边留白可以少一些，也要让动图更大更清晰，也要可以点开成大图模式，成大图模式后也要可以动").

**Asked**

On the daily report page, the "How it works" step viewer should leave less white space at the sides, show the animations larger and sharper, open them in the large view, and keep them moving there.

**Agent produced**

- `work/pfizer-daily-sales-report.html` (page styles only): from 641 px up, the step viewer is up to 1200 px wide instead of the 984 px text column, centred, and the arrows sit under the card beside the dots instead of in the card's side margins. At 1440 px the animations are 916 px wide (were 632 px). The thumbnails follow the same width. Phones are unchanged. The glow behind the viewer stays inside the screen.
- The four step animations encoded again from the original 2560 px recordings at full size (2560 × 1080 for loading the files, 2560 × 1600 for the others), quality 90, same frames and timing; their stills too. Linked with `?v=3`.
- The large view already opens these animations (round 60); it shows the animated file, so it keeps playing there.

**Checked or changed**

- 820, 1260 and 1512 px: viewer width, no sideways scrolling (the glow first pushed the page 60 px wider at 1260 px; fixed).
- The step 2 animation in the large view: 2560 px file shown 1405 px wide, and the picture changes between screenshots taken 1.2 s apart, so it is playing.
- All figures on the page open and close at 1512 px and on a 390 px phone; no layout change elsewhere; all 11 pages without sideways scrolling.

## 2026-12-16 — Round 64: daily report step animations show their still while loading

Applied directly by Claude in the chat, as a follow-up to round 63.

**Agent produced**

- `work/pfizer-daily-sales-report.html`: each of the four step animations (2.3 to 4.1 MB since round 63) has its still picture (130 to 165 KB) as its background, so the frame is never blank while the animation downloads; the animation covers it once loaded.

**Checked or changed**

- With the animation requests held back, the step 1 frame shows the still. The large view still plays the animation. All 11 pages without sideways scrolling.

## 2026-12-16 — Round 65: daily report step 1 fills the card

Applied directly by Claude in the chat, at the owner's request ("处理").

**Asked**

Step 1's animation is wider and flatter than the other three, so the card (as tall as the tallest step) had empty space above and below it on step 1.

**Agent produced**

- `work/pfizer-daily-sales-report.html` (page styles, from 641 px up): on step 1 only, the text sits above the animation — "Step 1 of 4" and the heading on the left, the description beside them — and the animation runs across the whole card. At 1440 px it is 1144 px wide (was 916 px), and step 1's content is 596 px tall against 603 px for the other steps, so the card no longer has empty bands. Steps 2 to 4 and phones are unchanged.

**Checked or changed**

- Content heights of the four steps at 900, 1260 and 1512 px; no sideways scrolling on any page; all figures on the page still open in the large view.

## 2026-12-16 — Round 66: daily report step animations, no halo, larger

Applied directly by Claude in the chat, at the owner's request ("去掉虚影…外框可以继续扩大一些，总之现在动图还是太小了").

**Asked**

Remove the white, blurred halo around the step animations, cut the empty space between the step text and the animation, widen the viewer further, and make the animations larger.

**Agent produced**

- The halo was a fade mask from `css/site.css` (left, right and bottom edges faded to white), together with the light grey page margin recorded around the dashboard. On this page the mask is switched off (page styles only; the novel-library page keeps its fade, which hides a cut-off line at the bottom of its crops), and the four animations were encoded again from the 2560 px recordings with the grey margin cropped off: 2480 × 1600, and 2480 × 992 for loading the files. Same frames and timing; stills too; `?v=4`.
- Step viewer: up to 1440 px wide (was 1200), 20 px from the screen edges below that; text column 11 rem (was 12.5 rem), gap 22 px, card padding 20 × 22 px. At 1512 px the step 2 to 4 animations are 1198 px wide (were 916 px) and step 1 is 1396 px; at 1260 px, 978 and 1176 px.

**Checked or changed**

- 1024, 1260 and 1512 px: viewer and animation sizes, clean edges in screenshots, no sideways scrolling on any of the 11 pages.
- The step 2 animation keeps playing in the large view; all 26 enlargeable figures open and close at 1512 px and on a 390 px phone; no picture moved on the other pages.

## 2026-12-16 — Round 67: daily report step viewer, text at the top, floating arrows, arrows in the large view

Applied directly by Claude in the chat, at the owner's request ("字挪到绿圈如图所示，直接在页面上加一个悬浮半透明的左右切换step按钮类似<、>，full size的时候同样生效").

**Asked**

Move the step text to the top of its column. Put translucent floating < and > buttons on the step viewer itself, and let them work in the large view too.

**Agent produced**

- `work/pfizer-daily-sales-report.html` (page styles, from 641 px up): the step text sits at the top of its column (step 1 keeps its text above the picture). The < and > buttons now float on the card, vertically centred: 50 px, translucent white with a blur behind them, more solid on hover; the one that cannot be used (< on step 1, > on step 4) is hidden. On wide screens < sits in the free space under the step text; from 641 to 1080 px, where the text fills its column, it sits on the picture's left edge. The dots stay under the card. Phones keep their row of buttons under the card.
- `js/zoom.js` and `css/zoom.css`: pictures from a step viewer can be browsed in the large view with < and > buttons at the screen edges, or the ← and → keys. The page's step viewer moves along, so the large view shrinks back to the step you ended on. The same works on the novel-library page. Single figures show no arrows. Version queries `zoom.js?v=61`, `zoom.css?v=61` on every detail page.

**Checked or changed**

- 14 checks at 820, 900, 1024, 1260 and 1512 px: arrows on the card and centred, < hidden on step 1, > moves to step 2, text at the top, < clear of the step text at every width, no sideways scrolling; in the large view the arrows show, > and → go to steps 3 and 4 and move the page viewer, > is disabled on step 4, ← back to step 1, Esc closes on the step the view ended on, no arrows for a single figure, no page errors.
- All 26 enlargeable figures still open and close at 1512 px and on a 390 px phone; the DTP deck page's 13 checks pass; no layout change on other pages; all 11 pages without sideways scrolling.

## 2026-12-17 — Round 68: iRhythm page "My part", no presentation wording, new home card figure

Applied directly by Claude in the chat, from the owner's written instructions.

**Asked**

1. `work/irhythm-ai-governance.html`: add a "My part" section before "The question", with the owner's sentence and the team line; delete every sentence that mentions "first presentation" or "our final", then check that the text still reads well.
2. `index.html`, iRhythm card: "−13%" becomes "−8.0 pts", the caption "vs. the market, 3 days around the FDA warning letter", and the screen-reader text to match.

**Agent produced**

- "My part" (same two-column chapter layout as "The question"), the owner's text word for word, with "Team: Sixian Song, Duyuen Zhao, Aiqi Wang, Yiqing Liu" below.
- Removed: "This page reflects our first presentation (November 2026)." with the sentence after it, "The final adds what moved the stock…", which only made sense with it; "This is where our final work picks up." In the footer credit, which also names the course and the data sources, only ", first presentation" was cut, so the credit stays. No other mention of either phrase on the site.
- Home card: figure "−8.0 pts" (the "pts" smaller, like the "%" before), caption as given, screen-reader text "The stock fell 8.0 percentage points behind the market over the three trading days around the FDA warning letter". The number is slightly smaller and the caption wraps to the left of the mini chart, so neither runs into it at 390, 700, 1024 or 1512 px. The figure matches the page ("IRTC fell 8.0 points behind the market" over the standard three days).

**Checked or changed**

- Home page rails and Projects checks pass; all 11 pages at 320 to 1440 px without sideways scrolling; site crawl without broken links.

## 2026-12-17 — Round 69: the iRhythm event table reacts to the pointer

Applied directly by Claude in the chat, from the owner's request (screenshot of the five-event table): "这边做交互，放上去有反应" — make the table interactive so it responds when the pointer is on it.

**Agent produced**

- `work/irhythm-ai-governance.html`, the table of events A to D (now `table.data.events`):
  - Pointing at the table draws a thin bar under every number, row by row. The bar length is the size of the move: the two return columns share one scale (largest is D, −12.7%), the volume column has its own (largest is C2, 5.6×). The bars retract when the pointer leaves, so the table at rest looks as before.
  - The row under the pointer gets a light blue background (deeper cream for the highlighted row C), its text turns solid black, its letter badge grows slightly with a ring, and its bars turn solid navy (teal for volume).
  - Pointing at a number column also underlines that column's header and darkens that column's bars in every row, so one measure can be compared across the five events.
  - On a phone, a tap on a row does the same; a second tap on the same cell or a tap outside the table clears it. Sideways scrolling of the table is unaffected.
  - With reduced motion turned on, the bars and highlights change without animation. Bar lengths are read from the numbers in the table by a short script at the end of the page; without it the table is simply static.

**Checked or changed**

- Hover on rows A, C and D at 1440 px and taps at 390 px (touch) behave as described, with no console errors; bars stay inside their cells.
- All 11 pages at 320 to 1440 px without sideways scrolling; every enlarged-image view still opens and closes.

## 2026-12-17 — Round 70: the name in the top bar is underlined again on hover

Applied directly by Claude in the chat. The owner asked why the underline that the earlier version showed when pointing at the name "Sixian Song" was gone.

**Agent produced**

- Cause: the earlier pages took the hover underline from `css/site.css` (`.brand:hover`: 2 px underline in #1747c4, offset 0.2em). The home page rebuilt in Round 38, Personal tools and the four reading pages (Becker's, College-Town, iRhythm, machine translation) do not load that rule, so their name had no hover state.
- Added the same underline: `.brand:hover` in `index.html`, `.nav-name:hover` in `tools.html`, and `html[data-reading] nav .name:hover` at the end of `css/reading.css` (now `?v=70` on the seven pages that load it). Pages that already had it (Pfizer daily, DTP, novel library, and the Schneider and vaccine pages in their own colours) are unchanged.

**Checked or changed**

- Pointing at the name on all 11 pages now underlines it; size, colour and layout of the name are otherwise unchanged.

## 2026-12-17 — Round 71: grey text made solid black (#111) across the site

Applied directly by Claude in the chat, from the owner's request: "全站的灰色文字（公司名、日期、页脚等）都改成纯黑 #111" — every grey text on the site (company names, dates, footers and so on) becomes solid black #111.

**Agent produced**

- Found the grey text by rendering all 11 pages at 1440 and 390 px and listing every text whose colour is a grey or blue-grey (not black and not a deliberate accent colour) on a light background, then traced each one to its rule.
- `index.html`: the grey colour variables `--ink-2`, `--muted`, `--faint` and `--copy`, plus the fixed greys on the internship captions and the "1–3 of 4" counters, are now #111. This covers the company names and dates in Experience, the nav links, the intro, card text, skills, languages and the footer. `css/hierarchy.css` (the emphasised card figures, breadcrumb and captions) likewise; now `?v=71`.
- `tools.html`: every grey text colour (nav, breadcrumb and its separator, intro, card text, the labels in the browser drawing, back link, footer) is #111.
- Becker's, College-Town and iRhythm pages: `--body` and `--muted` are #111, and so is the course credit in the footer.
- Machine-translation page: chips, publication details, credit and footer are #111.
- `css/reading.css` (`?v=71` on the seven pages that load it): the shared text and quiet colours, the lede, figure source lines, the Becker's chart figures, the Schneider hero footnote, the vaccine page's result and note lines, and the DTP page's note are #111.
- Kept as they are, because they are accent colours rather than grey: the blue eyebrows, highlighted words and numbers, the green text and figures on the Schneider page, the dark navy headings and tables on the vaccine page, and white text on dark bars or boxes. Timeline dots and other non-text greys (lines, dots, chart bars) are unchanged.

**Checked or changed**

- The same check at 1440 and 390 px now finds no grey text on any page; the home timeline, iRhythm page and tools page were looked at in the browser.

## 2026-12-17 — Round 72: animated dots in the home page Experience list

Applied directly by Claude in the chat, from the owner's request (screenshot of the Experience list): "这边点做成动效" — animate the dots.

**Agent produced**

- `index.html`, Experience timeline:
  - When the list scrolls into view, the vertical line draws from top to bottom (1.3 s) and each coloured dot pops in as the line reaches it, with a thin ring in the dot's own colour rippling outwards. It plays once per visit. The text is never hidden.
  - Pointing at a role enlarges its dot slightly, adds a soft halo in its colour and sends one ripple out.
  - A short script at the end of the page starts the reveal (IntersectionObserver). Without the script, or with reduced motion turned on, the list shows as before with no movement; the hover halo still appears without animation.

**Checked or changed**

- Frames taken during the reveal show the dots appearing in order from Pfizer down to Zhongshan Hospital, and the end state matches the static list; hovering the Schneider role shows the halo. No console errors.

## 2026-12-17 — Round 73: new text on the eight home page cards

Applied directly by Claude in the chat, from the owner's exact wording for each card. Only text in `index.html` changed; styles, structure, colours, layout and the rails are untouched.

**Asked and produced** (HTML copied as given)

1. Pfizer daily report: description now "I built a tool that turns the daily sales export into the **report my manager uses every morning**."
2. BenHealth: headline "Self-paid vaccines / carry the market"; figure "93.5%", caption "self-paid share of / 2030 value (simulated)"; description "I helped collect **vaccine dose data** for a model of China's vaccine market to 2030."
3. Schneider: headline "Policy is deciding / where labs get built"; figure "2×", caption "ICL testing market, / 2021 to 2025 forecast"; description "I researched healthcare policies and market data for **Schneider's sales team**."
4. DTP: title "Weekly pharmacy sales report"; description "My Windows app turns two weekly workbooks into one report, **checked before export**."
5. Becker's: figure "3.6×", caption "higher change rate / in flagged records".
6. Machine translation: description "I led a five-person study of machine translation in finance. It won a **national First Prize**."
7. iRhythm: caption "vs. the market around / the FDA warning letter"; screen-reader text "The stock fell 8.0 percentage points behind the market around the FDA warning letter"; description "I measured how the stock reacted to the FDA letter. Our team also traced its **AI risk disclosures**."
8. College-Town: figure "+7.6%", caption "UIUC, the fastest / rise of 11 campuses"; description "I built a website that answers ten questions about **35,442 home sales**, computed live from the data."

Each new figure matches its project page (93.5% of 2030 value; the 2025 forecast double the 2021 ICL market; 3.6× more title changes; UIUC +7.6%; five-person team and national first prize).

**Checked or changed**

- At 1280 and 390 px (fourth cards opened with the More work buttons): every description is at most two lines, every title one line, and on the Projects cards the figure and caption stay clear of the graphic on the right.

## 2026-12-17 — Round 74: four tag labels on the home page cards

Applied directly by Claude in the chat, from the owner's instructions. Only the tag text in `index.html` changed; nothing else.

- BenHealth card: "Forecasting" → "Excel".
- DTP card: "Reporting" → "Python" (the Pfizer daily card keeps its own "Reporting").
- Becker's card: "Human review" → "SQL".
- College-Town card: "Web" → "pandas".

**Checked or changed**

- At 1280 and 390 px (fourth cards opened with the More work buttons), every tag on all eight cards stays on one line and each card's tags stay in one row.

## 2026-12-17 — Round 75: Schneider "My part", plain-English terms on the two Pfizer pages

Applied by Claude in the chat; the owner reviewed the changes before they were committed. Text only, no invented content.

**Asked**

1. `work/schneider-healthcare-research.html`: add a "My part" section after the opening, formatted like the iRhythm page's, with the owner's sentence.
2. `work/pfizer-daily-sales-report.html` and `work/dtp-weekly-report.html`: explain abbreviations and company jargon in a few words where each first appears; ask about any term that is unclear.

**Agent produced**

- Schneider: new first section "My part" ("I researched China's healthcare policies and market data on medical labs and infectious-disease hospitals, and put the findings together for the sales team."), heading on the left and text on the right as on the iRhythm page, stacked on phones. A few lines of page-only CSS lay out this section; nothing else on the page changed.
- Pfizer daily report: "franchise (the lung cancer business)", with the meaning confirmed by the owner; "PowerPoint charts built with think-cell (a chart add-in for PowerPoint)"; "Attainment (sales as a share of the monthly target) … units (boxes sold) …".
- DTP report: "DTP contribution (DTP's share of total sales)", "Codex (an AI coding assistant)", "time progress (how much of the month has passed)", "QA (quality) checks", "think-cell (a chart add-in for PowerPoint)", "PyInstaller (a tool that turns Python code into a program)". "BAI" removed from the text at the owner's request ("one DTP workbook"). DTP, TTH and AP were already explained on the page. The screenshots, animations and video still show the tool's own labels, which the owner chose to leave.

**Checked or changed**

- All 11 pages at 320 to 1440 px without sideways scrolling; the new section checked at 1280 and 390 px.

## 2026-12-17 — Round 76: one navigation, one back link, phone fixes

Applied by Claude in the chat; the owner reviewed screenshots at 390 and 1280 px before the commit. UI only; no content or overall style changed.

**Asked**

1. The same top navigation on every page as on the home page (Sixian Song | Work | About | LinkedIn | Email), shown directly on phones with no Menu button.
2. The same "← All work" back link (to the home page's #work) in the same place above the title on every project page, replacing the "Projects / …" breadcrumbs (Becker's, iRhythm, College-Town), "← Projects" (machine translation) and "Home / Personal tools" (tools page).
3. iRhythm event table on phones (under 600px): hide "Filing" and "3-day, market model" so "What became public" is wider; if it still does not fit, add "Swipe to see more →" above it.
4. Home Experience list on phones: every date on its own line under the role.
5. Tap targets on phones at least 44px tall ("← All work", the "Full size" buttons, the step dots), enlarged with padding only, with no visible change.

**Agent produced**

- New `css/nav.css` (`?v=76`), linked from `tools.html` and all nine project pages. It holds a copy of the home page's navigation (same sizes, spacing, hover states and phone layout, LinkedIn and Email as icons below 520px), and the shared `a.back-all` link. The old navigation markup, the Menu buttons and the breadcrumbs were replaced. `js/site.js` already does nothing when no Menu button is present. The navigation lines up with each page's own text column. The back link sits directly under the navigation, with its text 12px below it and 26px above what follows, on every page. On the tools page this removes the header's top padding, so its title moved up.
- `work/irhythm-ai-governance.html`: under 600px the two columns are hidden, the cells are tighter, the headers and dates may wrap (the month and day stay together), and the comparison bars follow the new padding. The table fits without scrolling at 390px. A "Swipe to see more →" line appears above it only when the table is still wider than its box (for example at 375px, or 600 to 760px where the full table scrolls).
- `index.html`: under 600px each Experience row stacks, with the date under the role.
- `css/zoom.css` (`?v=76`): on touch screens and under 768px the "Full size" button gets an 8px transparent ring of padding (45×45, or 104×44 with its label). The visible pill is drawn inside the ring, so its size and position are unchanged. `css/site.css` (`?v=76`): under 40em each step dot is 44px tall through transparent padding, and the dot itself is drawn at its usual size.

**Checked or changed**

- At 1280 and 390 px, the navigation and back link are in the same place on all ten pages, and the navigation links have the same measured sizes as on the home page.
- All 11 pages at 320 to 1440 px without sideways scrolling; every enlarged-image view opens and closes; the Pfizer step arrows pass 14/14; no broken links.
- On a touch phone, tapping the top edge of a step dot and the corner of a "Full size" button both work.

## 2026-12-17 — Round 77: a light hover on the vaccine page's "By vaccine" table

Applied directly by Claude in the chat, from the owner's request: "这个表里也做交互，不用很夸张，有点淡淡的反应就行" — interaction on this table too, nothing dramatic, just a light response.

**Agent produced**

- `css/vaccine.css` (`?v=77` on the vaccine page): on screens with a mouse, the row under the pointer gets a very light blue tint. Its I/II class tag gets a thin soft ring, and the matching Class I or Class II total row at the bottom deepens slightly. Pointing at a total row deepens it the same way. Transitions are 0.2 s, and none with reduced motion. CSS only, so it keeps working when the table is rebuilt after the assumptions change. Phones are unchanged.

**Checked or changed**

- Hovering Influenza (Class II) and DTaP (Class I) tints the row and the right total row, and everything returns to normal when the pointer leaves; no console errors.

## 2026-12-17 — Round 78: vaccine names on one line in the "By vaccine" table

Applied directly by Claude in the chat. The owner asked why "Pneumococcal conjugate (PCV13)" took two lines, with its II tag on the second, and wanted it on one normal line.

**Agent produced**

- `css/vaccine.css` (`?v=78`): from 600px wide, each vaccine name and its class tag stay on one line; the first column takes the room it needs, and the table still fits its card.
- `js/vaccine-model.js` (`?v=78`): the last word of each name and its tag are kept together. On phones, where four columns leave too little room, a long name can still wrap, but the tag never ends up on a line by itself.

**Checked or changed**

- At 600, 1024 and 1280px, all 14 names sit on one line; at 320 to 390px only Japanese encephalitis, Meningococcal polysaccharide and Pneumococcal conjugate (PCV13) wrap, and no tag is left alone. No sideways scrolling at any width and no console errors.

## 2026-12-17 — Round 79: iRhythm answer line, DTP "Before the tool"

Applied by Claude in the chat; the owner reviewed screenshots before the commit. Text only, in the owner's words.

- `work/irhythm-ai-governance.html`: under the title and before the intro paragraph, a new paragraph in the same intro style: "Our answer: iRhythm's AI risk disclosures became more detailed over time, but public records are not enough to show that its AI controls work in practice." One page rule adds 12px between the two intro paragraphs; otherwise they would touch.
- `work/dtp-weekly-report.html`: a new section "Before the tool" between "About the tool" and "The key rule", built like its neighbours: "Before the tool, the report was made by hand every week: the numbers were prepared in Excel, then copied into the think-cell charts of a 17-slide PowerPoint deck, for the whole country and each key province." No time figures added.

**Checked or changed**

- Both pages at 1280 and 390 px without sideways scrolling; section order on the DTP page is About the tool, Before the tool, The key rule, How it works.

## 2026-12-17 — Round 80: Schneider, DTP and Pfizer daily pages trimmed

Applied by Claude in the chat after the owner approved a written plan ("按建议") and reviewed screenshots. Text only; no new facts; styles and layout unchanged.

- `work/schneider-healthcare-research.html`: the body is now three blocks. 01 Market & policy is unchanged. 02 "Why labs need such reliable power" keeps only the office / data center / medical lab comparison: the "Standard" (GB) row and the hospital-lab vs ICL comparison were removed. 03 "Where the demand lands" (kicker now "Industry chain and regions") keeps the chain and the three region types, and opens with the page's existing sentence on China's tiered infectious-disease treatment network. The P1–P4 power-class section and the two-hospital section (with the 1+5+N diagram and the −10 to −20 Pa and 24-hour cards) were removed. The opening chart and My part are unchanged.
- `work/dtp-weekly-report.html`: "What it does" was merged into "How it works" and removed. Step 1 now names the two workbooks; Step 2 lists what the run builds; Step 3 is the one place that describes the Excel and 17-slide deck export, and now also mentions the "chart data" sheet and the chart check. "Packaged as a Windows .exe" keeps only why and how it was packaged and how to open it. "The team used it." moved to the end of "About the tool".
- `work/pfizer-daily-sales-report.html`: the opening note is now one sentence, "All figures, files and screenshots on this page are simulated." "About 2 hours" remains only in the subtitle and in "The result". The result caption reads "Before and after, every working day and at the start of each month." The repeated "All figures in the video are simulated." was removed from the video caption.

**Checked or changed**

- All three pages at 1280 and 390 px without sideways scrolling or console errors.

## 2026-12-17 — Round 81: sharper images, especially in the large view

Applied directly by Claude in the chat. The owner noted that some images were still not sharp enough, especially after opening the large view.

**Agent produced**

- Measured every image on all pages at 1512 px with 2× pixel density, inline and in the large view (image pixels per screen pixel; 1.0 is fully sharp on a Retina screen). Rebuilt the ones below about 0.9 wherever a sharper source exists:
  - Novel library: the two note animations were recorded again at 2.8× (in slow motion, so they stay smooth): 1074 → 2150 px wide, 0.51 → 1.02. The image-viewer animation likewise: 1968 → 2816 px, 0.70 → 1.00. The library screenshot was made from the 2880 px original: 1600 → 2880 px, 0.57 → 1.02. The save animation now uses its full 2560 px frames: 0.70 → 0.91. Same framing and content as before.
  - DTP: the Step 3 export picture was rendered again at 2× from its source page: 2059 → 2944 px, 0.70 → 1.00.
  - Pfizer daily report: the "background" slide and the before/after result graphic were only 1920 px video frames. Both were redrawn at 3840 px with the same fonts (Lora and Inter), text, colours and layout, checked against the originals by overlay: 0.65 → 1.30.
- Updated the width/height attributes (same aspect ratios, so no layout change) and the `?v=` numbers of every replaced file.

**Not changed (no sharper source)**

- iRhythm's two charts (1548 and 1680 px) are the largest versions in the team deck, so they still soften in the large view (about 0.6). The pivot-table screenshot on the Pfizer page is a 1920 px frame of the original screen recording (0.65). The Pfizer step animations (0.84–0.91) and the DTP step 1–2 pictures (0.93) are close to sharp and were left as they are.

**Checked or changed**

- All 11 pages at 320 to 1440 px without sideways scrolling; every large view opens and closes at 1512 and 390 px; the Pfizer step arrows pass 14/14.
