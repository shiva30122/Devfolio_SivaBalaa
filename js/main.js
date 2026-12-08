/* ============================================================
   UPGRADE-WEBSITE | main.js
   Rendering + interactions (data-driven, from data.js)
   ============================================================ */

"use strict";

/* ---------- Helpers ---------- */
const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function svgIcon(name) {
  const paths = {
    in: "M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z",
    gh: "M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z",
    wa: "M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z",
    ig: "M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.5 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.9 0-184.9zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z",
    yt: "M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 42.155 48.284 48.477 42.591 11.486 213.371 11.486 213.371 11.486s170.78 0 213.371-11.486c23.497-6.322 42.003-24.827 48.284-48.477 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"
  };
  const vb = name === "yt" ? "0 0 576 512" : "0 0 448 512";
  return '<svg viewBox="' + vb + '" fill="currentColor" aria-hidden="true"><path d="' + paths[name] + '"></path></svg>';
}

/* ---------- Toast ---------- */
let toastTimer = null;
function showToast(message) {
  let toast = $("#toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

/* ---------- PDF download ---------- */
function handlePdfAction(file, name) {
  const a = document.createElement("a");
  a.href = file;
  a.download = name || "document.pdf";
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

/* ---------- YouTube embed URL ---------- */
function youtubeEmbedUrl(url) {
  if (!url) return null;
  const m = String(url).match(/(?:youtu\.be\/|v=|embed\/)([A-Za-z0-9_-]{11})/);
  return m ? "https://www.youtube.com/embed/" + m[1] + "?autoplay=1&mute=1&rel=0&modestbranding=1" : null;
}

/* ---------- Typewriter ---------- */
function initTypewriter() {
  const el = $("#typewriter");
  if (!el) return;
  const words = PROFILE.roles;
  let wi = 0, ci = 0, deleting = false;
  function tick() {
    const word = words[wi];
    ci += deleting ? -1 : 1;
    el.textContent = word.substring(0, ci);
    let delay = deleting ? 40 : 90;
    if (!deleting && ci === word.length) { delay = 1800; deleting = true; }
    else if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; delay = 350; }
    setTimeout(tick, delay);
  }
  tick();
}

/* ---------- Live counters ---------- */
function calcDuration(startDate, endDate) {
  const now = endDate || new Date();
  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth();
  let days = now.getDate() - startDate.getDate();
  let hours = now.getHours() - startDate.getHours();
  let minutes = now.getMinutes() - startDate.getMinutes();
  let seconds = now.getSeconds() - startDate.getSeconds();
  if (seconds < 0) { seconds += 60; minutes--; }
  if (minutes < 0) { minutes += 60; hours--; }
  if (hours < 0) { hours += 24; days--; }
  if (days < 0) { const pm = new Date(now.getFullYear(), now.getMonth(), 0).getDate(); days += pm; months--; }
  if (months < 0) { months += 12; years--; }
  return { years, months, days, hours, minutes, seconds };
}
function formatDuration(d) {
  const parts = [];
  if (d.years > 0) parts.push(d.years + "y");
  if (d.months > 0) parts.push(d.months + "m");
  if (d.days > 0) parts.push(d.days + "d");
  const hh = String(d.hours).padStart(2, "0");
  const mm = String(d.minutes).padStart(2, "0");
  const ss = String(d.seconds).padStart(2, "0");
  parts.push(hh + ":" + mm + ":" + ss);
  return parts.join(", ");
}
function renderCounters() {
  const wrap = $("#counters");
  if (!wrap || !COUNTERS.length) return;
  wrap.innerHTML = COUNTERS.map((c, i) =>
    '<div class="card stat reveal" data-delay="' + i + '">' +
      '<div class="stat__value" id="' + esc(c.id) + '">-</div>' +
      '<div class="stat__label">' + esc(c.label) + "</div>" +
    "</div>").join("");
  function update() {
    COUNTERS.forEach(c => {
      const el = document.getElementById(c.id);
      if (el) el.textContent = formatDuration(calcDuration(c.start));
    });
  }
  update();
  setInterval(update, 1000);
}

/* ---------- Experience timeline ---------- */
const NOTICE_MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
function pad2(n) { return String(n).padStart(2, "0"); }
function fmtNoticeDate(d) { return pad2(d.getDate()) + " " + NOTICE_MONTHS[d.getMonth()] + " " + d.getFullYear(); }
function fmtNoticeTime(d) { return pad2(d.getHours()) + ":" + pad2(d.getMinutes()) + ":" + pad2(d.getSeconds()); }

function noticeMarkup(job) {
  if (!job.noticeDays || !job.noticeStart) return "";
  return '<div class="notice" data-start="' + job.noticeStart.getTime() + '" data-days="' + job.noticeDays + '">' +
    '<span class="notice__label">Notice Period: ' + job.noticeDays + ' Days</span>' +
    '<span class="notice__main"></span>' +
    '<span class="notice__today"></span>' +
  "</div>";
}

function initNoticeTimers() {
  const nodes = $$(".notice");
  if (!nodes.length) return;
  function tick() {
    const now = Date.now();
    nodes.forEach(el => {
      const start = parseInt(el.dataset.start, 10);
      const days = parseInt(el.dataset.days, 10);
      const end = start + days * 86400000;
      const rem = Math.max(0, end - now);
      const d = Math.floor(rem / 86400000);
      const h = Math.floor((rem % 86400000) / 3600000);
      const m = Math.floor((rem % 3600000) / 60000);
      const s = Math.floor((rem % 60000) / 1000);
      const main = el.querySelector(".notice__main");
      const today = el.querySelector(".notice__today");
      if (main) {
        main.textContent = rem > 0
          ? "Ends " + fmtNoticeDate(new Date(end)) + " · Remaining " + d + "d " + pad2(h) + ":" + pad2(m) + ":" + pad2(s)
          : "Completed on " + fmtNoticeDate(new Date(end));
      }
      if (today) today.textContent = "Today: " + fmtNoticeDate(new Date(now)) + " · " + fmtNoticeTime(new Date(now)) + " (24h)";
    });
  }
  tick();
  setInterval(tick, 1000);
}

function renderExperience() {
  const wrap = $("#experience-list");
  if (!wrap) return;
  wrap.innerHTML = EXPERIENCE.map((job, i) => {
    const bullets = job.bullets.map(b => "<li>" + b + "</li>").join("");
    const ach = job.achievements && job.achievements.length
      ? '<div class="tl-list"><h4 style="font-size:0.85rem;color:var(--accent);margin:14px 0 6px;font-family:var(--font-mono);letter-spacing:.08em;text-transform:uppercase;">Achievements</h4><ul style="margin-top:0;">' + job.achievements.map(a => "<li>" + a + "</li>").join("") + "</ul></div>"
      : "";
    const tags = job.tags.map(t => '<span class="tag tag--accent">' + esc(t) + "</span>").join("");
    const setup = job.setup ? '<div style="margin-top:14px;color:var(--muted);font-size:.9rem;"><strong style="color:var(--text);">Technical Setup:</strong> ' + job.setup + "</div>" : "";
    const docs = job.docs ? job.docs.map(d =>
      `<button class="btn btn--ghost btn--sm" onclick="handlePdfAction('${d.file}', '${d.name}')">📄 ${esc(d.label)}</button>`).join("") : "";
    const links = job.links ? job.links.map(l =>
      '<a class="btn btn--ghost btn--sm" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + " ↗</a>").join("") : "";
    const logo = job.logo
      ? '<img class="logo-mini" src="' + esc(job.logo) + '" alt="' + esc(job.company) + ' logo" loading="lazy">'
      : "";
    const company = job.companyUrl
      ? '<a href="' + esc(job.companyUrl) + '" target="_blank" rel="noopener">' + esc(job.company) + "</a>"
      : esc(job.company);
    return '<div class="tl-item reveal" data-delay="' + (i % 3) + '">' +
      '<div class="tl-dot' + (job.badgeClass === "green" ? " tl-dot--active" : "") + '"></div>' +
      '<div class="card tl-card">' +
        '<div class="tl-card__head">' +
          '<div><h3 class="tl-card__role">' + esc(job.role) + '</h3>' +
          '<div class="tl-card__company">' + logo + company + '<span style="color:var(--faint);font-size:.82rem;font-family:var(--font-mono);">' + esc(job.companyMeta) + "</span></div></div>" +
          '<span class="tl-badge tl-badge--' + (job.badgeClass || "muted") + '">' + esc(job.dates) + "</span>" + (job.ongoing ? '<span class="tl-badge tl-badge--green" style="margin-left:8px;">ONGOING</span>' : "") +
        "</div>" + noticeMarkup(job) +
        '<ul class="tl-list">' + bullets + "</ul>" + ach +
        (tags ? '<div class="tl-tags">' + tags + "</div>" : "") + setup +
        (docs || links ? '<div class="tl-actions">' + docs + links + "</div>" : "") +
      "</div>" +
    "</div>";
  }).join("");
}

/* ---------- Projects ---------- */
let currentFilter = "all";
function projectCard(p) {
  const statusClass = p.statusClass || "";
  const status = p.status ? '<span class="project-card__status ' + statusClass + '">' + esc(p.status) + "</span>" : "";
  const btn = p.id === "hanul"
    ? `<button class="btn btn--ghost btn--sm" onclick="showToast('🔒 Details protected under NDA')">Project Info</button>`
    : `<button class="btn btn--primary btn--sm" onclick="openProjectModal('${p.id}')">Details</button>`;
  const links = (p.links || []).map(l =>
    '<a class="btn btn--ghost btn--sm" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + " ↗</a>").join("");
  return '<article class="card project-card reveal">' +
    '<div class="project-card__media">' +
      '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy">' + status +
    "</div>" +
    '<div class="project-card__body">' +
      '<h3 class="project-card__title">' + esc(p.title) + "</h3>" +
      '<div class="project-card__company">' + esc(p.company) + "</div>" +
      '<p class="project-card__desc">' + esc(p.summary) + "</p>" +
      '<div class="project-card__actions">' + btn + links + "</div>" +
    "</div>" +
  "</article>";
}
function renderProjects() {
  const wrap = $("#projects-grid");
  if (!wrap) return;
  const list = PROJECTS.filter(p => currentFilter === "all" || p.category === currentFilter);
  wrap.innerHTML = list.map(projectCard).join("");
  observeReveals();
}
function initFilters() {
  const wrap = $("#project-filters");
  if (!wrap) return;
  wrap.innerHTML = PROJECT_FILTERS.map(f =>
    '<button class="filter-btn' + (f.id === currentFilter ? " active" : "") + '" data-filter="' + f.id + '">' + esc(f.label) + "</button>").join("");
  wrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    currentFilter = btn.dataset.filter;
    $$(".filter-btn", wrap).forEach(b => b.classList.toggle("active", b === btn));
    renderProjects();
  });
}

/* ---------- Skills ---------- */
function renderSkills() {
  const wrap = $("#skills-grid");
  if (!wrap) return;
  wrap.innerHTML = SKILL_GROUPS.map((g, gi) =>
    '<div class="card skill-group reveal" data-delay="' + (gi % 3) + '">' +
      '<div class="skill-group__head"><span class="ico">' + g.icon + "</span><h3>" + esc(g.title) + "</h3></div>" +
      '<div class="skill-list">' + g.skills.map(s =>
        '<div class="skill-item">' +
          '<div class="skill-item__head">' +
            '<span class="check">✓</span><span class="name">' + esc(s.name) + '</span>' +
            '<span class="lv">' + esc(s.level) + "</span>" +
          "</div>" +
          '<div class="bar"><i style="width:' + Math.min(100, Math.max(5, s.pct)) + '%"></i></div>' +
        "</div>").join("") +
      "</div>" +
    "</div>").join("");
}

/* ---------- Teaching ---------- */
function renderTeaching() {
  const wrap = $("#teaching-grid");
  if (!wrap) return;
  wrap.innerHTML = TEACHING.map((t, i) =>
    '<div class="card teaching-card reveal" data-delay="' + (i % 2) + '">' +
      '<span class="teaching-card__badge">' + esc(t.badge) + "</span>" +
      "<h3>" + esc(t.title) + "</h3>" +
      '<div class="org">' + esc(t.org) + "</div>" +
      '<div style="color:var(--faint);font-size:.84rem;font-family:var(--font-mono);">' + esc(t.meta) + "</div>" +
      "<ul>" + t.bullets.map(b => "<li>" + b + "</li>").join("") + "</ul>" +
      (t.tags ? '<div class="tl-tags">' + t.tags.map(tg => '<span class="tag tag--accent">' + esc(tg) + "</span>").join("") + "</div>" : "") +
    "</div>").join("");
  const out = $("#teaching-outcomes");
  if (out) {
    out.innerHTML = TEACHING_OUTCOMES.map((o, i) =>
      '<div class="card outcome reveal" data-delay="' + i + '">' +
        '<div class="outcome__num">' + esc(o.num) + "</div>" +
        '<div class="outcome__label">' + esc(o.label) + "</div>" +
      "</div>").join("");
  }
}

/* ---------- Work Style ---------- */
function renderWorkStyle() {
  const cards = $("#ws-cards");
  if (cards) {
    cards.innerHTML = WORK_STYLE.cards.map((c, i) =>
      '<div class="card ws-card reveal" data-delay="' + i + '">' +
        '<div class="ico">' + c.icon + "</div><h3>" + esc(c.title) + "</h3><p>" + esc(c.text) + "</p>" +
      "</div>").join("");
  }
  const text = $("#ws-text");
  if (text) {
    text.innerHTML = WORK_STYLE.paragraphs.map(p => "<p>" + p + "</p>").join("") +
      '<p><strong>Summary:</strong> ' + WORK_STYLE.summary + "</p>";
  }
}

/* ---------- Future Vision ---------- */
function renderVision() {
  const wrap = $("#vision-content");
  if (!wrap) return;
  wrap.innerHTML =
    '<div class="card vision-card reveal">' +
      '<img class="vision-img" src="' + esc(FUTURE_VISION.image) + '" alt="Is This The Love I Lost?" loading="lazy">' +
      '<div class="vision-text">' +
        '<h3 class="title-love"><span class="hl">Is This The Love I Lost ?</span></h3>' +
        "<p>" + esc(FUTURE_VISION.story) + "</p>" +
        "<p>" + esc(FUTURE_VISION.truth) + "</p>" +
        '<div class="quote">“' + esc(FUTURE_VISION.quote) + "”</div>" +
        '<p class="highlight" style="color:var(--accent);font-weight:600;">' + esc(FUTURE_VISION.tagline) + "</p>" +
        "<p>" + esc(FUTURE_VISION.note) + "</p>" +
        '<span class="sharmi">◆ ' + esc(FUTURE_VISION.brand) + "</span>" +
      "</div>" +
    "</div>";
}

/* ---------- Setup ---------- */
function renderSetup() {
  const wrap = $("#setup-grid");
  if (!wrap) return;
  const shots = (SETUP.gallery || []).map((g, i) =>
    '<div class="setup-img-wrap reveal" data-delay="' + i + '" onclick="openSetupLightbox(\'' + esc(g.src) + '\', \'' + esc(g.label) + '\')" title="Click to enlarge">' +
      '<img src="' + esc(g.src) + '" alt="' + esc(g.label) + '" loading="lazy">' +
      '<span class="setup-badge' + (g.current ? " setup-badge--current" : "") + '">' + esc(g.label) + "</span>" +
      '<span class="zoom-hint">🔍 Click to enlarge</span>' +
    "</div>").join("");

  wrap.innerHTML =
    '<div class="setup-shots">' + shots + "</div>" +
    '<div class="specs">' + SETUP.specs.map((s, i) =>
      '<div class="spec reveal" data-delay="' + (i % 3) + '">' +
        '<span class="spec__label">' + esc(s.label) + "</span>" +
        '<span class="spec__value">' + esc(s.value) + "</span>" +
      "</div>").join("") +
    "</div>";

  const note = $("#setup-note");
  if (note && SETUP.description) {
    note.innerHTML = "<h3>Why Linux</h3>" + SETUP.description.map(p => "<p>" + p + "</p>").join("") +
      (SETUP.offClock ? "<h3>Beyond Work</h3>" + SETUP.offClock.map(p => "<p>" + p + "</p>").join("") : "");
  }
}

/* ---------- Contact ---------- */
function renderContact() {
  const wrap = $("#contact-cards");
  if (wrap) {
    wrap.innerHTML = CONTACTS.map(c => {
      const valHtml = c.lines && c.lines.length ? c.lines.map(esc).join("<br>") : esc(c.value);
      return '<a class="card contact-card reveal" href="' + (c.href || "#contact") + '"' + (c.href && c.href.startsWith("http") ? ' target="_blank" rel="noopener"' : "") + ">" +
        '<span class="ico">' + c.icon + "</span>" +
        '<span><span class="lbl">' + esc(c.label) + (c.preferred ? ' <span class="contact-badge">Preferred</span>' : "") + '</span><br><span class="val">' + valHtml + "</span>" +
        (c.note ? '<span class="contact-note">' + esc(c.note) + "</span>" : "") +
      "</span>" +
      "</a>";
    }).join("");
  }
  const socials = $("#hero-socials");
  if (socials) {
    socials.innerHTML = SOCIALS.map(s =>
      '<a class="btn--icon" href="' + esc(s.url) + '" target="_blank" rel="noopener" aria-label="' + esc(s.label) + '" title="' + esc(s.label) + '">' + svgIcon(s.icon) + "</a>").join("");
  }
  const socials2 = $("#contact-socials");
  if (socials2) {
    socials2.innerHTML = SOCIALS.map(s =>
      '<a class="btn--icon" href="' + esc(s.url) + '" target="_blank" rel="noopener" aria-label="' + esc(s.label) + '" title="' + esc(s.label) + '">' + svgIcon(s.icon) + "</a>").join("");
  }
}

/* ---------- Services ---------- */
function renderServices() {
  const wrap = $("#services-grid");
  if (!wrap) return;
  wrap.innerHTML = SERVICES.map((s, i) =>
    '<div class="card service-card reveal" data-delay="' + (i % 3) + '">' +
      '<div class="service-card__head">' +
        '<span class="service-card__icon">' + s.icon + "</span>" +
        "<h3>" + esc(s.title) + "</h3>" +
      "</div>" +
      "<p>" + esc(s.desc) + "</p>" +
      '<div class="tl-tags">' + s.tags.map(t => '<span class="tag tag--accent">' + esc(t) + "</span>").join("") + "</div>" +
    "</div>").join("");
}

/* ---------- Hero ---------- */
function renderHero() {
  const pitch = $("#hero-pitch");
  if (pitch) pitch.textContent = PROFILE.pitch;
  const hello = $(".hero__hello");
  if (hello) hello.textContent = "Hello, I'm";
  const nick = $("#hero-nick");
  if (nick && PROFILE.nickname) nick.textContent = PROFILE.nickname;
}

/* ---------- About text ---------- */
function renderAbout() {
  const el = $("#about-text");
  if (el) el.innerHTML = ABOUT.paragraphs.map(p => "<p>" + p + "</p>").join("");
}

/* ---------- Footer ---------- */
function renderFooter() {
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
  const name = $("#footer-name");
  if (name) name.innerHTML = "Siva <em>Balaa</em>";
}

/* ---------- Modal ---------- */
const modalState = { project: null, phaseIndex: 0 };
function openModal() {
  const m = $("#modal");
  m.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  const m = $("#modal");
  m.classList.remove("open");
  document.body.style.overflow = "";
  stopModalVideo();
  modalState.project = null;
}
function stopModalVideo() {
  const v = $("#modal-video");
  if (!v) return;
  if (!v.paused) { v.pause(); }
  v.removeAttribute("src");
  v.load();
}
function openProjectModal(id) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) return;
  modalState.project = p;
  modalState.phaseIndex = 0;
  renderModalBody();
  openModal();
}
function renderModalBody() {
  const p = modalState.project;
  if (!p) return;
  const titleEl = $("#modal-title");
  const metaEl = $("#modal-meta");
  const mediaEl = $("#modal-media");
  const descEl = $("#modal-desc");
  const phasesEl = $("#modal-phases");
  const linksEl = $("#modal-links");
  titleEl.textContent = p.title;
  mediaEl.removeAttribute("data-loaded");
  metaEl.innerHTML = esc(p.company) + ", " + esc(p.category === "professional" ? "Professional" : "Personal") + (p.status ? ", " + esc(p.status) : "");

  /* Phase support (e.g. ShopCalculator) */
  const hasPhases = Array.isArray(p.phases) && p.phases.length > 0;
  const phase = hasPhases ? p.phases[modalState.phaseIndex] : null;
  const videoSrc = phase ? phase.video : (p.videoType === "video" ? p.video : null);
  const descHtml = phase ? phase.details : (p.details || "");

  /* Media: local video (autoplay, muted) / YouTube (embedded, autoplay) / image */
  stopModalVideo();
  if (videoSrc) {
    mediaEl.innerHTML =
      '<div class="modal__loader" id="modal-loader"><div class="spinner"></div></div>' +
      '<video id="modal-video" controls muted playsinline style="display:none;"></video>';
    const v = $("#modal-video");
    const loader = $("#modal-loader");
    const showVideo = () => {
      if (loader) loader.style.display = "none";
      if (v) { v.style.display = "block"; v.play().catch(() => {}); }
    };
    v.addEventListener("loadeddata", showVideo);
    v.addEventListener("canplay", showVideo);
    v.addEventListener("playing", showVideo);
    v.addEventListener("error", () => {
      if (loader) loader.style.display = "none";
      mediaEl.innerHTML = '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" style="width:100%;height:100%;object-fit:contain;">';
    });
    /* Load only when the modal opens (that is when it is needed) */
    v.muted = true; /* ensure autoplay is allowed by the browser */
    v.preload = "auto";
    v.src = videoSrc;
    v.load();
  } else {
    mediaEl.innerHTML = '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '">';
    /* YouTube demo: show the image first, then swap in the autoplay video */
    if (p.videoType === "youtube" && p.video) {
      const embed = youtubeEmbedUrl(p.video);
      if (embed) {
        setTimeout(() => {
          if (!modalState.project || modalState.project.id !== p.id) return;
          const m = $("#modal-media");
          if (m && m.getAttribute("data-loaded") !== "1") {
            m.setAttribute("data-loaded", "1");
            m.innerHTML = '<iframe class="modal__frame" src="' + embed + '" title="' + esc(p.title) + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
          }
        }, 400);
      }
    }
  }

  descEl.innerHTML = descHtml;

  /* Phase controls */
  if (hasPhases) {
    phasesEl.style.display = "flex";
    phasesEl.innerHTML = p.phases.map((ph, i) =>
      '<button class="filter-btn' + (i === modalState.phaseIndex ? " active" : "") + '" data-phase="' + i + '">' + esc(ph.title.replace(/Phase \d+: /, "")) + "</button>").join("");
    phasesEl.querySelectorAll(".filter-btn").forEach(b => {
      b.addEventListener("click", () => {
        modalState.phaseIndex = parseInt(b.dataset.phase, 10);
        renderModalBody();
      });
    });
  } else {
    phasesEl.style.display = "none";
  }

  /* Links: GitHub / downloads / etc. (YouTube demo is the overlay on the image) */
  const links = [];
  (p.links || []).forEach(l => {
    links.push('<a class="btn btn--ghost" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + " ↗</a>");
  });
  linksEl.innerHTML = links.join("");
}

/* ---------- Reveal on scroll (fade-up + bounce) ---------- */
let revealObserver = null;
function observeReveals() {
  if (!("IntersectionObserver" in window)) {
    $$(".reveal").forEach(el => el.classList.add("revealed"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add("revealed");
          revealObserver.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  }
  $$(".reveal:not(.revealed)").forEach(el => revealObserver.observe(el));
}

/* ---------- Nav ---------- */
function initNav() {
  const nav = $(".nav");
  const burger = $("#nav-burger");
  const mobile = $("#mobile-menu");

  let firstRun = true;
  let lastHash = window.location.hash;
  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 10);
    const toTop = $("#to-top");
    if (toTop) toTop.classList.toggle("show", window.scrollY > 500);
    /* scroll spy (hero is a header, sections are sections) */
    const sections = document.querySelectorAll("section[id], header[id]");
    let current = "";
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 140) current = s.id;
    });
    $$(".nav__links a").forEach(a => {
      a.classList.toggle("active", a.getAttribute("href") === "#" + current);
    });
    /* keep the URL hash in sync with the section you are viewing */
    if (!firstRun && current && current !== lastHash && "#" + current !== window.location.hash) {
      lastHash = "#" + current;
      try { history.replaceState(null, "", "#" + current); } catch (err) { /* ignore on file:// */ }
    }
    firstRun = false;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (burger && mobile) {
    burger.addEventListener("click", () => mobile.classList.toggle("open"));
    mobile.addEventListener("click", (e) => {
      if (e.target.tagName === "A") mobile.classList.remove("open");
    });
  }

  const toTop = $("#to-top");
  if (toTop) toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------- Deep link: show top for a moment, then scroll to the section ---------- */
function initDeepLink() {
  const hash = window.location.hash;
  if (!hash || hash.length < 2) return;
  let target = null;
  try { target = document.querySelector(hash); } catch (err) { return; }
  if (!target) return;
  let done = false;
  const cancel = () => {
    if (done) return;
    done = true;
    window.removeEventListener("scroll", cancel);
    window.removeEventListener("wheel", cancel);
    window.removeEventListener("touchstart", cancel);
  };
  window.addEventListener("scroll", cancel, { passive: true });
  window.addEventListener("wheel", cancel, { passive: true });
  window.addEventListener("touchstart", cancel, { passive: true });
  setTimeout(() => {
    if (done) return;
    cancel();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 2400);
}

/* ---------- 3D hero canvas (lightweight, dependency-free) ---------- */
function initHero3D() {
  const canvas = $("#hero-canvas");
  if (!canvas) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    canvas.style.display = "none";
    return;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
  let W = 0, H = 0;
  function resize() {
    W = canvas.clientWidth || window.innerWidth;
    H = canvas.clientHeight || window.innerHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  /* Points on a sphere (fibonacci) + a wireframe ring */
  const N = Math.min(220, Math.floor(W / 6));
  const pts = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = i * 2.399963;
    pts.push({ x: Math.cos(theta) * r, y: y, z: Math.sin(theta) * r, r0: 0.6 + Math.random() * 0.55 });
  }
  const R = Math.min(W, H) * 0.3 + 40;
  const cx = W / 2, cy = H / 2;
  let rotX = 0.42, rotY = 0, vx = 0.0036, vy = 0.0044;

  function project(p) {
    /* rotate Y then X */
    const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    const x1 = p.x * cosY + p.z * sinY;
    const z1 = -p.x * sinY + p.z * cosY;
    const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
    const y1 = p.y * cosX - z1 * sinX;
    const z2 = p.y * sinX + z1 * cosX;
    return { x: cx + x1 * R, y: cy + y1 * R, z: z2 };
  }

  let raf = null, running = false;
  function draw() {
    ctx.clearRect(0, 0, W, H);
    rotY += vx; rotX += vy;
    const projected = pts.map(project).sort((a, b) => a.z - b.z);
    projected.forEach(pt => {
      const depth = (pt.z + 1) / 2; /* 0..1 */
      const size = (0.8 + depth * 1.7) * (W / 900);
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, Math.max(0.6, size), 0, Math.PI * 2);
      ctx.fillStyle = "rgba(34, 211, 238, " + (0.12 + depth * 0.5) + ")";
      ctx.fill();
    });
    /* ring */
    ctx.beginPath();
    for (let a = 0; a <= Math.PI * 2 + 0.02; a += 0.06) {
      const px = cx + Math.cos(a) * R * 1.05;
      const py = cy + Math.sin(a) * R * 0.28;
      if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = "rgba(129, 140, 248, 0.22)";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    raf = requestAnimationFrame(draw);
  }

  /* Only run while the hero is on screen (perf) */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting && !running) { running = true; draw(); }
      else if (!en.isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
    });
  }, { threshold: 0.02 });
  io.observe(canvas);

  /* Pause when tab hidden */
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && running) { running = false; cancelAnimationFrame(raf); }
    else if (!document.hidden && !running) { running = true; draw(); }
  });
}

/* ---------- Setup lightbox ---------- */
function openSetupLightbox(src, label) {
  const lb = $("#setup-lightbox");
  const img = $("#setup-lightbox-img");
  const cap = $("#setup-lightbox-caption");
  if (img && src) img.src = src;
  if (cap) cap.textContent = label || "";
  if (lb) lb.classList.add("open");
}
function closeSetupLightbox() {
  const lb = $("#setup-lightbox");
  if (lb) lb.classList.remove("open");
}
function initLightbox() {
  const lb = $("#setup-lightbox");
  if (!lb) return;
  const backdrop = $("#setup-lightbox-backdrop");
  const closeBtn = $("#setup-lightbox-close");
  if (backdrop) backdrop.addEventListener("click", closeSetupLightbox);
  if (closeBtn) closeBtn.addEventListener("click", closeSetupLightbox);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSetupLightbox();
  });
}

/* ---------- Modal global handlers ---------- */
function initModal() {
  const modal = $("#modal");
  if (!modal) return;
  const backdrop = $("#modal-backdrop");
  const closeBtn = $("#modal-close");
  const panel = $("#modal-panel");
  backdrop.addEventListener("click", closeModal);
  closeBtn.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
  panel.addEventListener("click", (e) => e.stopPropagation());
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderCounters();
  renderExperience();
  initNoticeTimers();
  renderProjects();
  initFilters();
  renderServices();
  renderSkills();
  renderTeaching();
  renderWorkStyle();
  renderVision();
  renderSetup();
  renderContact();
  renderAbout();
  renderFooter();
  renderHero();
  initTypewriter();
  initNav();
  initDeepLink();
  initModal();
  initLightbox();
  observeReveals();
  initHero3D();
});

/* Expose for inline onclick handlers */
window.showToast = showToast;
window.openProjectModal = openProjectModal;
window.closeModal = closeModal;
window.handlePdfAction = handlePdfAction;
window.openSetupLightbox = openSetupLightbox;
window.closeSetupLightbox = closeSetupLightbox;
