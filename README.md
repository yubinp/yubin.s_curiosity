# Yubin Park — Product Design

Current version: **2.7.0 · 케이스 페이지 그리드: 폭 두 개** (2026-12-11). Previous: 2.6.0 · 사람 말투로 다시 쓴 케이스 문장.

Hidden door: on the About page in Korean, drag the footer name onto the logo to open `versions.html` (desktop only). The page lists the major versions first, with every version under a fold. History in [CHANGELOG.md](CHANGELOG.md).

Visitors see a clean site. Red TODO boxes, version outlines, source requests and orange decision points appear only in the edit view: add `?versions=1` to any page URL. The "Hide edit marks" button switches that tab back to what visitors see.

Reviewed public limitations and honest captions (e.g. "Not an original production screen") carry `data-public-note`, so the TODO detector skips them. Put internal to-dos in an editor-only `aside.v15-editor-gap`, never in visitor copy.

## Versioning
MAJOR.MINOR.PATCH — bump one number per change merged to `main`.
Name each version `X.Y.Z · <what changed>` and use the same name in the PR title and CHANGELOG, so it can be searched later.
With every release, update `SITE_VERSION` in `public/portfolio.js` (the footer on every page reads it), push a branch `v/X.Y.Z` at the merge commit so Vercel keeps that version at its own preview address, and add a row to `public/versions.html` (private, unlinked index of all versions).
- **MAJOR** (1.x → 2.0.0) — big shift: new concept or mood, site structure, or case lineup. 크게 바뀔 때만.
- **MINOR** (1.2.0 → 1.3.0) — visible content change: new copy direction, new section, case rewrite. 내용이 눈에 띄게 바뀔 때.
- **PATCH** (1.2.0 → 1.2.1) — small fix: typo, link, image swap, spacing. 작은 수정.

Before 1.0.0, numbers (up to "version 19") were ChatGPT Sites save counts, not releases.

## Layout rule
Every page-level block uses the same edge: `--page` (max content width, 1440px) and `--gutter` (smallest side margin) in `portfolio.css`. Do not give a section its own side margin. Before every PR, run `node scripts/check-edges.js` with the local server on port 8765; it must print `blocks off the edge: 0`. Check wide screens (1920, 2560) as well as phone and laptop.

## Type and surface rule
Home, case pages and Lab share one scale: 12 label · 15 body and cards · 18 question and lead · 22 box title · 32 section or big figure, plus Boldonse for display headlines only. Weights 400 and 500. Radii: 28 cover or sheet · 16 panel · 20 picture · 999 pill. One glass surface per page section at most (Home sheets, case cover); other panels are flat, and a card inside a panel is a top rule, not another box. Mock screens and live demos keep their own sizes. Nothing visitor-facing under 12px except the footer copyright line.

## Voice rule
Case copy uses three voices by position. Boldonse headlines: short and memorable. Questions, leads, body and boxes: plain and concrete (who did what, with real nouns). The closing line of a case: a quiet first-person note, British understatement. Avoid "X, not Y" contrasts (one per page at most), long dashes, lists of three by habit, and abstract nouns where a concrete one exists. Korean follows the English in 반말.

## Edit
All current page content and styles are in `public/`.
- Home: index.html (hero → case sheets → intro and numbers → method → lab; sheet scroll and page tint in home-sheets.js, thumbnails in assets/thumb/)
- CTR: ctr.html
- Catalina: krust.html
- Admin: system.html
- Lab: research.html
- About: info.html
- Styles: portfolio.css
- Interactions and language: portfolio.js

Edit the HTML/CSS/JS directly in VS Code, Claude Code, or another editor. English copy is in data-en attributes; Korean copy is in the HTML. Keep both in sync.

## Preview
Run `python3 -m http.server 8000 --directory public` and open http://localhost:8000. For local previews, use .html paths.

## Vercel deployment
Import the GitHub repository into Vercel. Select Framework Preset: Other, no build command, Output Directory: public. The supplied vercel.json enables clean URLs such as /ctr and /krust. Deploy from main.

## Important
This is the current working portfolio, including review borders and TODO notes. It has not been editorially finalised. Preserve existing content and ask Yubin before deleting it. The older Python generators are intentionally not used here because regenerating pages would overwrite recent edits. This portable copy does not automatically sync back to ChatGPT Sites.

## v1.4 editorial review
Open a preview URL with `?versions=1` to highlight v1.2 / v1.3 / v1.4 ★ material. Purple v1.4 ★ annotations are only visible in version review mode and identify evidence to verify; normal portfolio visitors do not see them. The version toggle persists in the current browser tab. See [v1.4 Evidence Checklist](docs/V1.4_EVIDENCE_CHECKLIST.md) and the [full six-page image placement audit](docs/V1.4_IMAGE_AUDIT.md) for the four-point decision narrative rubric and the Figma card-transition specification. The original Figma frames and provenance-safe Framer persona have not been delivered to this branch; do not represent conceptual comparisons as contemporaneous work.

## v1.5 editorial review (merged 2026-11-09)
The approved Home Hero now begins **“What we see is only part of the story.”** The duplicated CTR/pasta reframe is removed; the Hero links to Selected Work. Seven repeated author-facing design-rationale notes were cut from Admin and Catalina. See [v1.5 six-page argument audit](docs/V1.5_ARGUMENT_AUDIT.md) for what still needs evidence and what should be removed or consolidated in subsequent passes. `?versions=1` reveals v1.5 and prior editorial annotations.

### Additional v1.5 working changes
The Home now joins the three cases with an explicit **observation → question → decision** rationale (a retrospective synthesis, not a named historical framework). CTR, Catalina, Admin and Lab each include a concise **why this method → how used → effect/limitations → transferable principle** explanation, with eight explicit source gaps visible **only** under `?versions=1`. The version-review selection persists across internal navigation, including new tabs. Case-specific evidence remains unverified where documented. Merged to `main` as PR #5 on 2026-11-09.


## Background studies
The comparison page `public/space-preview.html` keeps all alternatives and URL controls. Temporary live dark-mode choice: `space=color&saturation=32&size=54&amplitude=100&stars=100&light=100&speed=100&hue=0&tone=74`. The original backdrop remains for light mode and the comparison frame. PR #35 is not merged by this change. Typography remains unchanged.


Typography comparison: `type-preview.html` lets Yubin adjust the seven Geist roles, two Boldonse title sizes and the About subheading in actual pages. Desktop/mobile sizes are separate. Save locally or share URL parameters; these values do not change live typography. The canvas now reads each page’s existing `--g1`–`--g4` palette.


Selected typography from the shared URL is now live. Large title 77/30px, line 1.85, tracking -0.07em; page/section title 54/32px, line 1.6, tracking -0.07em; lead weight 550. Other seven-role proposal values and About 32/22px are included; Korean body line 1.7. The comparison page remains available for future adjustments.

Korean glyphs now use Pretendard Variable v1.3.9 (dynamic subset, official CDN); Geist/Boldonse remain first for Latin. The type comparison uses the same Korean fallback. Typography values and per-case background palettes remain unchanged.


Desktop hero (761px+) is back to the 2.0.11 layout as of 2.0.13 (2.0.12's two-column hero was rolled back). Phone homepage remains unchanged pending mobile concept selection. About hero uses the same horizontal page edge as Lab.
