# AGENTS.md

Rules for any agent working in this repository. This is Sixian Song's personal portfolio website, published at https://sixiansong.github.io/. Employers will read it, so everything must be proofread and professional.

## Technology
- Plain HTML, CSS and JavaScript. No build step and no framework.
- Shared styles live in `css/site.css`. Use JavaScript only where it is needed, such as the phone menu (`js/site.js`).
- `index.html`, `projects.html` and `tools.html` are final designs from the owner, each a single file with its own inline styles (they do not load `css/site.css`). Do not restyle them or change their colours, fonts or text; change them only when the owner asks.
- Every stylesheet and script link carries a version query, for example `css/site.css?v=27`, because browsers and GitHub Pages cache these files for several minutes. Raise the number on every page whenever a CSS or JS file changes.
- GitHub Pages publishes the repository root from the `main` branch. Use relative paths, and match the exact upper and lower case of file names.

## Content
- Never invent facts or numbers. Every claim on the site must come from text the owner gave you or from files in this repository.
- If a page shows sample or illustrative data, label it as sample data on that page.
- Never put phone numbers, home addresses, passwords, API keys or private documents (such as a resume file) in the repository.
- Nothing on the site may be downloadable: no `download` attributes, no links to .xlsx, .csv, .pdf, .zip or .docx files, and videos use `controlslist="nodownload"`. Images that open at full size are fine.
- Credit group work, data sources and other people's code on the page where they are used.
- No placeholder text, no leftover agent or AI wording, and no raw code dumps on the site.

## Design
- All text is solid black (`#000` or `#111`) on a light background. Never use grey text. Show hierarchy with size and weight instead.
- Exception: the vaccine model page has its own stylesheet, `css/vaccine.css`, and uses black text with blue accents (headings, numbers, chips, chart lines and the wave background); it must not use grey text. The Schneider research page has its own stylesheet, `css/schneider.css`, and uses black text with green accents (headings, numbers, chips, chart bars and the globe backgrounds); it must not use grey text.
- Every page must work at 375 px wide: readable without zooming, nothing cut off, no sideways scrolling, and navigation that works on a phone.
- Images: compressed (WebP, or JPEG/PNG under about 400 KB each), with alt text and width and height set.

## Process
- Work in small steps with small commits and clear messages.
- Add an entry to `AGENT_LOG.md` every round.
- Open a pull request into `main` at the end of each round.
- Keep test screenshots and other scratch files outside the repository (for example in `/tmp`). Commit only images that the site uses.
