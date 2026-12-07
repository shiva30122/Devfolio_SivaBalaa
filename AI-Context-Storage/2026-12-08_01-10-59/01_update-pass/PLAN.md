# PLAN — Portfolio Update Pass (bug-only, no new features)

SESSION: 2026-12-08_01-10-59
FEATURE: 01_update-pass
BRANCH: main
BASE SHA: ddcd554

---

## GOAL

Make the existing portfolio render correctly. Fix only what is broken.
No new sections, no new projects, no new jobs, no redesign, no content rewrites.

---

## UNDERSTOOD

User declared: "updating only, nothing else". Interpretation contract:
- Edit existing code paths only.
- All data in `js/data.js` stays byte-identical.
- All copy, all facts, all assets stay untouched.
- No new files in `js/`, `css/`, or page markup beyond the hooks listed below.

---

## SCRIPTS I WILL TOUCH

| File | Change |
|---|---|
| `index.html` | Rename 2 duplicate hook IDs. Add 1 footer link. Change 1 CTA class. |
| `js/main.js` | Point `renderVision` / `renderSetup` at renamed hooks. Add interval guard in game-load path if needed. |
| `css/main.css` | Remove duplicate `.modal__media-wrap` block (2 lines). |
| `game.html` | Obstacle DOM tracking, resize redraw, real redirect, loop guard. |

## SCRIPTS I WILL NOT TOUCH

- `js/data.js` — zero edits (content source of truth)
- `css/responsive.css` — zero edits
- `404.html` — zero edits
- `vercel.json`, all PDFs, all `assets/**`
- `ADDITIONS_PLAN.md`, `UPGRADE-WEBSITE/*.md`, `Old-Codes/**` (stale docs left as-is)
- `Siva Resume*.pdf`

---

## DECLARATION CONTRACT (exact names)

### Bug B1 — duplicate `id="vision"`
- HTML: `<div class="vision-section" id="vision">` -> `id="vision-content"`
- JS: `renderVision()` selector `$("#vision")` -> `$("#vision-content")`
- Section keeps `id="vision"` (nav/deeplink anchor preserved)

### Bug B2 — duplicate `id="setup"`
- HTML: `<div class="setup-grid" id="setup">` -> `id="setup-grid"`
- JS: `renderSetup()` selector `$("#setup")` -> `$("#setup-grid")`
- Section keeps `id="setup"`; lightbox markup survives

### Bug B3 — orphan game page
- Add footer link: `<a href="game.html">Play</a>` inside `.footer__links`
- No nav change (nav overflow risk at 1024-1180px)

### Bug B4 — nav gaps (REJECTED, no code)
- `#work-style`, `#vision`, `#setup` reachable by scroll. Adding 3 nav items would overflow
  between 1180px and 1024px. No change. Logged as accepted behavior.

### Bug B5 — game.html obstacle DOM desync
- Add `el` property to obstacle object: `obstacle.el = el` in `drawObstacle()`
- `updateObstacles()` writes `obstacles[i].el.style.top` instead of `querySelectorAll(...)`
- `setupCanvas()` re-draws live obstacles after clearing rows
- Player element stored in `playerEl`, redrawn the same way

### Bug B6 — fake redirect
- `startRedirectCountdown()`: at 0 -> `window.location.href = "index.html#projects"`
- Text stays "Redirecting in N..." (now true)

### Bug B7 — lightbox (resolved by B2)
- No extra code. Backdrop + X + Escape already bound in `initLightbox()`.

### Bug B8 — two primary CTAs
- Second hero CTA `Contact Info`: `btn btn--primary` -> `btn btn--ghost`

### Race guard R1 — stacked game loops
- Module-level `let gameInterval = null;`
- `startGame()` starts with `clearInterval(gameInterval); gameInterval = null;`
- `startGameLoop()` assigns `gameInterval = setInterval(...)`, sets to null on game over
- `startRedirectCountdown()` clears a previous redirect interval before starting

### Delete list
- `css/main.css:485` duplicate `.modal__media-wrap { position: relative; }`
- `js/main.js` line using `querySelectorAll('#row' + lane + ' img')` inside `game.html`

---

## TEXT SCENARIOS

### Scenario 1 — Page load, all sections render (happy path)
Input: open `index.html`
Expected:
- Vision section keeps `<h2>Future Vision</h2>` + eyebrow + card
- Setup section keeps `<h2>Command Center</h2>` + image + specs + working lightbox
- Footer shows new "Play" link -> `game.html`
- Hero has exactly one `btn--primary` (Download Resume) and one `btn--ghost` (Contact Info)
- Console: zero errors

### Scenario 2 — Old broken behaviour (error, reproduced for proof)
Input: current `index.html` in browser
Expected (before fix): `#vision` and `#setup` headings missing from DOM after boot;
lightbox element absent; clicking "Click to enlarge" does nothing.

### Scenario 3 — Game retry spam (edge/race)
Input: on `game.html`, press Re_Try 3 times during the 3-2-1 countdown
Expected: exactly one game loop; no doubled obstacle speed; no stacked redirect intervals.
At game over: exactly one redirect to `index.html#projects`.

---

## APPROVAL GATE

Say `APPROVE` to write code.
Say `APPROVE but change X to Y` to adjust one item first.
Anything else -> no code.
