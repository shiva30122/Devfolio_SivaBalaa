# ADDITIONS PLAN — Siva Balaa Portfolio
(Report: how to add "Revival Mastery Teacher" + "SharMi Inc Internship" to the website)

---

## What I found on your site (so this plan fits perfectly)

- **Work Experience** section is game-themed: *"Level Up"* with **locked job cards** that say
  *"Click to reveal full mission log"*. Currently 2 cards:
  - **Job 2** — CODE_V (Game Developer / Programmer, JAN 2026 – AUG 2026)
  - **Job 1** — RATHERGAMES (Unity Junior Game Developer, SEP 2024 – NOV 2025)
- The unlock animation is **automatic** in script.js: any card with `class="locked-card" data-job="N"`
  unlocks its matching `fullCardN`. → **Adding new job cards needs NO JavaScript changes.** We just copy the card block and change the ID numbers.
- Job cards support **logo images** (like Code_V.jpg), **company links**, **PDF document buttons**
  (like the Joining Offer / Experience Certificate), responsibilities, achievements, and tech stack.
- Your rotating titles (typewriter): "Game Programmer", "Application Developer", "Level Designer".
- Your **Future Vision** section already mentions **SharMi Inc.** — nice, we can connect it.

---

## ADDITION 1 — Revival Mastery (Professional Teacher)

**Where:** A new locked job card in Work Experience (e.g. Job 3).

**Card title:** `ONLINE TEACHER / SUBJECT COACH`
**Company line:** `REVIVAL MASTERY – EDUCATION PLATFORM | REMOTE – DELHI, INDIA`

**Preview bullets (locked view):**
- Teach students online through Revival Mastery's education platform as a contracted teacher.
- Deliver engaging subject/skill coaching and prepare class material + supervise homework.
- Follow the platform's curriculum and policies with fully professional conduct.
- Maintain a suitable learning environment (good setup, quiet, reliable connection).

**Full card (after unlock):**
- Responsibilities: run online coaching sessions, follow Revival Mastery curriculum & programs,
  communicate with the Revival Mastery team for bookings, keep teaching inclusive & culturally
  sensitive, respect student privacy.
- Achievement: Signed official teacher contract with Revival Mastery — a UDYAM-registered
  education platform (Reg. No. DL-08-0020984) in Delhi, India.
- Documents (optional): a **"View Contract"** PDF button, exactly like your RatherGames PDF buttons.
- Key technologies: Online Teaching, Virtual Classroom, Communication, Curriculum Delivery, Problem-Solving.

⚠️ **Important notes about the contract text you pasted:**
1. It's a **legal document** — I recommend NOT pasting the whole contract onto the public site.
   A short professional summary + a "View Contract" PDF button is cleaner and safer.
2. The contract says teachers shouldn't discuss fees — so I will **NOT** publish any payment /
   revenue-share details on the card.
3. If you have a signed PDF of this contract, drop it in the repo and I'll wire the button.

---

## ADDITION 2 — SharMi Inc (Founder + Internship Instructor)

**Where:** A new locked job card in Work Experience (e.g. Job 4) — and small touches in About/Skills.

**Card title:** `FOUNDER & GAME DEV INSTRUCTOR`
**Company line:** `SHARMI INC – INDEPENDENT STUDIO | INDIA`
*(label honestly: independent studio, registration in progress — recruiters respect that)*

**Preview bullets (locked view):**
- Founded SharMi Inc, an independent studio focused on games, apps & software.
- Designed and taught a Unity Game Development internship (full fundamentals) to a private batch
  of **12 college students**.
- Students went from zero to building their own games — learning real problem-solving along the way.

**Full card (after unlock):**
- Responsibilities: run SharMi Inc as founder; build the curriculum; teach Unity fundamentals
  (engine, C#, game logic, project workflow); mentor students through real projects, debugging,
  and deployment; teach problem-solving, not just tools.
- Achievement: Trained **12 college students** — they can now create **games, apps, and software**
  independently.
- Key technologies: Unity, C#, Game Design Fundamentals, Teaching & Mentoring, Curriculum Design,
  Problem-Solving.
- Extras: your Future Vision section already says "SharMi Inc." — this card makes that story real.

**Small extra touches (optional but nice):**
- Add **"Founder & Instructor"** to your rotating typewriter titles in script.js.
- Add a line in **About Me**: "I also teach — I founded SharMi Inc and trained 12 college students in Unity."
- Add **"Teaching & Mentoring"** to the Skills list.
- If you have a **SharMi logo** or a **batch photo**, we can add it like the Code_V logo.

---

## Implementation steps (when you say GO)

1. Copy the existing job-card block → create **Job 3 (Revival Mastery)** and **Job 4 (SharMi Inc)**
   with `lockedCard3/fullCard3` and `lockedCard4/fullCard4` (JS wires them automatically).
2. Match your neon style exactly (#00ffff / #00ff88 glow, blurred preview lines, PDF buttons).
3. Optional extras: typewriter roles, About line, Skills item, meta description.
4. Test locally — unlock animation + mobile view — then you can push to Vercel.

---

## Info I need from you before building

1. **Revival Mastery:** When did you start teaching? Still active? What subject(s)/skill(s) do you teach?
   Do you have a signed contract PDF + a logo?
2. **SharMi Inc:** What dates did the 12-student batch run? Do you have a logo / batch photo?
3. **Order:** Which job card should appear first (newest first, like now)?
4. **Contract:** Link the full contract as PDF, or just the professional summary?
