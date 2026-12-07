# PLAN — Add CDC IT Solutions to Experience Timeline

SESSION: 2026-12-08_01-10-59
FEATURE: 02_cdc-company
BRANCH: main
BASE SHA: ddcd554

---

## GOAL

Add exactly ONE new company to the Work Experience timeline:
`CDC IT SOLUTIONS PVT LTD.`

Nothing else changes: no new project card, no new section, no CSS, no HTML, no JS.

---

## UNDERSTOOD

- New company entry only ("one ok")
- Facts sourced from the user's own public LinkedIn posts (Junior Agent Family Mission + resignation post)
- Role, dates, location, badge must be declared by user, not inferred
- Existing 4 entries stay untouched

---

## SCRIPTS I WILL TOUCH

| File | Change |
|---|---|
| `js/data.js` | +1 object in `EXPERIENCE` array, placed first (newest) |

## SCRIPTS I WILL NOT TOUCH

`js/main.js` (renderer already handles every field) · `index.html` · `css/*` · `game.html` · `404.html`
`assets/**` · all PDFs · all docs · every existing data entry

---

## DECLARATION CONTRACT (exact names)

```
id          : "cdc"
role        : <USER DECLARES>
company     : "CDC IT SOLUTIONS PVT LTD"
companyMeta : <USER DECLARES>          default "CHENNAI, INDIA"
dates       : <USER DECLARES>
badgeClass  : <USER DECLARES>          default "plain"
ongoing     : <USER DECLARES>          default false
logo        : null
companyUrl  : <USER DECLARES>          default null
setup       : null
docs        : []
links       : []
```

Renderer mapping (existing code, no change):
- `role` -> `.tl-card__role`
- `company` + `companyMeta` -> `.tl-card__company`
- `dates` -> `.tl-badge tl-badge--<badgeClass>`
- `ongoing` -> green `ONGOING` badge
- `bullets` -> `.tl-list li`
- `achievements` -> "Achievements" sub-list
- `tags` -> `.tag--accent` chips
- `docs` -> PDF buttons (none)
- `links` -> external buttons (none)

### Delete list
None. Purely additive.

---

## TEXT SCENARIOS

### Scenario 1 — Timeline renders with new entry
Input: open `index.html#experience`
Expected: CDC card appears FIRST (above Revival), correct role/company/dates,
badge color per declaration, 5 bullets, achievements list, 9 tech tags, no logo,
no PDF buttons, no link buttons.

### Scenario 2 — Empty optional fields
Input: `logo: null`, `companyUrl: null`, `docs: []`, `links: []`
Expected: renderer skips the image, skips the company anchor, shows no empty
action row. No `undefined` or `null` text on screen.

### Scenario 3 — Mobile 375px
Input: timeline at mobile breakpoint
Expected: `.tl-card__head` stacks vertically, long bullets wrap, tags wrap,
no horizontal overflow.
