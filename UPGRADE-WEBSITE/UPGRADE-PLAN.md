# 🚀 UPGRADE-WEBSITE — Complete Professional Remodel Plan
**Project:** Siva Balaa Portfolio v2 (professional rebuild from scratch)
**Status:** PLAN ONLY — no code yet
**Rule:** Same content, same assets, same facts. NEW professional design, structure & logic.

---

## 1. WHY WE'RE REBUILDING

Current site problem: it's 100% "game arcade" themed (splash screen, particles, neon glow, glowing hints,
"mission log" cards). It only showcases you as a **game developer**, but your real profile is wider:
- 🎮 Game Developer (RatherGames, CODE_V)
- 💻 Application / Software Developer (ShopBilling, ShopCalculator, VegCal)
- 🧑‍🏫 Online Teacher (Revival Mastery — Delhi education platform)
- 🏢 Founder & Instructor (SharMi Inc — trained 12 college students in Unity)
- 🎨 Future Vision: visual-novel game creator

**Goal:** one clean, professional portfolio that shows ALL of this — without losing your story or assets.

---

## 2. WHAT STAYS (assets & content — reused 100%)

| Type | Items |
|---|---|
| Images | Profile.png, Code_V.jpg, project screenshots, Workstyle icons, PC.jpeg, all assets/ |
| Videos | Intro.mp4, FPSVideo.mp4, 2D_Puzzle.mp4, Apex.mov, Cal.mov, Shop Calculator videos, 0823(1).mp4 |
| Audio | Love.mp3, Win.mp3, Close.mp3 |
| PDFs | All 4 resumes + RatherGames joining offer & experience certificate |
| Facts | Every project description, every job detail, achievements, counters, social links, contact info |
| Pages | Game.html (Endless Runner) → kept & restyled; 404 → restyled professionally |

---

## 3. NEW INFORMATION ARCHITECTURE (professional nav)

New single-page structure (replaces the old sections):

1. **Nav** — clean sticky top bar: About · Experience · Projects · Skills · Teaching · Contact + **Resume** button
2. **Hero** — name, professional headline (typewriter: "Game Developer", "Application Developer",
   "Online Educator", "Founder & Instructor"), short pitch, 2 CTAs (Download Resume / Contact), socials
3. **About** — professional bio (same story, rewritten professionally), stat cards (experience counters)
4. **Experience** — ONE clean **vertical timeline** (no more lock/unlock "mission log"):
   - RatherGames · Unity Junior Game Developer (SEP 2024 – NOV 2025)
   - CODE_V · Game Developer/Programmer (JAN 2026 – AUG 2026)
   - Revival Mastery · Online Teacher (dates TBD)
   - SharMi Inc · Founder & Game Dev Instructor (dates TBD)
   - Each entry: role, company, dates, 3–5 bullets, tech tags, optional PDF buttons
5. **Projects** — filterable tabs: **All / Professional / Personal / Academic**:
   - Professional: Tap and Match Food, Project Malware, DefyGeometry 3D/2D, Logic Block, HANUL (NDA)
   - Personal: ShopBilling, ShopCalculator, FPS Shooter 3D, 2D Puzzle Adventures, Apex Warriors, VegCal
   - Cards: image, title, short desc, tags, buttons (Project Info / GitHub / Demo / Download) — **same data, cleaner cards**
6. **Skills** — grouped professional grid: Game Engines · Programming · Cloud & Backend · Tools · **Teaching & Mentoring** (new)
7. **Teaching & Mentorship** *(NEW section)* — Revival Mastery (online teaching, UDYAM-registered platform) +
   SharMi Inc 12-student Unity internship batch (their outcomes: students build games/apps/software)
8. **Work Style** — keep the AI-workflow story (it's a differentiator) as a clean "How I Work" block
9. **Future Vision** — keep the visual-novel story, professionally presented
10. **Contact** — email, phone, LinkedIn, GitHub, WhatsApp, Instagram, YouTube + a clear "Let's build something" CTA
11. **Footer** — copyright, quick links, back-to-top

---

## 4. DESIGN SYSTEM (professional, modern — based on 2025 best practices)

Researched online (see References): recruiters want **clarity, proof, and focus** — not effects.
- **Typography:** modern professional font stack (e.g., Inter / Manrope for body, Space Grotesk or similar for headings, JetBrains Mono for code tags)
- **Color:** ONE accent + neutral base. Recommended: deep slate/navy dark **OR** clean light — **decision needed from you** (see Questions)
- **Cards:** subtle border, soft shadow, rounded corners — professional, no neon glow
- **Spacing:** generous whitespace, clear section rhythm
- **Motion:** subtle scroll reveals + hover lifts only. ❌ REMOVE: forced 3s splash screen, 120 particles, glowing "mission log" hints, sound-enable popup (these hurt UX & SEO)
- **Accessibility:** semantic HTML, alt text, contrast AA, keyboard-friendly, reduced-motion support
- **SEO:** proper meta, Open Graph, JSON-LD structured data (Person/JobPosting), fast load (lazy images kept)

---

## 5. LOGIC REFACTOR PLAN (JS)

Old problem: thousands of inline `onclick="openNewOverlay('...long string...')"` — impossible to maintain.
New architecture — **data-driven**:
- `js/data.js` → `const PROJECTS = [...]`, `const EXPERIENCE = [...]`, `const SKILLS = [...]`
  (each item: id, title, company, dates, bullets[], tags[], image, video, links, status)
- `js/main.js` → renders sections from data, handles filters, modals, counters, scroll effects
- Modals: one reusable modal component (image/video + description + buttons) — same project overlays, cleaner
- PDF buttons: keep the download action, reuse `handlePdfAction`
- Counters (game-dev-counter, pro-exp-counter): keep, rewritten cleanly
- Game.html & 404: keep logic, restyle to match new design

---

## 6. FILE STRUCTURE (UPGRADE-WEBSITE/)

```
UPGRADE-WEBSITE/
├── index.html            # main portfolio
├── game.html             # endless runner (kept, restyled)
├── 404.html              # professional 404
├── vercel.json           # deploy config (moved inside)
├── css/
│   ├── main.css          # design system + layout
│   └── responsive.css    # mobile breakpoints
├── js/
│   ├── data.js           # ALL content data (projects, jobs, skills)
│   └── main.js           # rendering + interactions
└── assets/               # COPY from current site (same paths, same files)
```

---

## 7. BUILD PHASES (executed AFTER your approval — no code now)

- **Phase 1 — Foundation:** create UPGRADE-WEBSITE folder, copy assets/, set up data.js content model
- **Phase 2 — Design system:** CSS variables (colors/type/spacing), base styles, professional components
- **Phase 3 — Sections:** build each section from data (hero → footer) in index.html
- **Phase 4 — Interactions:** filters, modal, counters, scroll reveal, PDF actions
- **Phase 5 — Extra pages + quality:** restyle 404 + game.html, SEO/JSON-LD, full testing

---

## 8. "NO MISTAKES" QUALITY GATES

1. Every link tested: socials, GitHub repos, PDFs, videos, WhatsApp/email/phone
2. Every asset path verified after the folder move (`assets/...` vs `../assets/...`)
3. All original facts preserved — nothing removed or changed, only re-presented
4. HTML validity check + Lighthouse (performance/accessibility/SEO ≥ 90)
5. Mobile + desktop test (your mediaqueries pattern reused)
6. Visual diff vs old site content checklist (every old section maps to a new one)

---

## 9. QUESTIONS BEFORE I BUILD (need your answers)

1. **Theme:** professional dark (slate/navy, one accent) or clean light/white? (I recommend dark-slate — keeps your vibe, looks pro)
2. **Teaching section:** OK to add a dedicated "Teaching & Mentorship" section (Revival Mastery + SharMi)? (recommended yes)
3. **Dates:** Revival Mastery start date? SharMi 12-student batch dates? (needed for the timeline)
4. **Resume:** which PDF is the current one to link? (you have SivaResumeNew.pdf + 4 others)
5. **Splash/music:** confirm removal of splash screen + sound popup (recommended for professional feel)?
6. **Game page:** keep Endless Runner linked from the site? (recommended: yes, as a fun extra)

---

## 10. REFERENCES — professional portfolio best practices (online research)

- Makers Den — What I've Learned From Reviewing 100+ Software Dev Portfolios:
  https://makersden.io/blog/learning-from-reviewing-100-software-dev-portfolios
- DEV Community — How to Build a Professional Developer Portfolio That Gets You Hired:
  https://dev.to/aureathemes/how-to-build-a-professional-developer-portfolio-that-actually-gets-you-hired-29ib
- TechGig — Create a Developer Portfolio That Gets You Hired (2025):
  https://content.techgig.com/career-advice/create-developer-portfolio-get-hired-2025/articleshow/125128077.cms
- Codrops — Case Study: Stefan Vitasović Portfolio (2025 award-winning design):
  https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/
- Bento-style portfolio design (modern layout trend):
  https://v0.app/templates/bento-portfolio-design-BT2cd8P4bYU
