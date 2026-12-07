# Production Check — Vercel Deployment

**Project:** `portfolio-sivabalaa`
**Project ID:** `prj_6h3vxRiYFVf7ud4yx1sv27dXQITT`
**Team:** `siva-balaas-projects`
**Production domain:** https://devfolio-sivabalaa.vercel.app
**Repository:** https://github.com/shiva30122/Devfolio_SivaBalaa
**Branch:** `main`
**Status:** ✅ **READY — build and deployment successful**
**Last checked:** 2026-12-08

---

## 1. What happened

| Step | Commit | Result |
|---|---|---|
| Last deploy before this session | `ddcd554` | ✅ Ready (old site) |
| All feature commits (CDC, logos, Linux, resume…) | `37557cf` → `e30d8d9` | ❌ **Build Failed** in **4 seconds** |
| Fix commit | `4f28478` | ✅ **Ready** — current production |

Every deploy after `ddcd554` failed **before building anything**. The code was never the problem —
GitHub always had the correct files.

---

## 2. The error

Vercel deployment `e30d8d9` failed with this single error:

```text
Build Failed
Found invalid or discontinued Node.js Version: "20.x".
Please set Node.js Version to 26.x in your Project Settings to use Node.js 26.

Duration: 4s
Environment: Production
Source: main · e30d8d9
```

Build log:

```text
03:53:32  Running build in Washington, D.C., USA (East) – iad1
03:53:32  Build machine configuration: 2 cores, 8 GB
03:53:32  Cloning github.com/shiva30122/Devfolio_SivaBalaa (Branch: main, Commit: e30d8d9)
03:53:35  Cloning completed: 3.282s
03:53:36  Found invalid or discontinued Node.js Version: "20.x".
          Please set Node.js Version to 26.x in your Project Settings to use Node.js 26.
```

### Root cause

The Vercel **Project Settings** still pinned **Node.js `20.x`**, which Vercel has discontinued.
Vercel validates the Node version at the very start of every build, so the deployment died in 4 s
without ever touching the HTML/CSS/JS.

---

## 3. The fix

Added a root `package.json` pinning a supported Node version. Vercel gives `engines.node`
**precedence over Project Settings**:

> "You can define the major Node.js version in the `engines#node` section of the `package.json`
> to override the one you have selected in the Project Settings."
> — https://vercel.com/docs/functions/runtimes/node-js/node-js-versions

```json
{
  "name": "devfolio-sivabalaa",
  "version": "1.0.0",
  "private": true,
  "description": "Siva Balaa portfolio — static HTML/CSS/JS site",
  "engines": {
    "node": "26.x"
  }
}
```

Commit:

```text
4f28478  [vercel] pin Node 26 via package.json engines to fix build
```

Vercel now shows in Deployment Settings:

```text
Node.js Version: 26.x 20.x
                         ^ override active
Status: Ready
Domains: devfolio-sivabalaa.vercel.app
```

---

## 4. Live verification (after deploy)

Command used:

```bash
curl -s https://devfolio-sivabalaa.vercel.app/js/data.js | grep -oE \
  "Senior Game Developer|CDC IT SOLUTIONS PVT LTD|Zorin OS 18.1|XPG 32GB|MAONO microphone|Online Programming & Game Development Instructor|Project Preview" | sort -u
```

Result — every new marker is present:

```text
CDC IT SOLUTIONS PVT LTD
MAONO microphone
Online Programming & Game Development Instructor
Project Preview
Senior Game Developer
XPG 32GB
Zorin OS 18.1
```

Asset sizes served by production (match local commit `e30d8d9`):

| File | HTTP | Bytes |
|---|---|---|
| `index.html` | 200 | 14,982 |
| `js/data.js` | 200 | 47,852 |
| `js/main.js` | 200 | 34,339 |
| `css/main.css` | 200 | 37,049 |
| `SivaResumeNew.pdf` | 200 | 267,484 (5 pages) |
| `assets/Images/cdc-logo.png` | 200 | 16,906 |
| `assets/Images/sharmi-inc-logo.png` | 200 | 118,446 |
| Cache-bust version | — | `?v=20261208m` |

---

## 5. What this deployment contains

### Experience timeline
- **CDC IT SOLUTIONS PVT LTD** — Senior Game Developer, ONSITE, CHENNAI, INDIA,
  `SEP 2026 - PRESENT`, green `ONGOING` badge, CDC logo
  - 9 bullets: Junior Agent Family Mission, reusable Unity Editor plugins, StoryTool,
    mini-game integration, IAP coin shop, scene loading/freezing + optimization,
    end-to-end GDD ownership, task distribution / 48-hour deadline, first onsite role
  - 3 achievements (incl. CODE_V credit for reusable tooling)
  - 12 tech tags incl. Scene Management / Scene Optimization / Mobile Optimization
  - **Notice Period timer** — 30 days from 08 DEC 2026, ends **07 JAN 2027**,
    live `d / hh:mm:ss` countdown + today's date in 24-hour format
- **Revival Mastery** — Online Programming & Game Development Instructor,
  `JULY 2026 - PRESENT`, 7 CV bullets, Revival logo
- **CODE_V** — Game Developer / Programmer, `JAN 2026 - AUG 2026`
- **SharMi Inc** — Founder & CEO, `2025`, SharMi hexagon logo
- **RATHERGAMES : HANUL** — Unity Junior Game Developer, `SEP 2024 - NOV 2025`

### Command Center (`#setup`)
- CPU: Intel i7-14700K (20 Cores / 28 Threads)
- GPU: NVIDIA RTX 4060 Ti 16GB (128-bit, 288 GB/s)
- RAM: XPG 32GB DDR5 @ 6000MHz (2 × 16GB)
- Storage: 2TB Crucial P3 Plus NVMe Gen 4 (2 × 1TB) + 1TB HDD
- Monitor: 2 × Samsung monitors (32-inch + 27-inch)
- Mic: MAONO microphone
- OS: Zorin OS 18.1 (Ubuntu/Debian-based), 100% daily driver
- Windows: Available if preferred by the company
- **Setup gallery:** `CURRENT SETUP` (new photo) + `PREVIOUS SETUP`, each opens a captioned lightbox
- **Why Linux** block: lower GPU use · 30 s no-change rebuild · 2:40 for a 2 GB APK ·
  antivirus slowdown on Windows · 10 iterations 3 min vs 8+ min · ADB same ·
  Unity/Godot/Unreal stable without PC restart · local LLM flexibility · mission
- **Beyond Work** block: creates games over playing · custom ROM / EDL-BROM tinkering ·
  local LLM experiments

### Other
- **Resume** replaced with the new 5-page PDF (CDC Senior, Revival, Linux)
- **Bug fixes:** duplicate IDs `#vision` / `#setup` no longer wipe the section headings,
  the PC-setup lightbox works again, footer "Play" link, single primary hero CTA
- Cache-busted assets: `?v=20261208m`

---

## 6. Verification URLs

| Page | URL | Check |
|---|---|---|
| Home | https://devfolio-sivabalaa.vercel.app/ | loads, hero, nav |
| Experience | https://devfolio-sivabalaa.vercel.app/#experience | CDC first, ONGOING, notice timer |
| Setup | https://devfolio-sivabalaa.vercel.app/#setup | Command Center, Why Linux, Beyond Work |
| Skills | https://devfolio-sivabalaa.vercel.app/#skills | SQLite + HTML/CSS/JS = Experienced |
| Resume | https://devfolio-sivabalaa.vercel.app/SivaResumeNew.pdf | 5 pages, 267,484 bytes |

---

## 7. Rollback

Production is deployed from `main`. To roll back:

```bash
git revert 4f28478      # removes the Node pin (deploy will fail again on Node 20.x)
# or, for content rollback:
git revert <commit>
git push origin main
```

Previous known-good commit before this session: `ddcd554`
(but that build has none of the new content).

---

## 8. Prevention notes

1. **Node.js version is deprecated over time.** When a new project is created, verify
   **Settings → Build and Deployment → Node.js Version** (not the *General* tab).
2. If the dropdown is hard to find or the project is static, pin it in `package.json`:
   `"engines": { "node": "26.x" }` — this overrides Project Settings.
3. A 3–4 second failed build almost always means a **pre-build environment check**
   (Node version, install command, missing repo access), not your code.
4. `vercel.json` in this repo only sets cache headers — it does not control Node version.
5. Always confirm with `curl` against the production domain; a "Ready" status with stale
   files would mean the deployment isn't the one serving the domain.

---

## 9. Status summary

```text
Repository      : clean, main = 4f28478
Vercel build    : READY (26.x override active)
Production      : devfolio-sivabalaa.vercel.app
Content check   : PASS (all new markers present)
Assets          : PASS (all 200, sizes match)
Resume          : PASS (267,484 bytes, 5 pages)
Open issues     : none
```
