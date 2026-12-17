/* ==========================================================================
   PROJECTS: this is the ONLY part you need to edit to manage case studies.

   - HIDE a project:   change  visible: true  to  visible: false
   - REORDER:          cut/paste a whole { ... }, block higher or lower
   - ADD a project:    copy one whole { ... }, block, paste it, give it a NEW unique id
   - Images:           put files in an "images" folder and use "images/my-file.jpg".
                       Leave src: "" to show a striped placeholder box.
                       (For a section with no image, just delete that image line.)
   - ALL IMAGE SPOTS: icon (card icon) | heroImage (header background) | cover (big image under the header)
                       | ideation: { type: "image", ... } blocks (anywhere in section 3, as many as you like)
                       | solution before / after (section 5 photo pair)
                       | images: { challenge, research, testing, solution, reflections } (extra images at the
                         end of sections 1, 2, 4, 5 and 6; each is a list: [{ src, alt, caption }, ...])
   - Item icon:        icon: "lantern" shows a built-in icon (lantern, star, bag, shield, gem),
                       or use your own image: icon: "images/items/my-item.png" (or .svg).
   - Card note:        cardNote: "One short line shown on the card" (optional; delete to hide).
   - Card title:       cardTitle: "Short name shown under the icon" (falls back to title if removed).
   - Hero background:  heroImage: "images/my-hero.jpg" gives the case study header a photo (it is darkened
                       so the white text stays readable). Leave "" for the plain color.
   - Date and role:    date: "Jan – Mar 2025", role: "Lead UX Designer" (shown small in the case study header).
   - Platform chip:    platform: "Mobile" (or "PC", "Console"...). One chip per project.
                       Delete the line, or use platform: "", to show no chip.
   - Accent color:     pick a color NAME from the top of styles.css:
                       var(--brand), var(--forest), var(--marigold), var(--cobalt),
                       var(--plum), var(--terracotta). For a brand-new color, add it to
                       :root in styles.css first, then refer to it here.
                       onAccent is the text color on top of it: var(--white) on dark
                       colors, var(--ink) on light ones (brand, marigold).
   - Bold text:        wrap words in **double asterisks**, e.g. "We cut clutter by **40%**".
                       Works in all body text (not in titles, captions or chips).
   - Careful: keep the quotes "" and commas , exactly as they are.
   ========================================================================== */
const PROJECTS = [
  {
    id: "lantern-quest-inventory",
    visible: true,
    title: "Lantern Quest: Inventory Redesign",
    cardTitle: "Lantern Quest",
    summary: "Rebuilding a cluttered cozy-RPG backpack so new players stop quitting at hour two.",
    date: "Jan – Mar 2025",
    role: "Lead UX Designer",
    accent: "var(--marigold)", onAccent: "var(--ink)",
    platform: "Mobile",
    icon: "lantern",
    cardNote: "Made a cluttered backpack feel calm.",
    cover: "",
    heroImage: "",
    tldr: {
      problem: "Players hoarded items and abandoned the game when the backpack felt overwhelming.",
      solution: "A category-first inventory with smart sorting, quick-sell, and a calm 'tidy up' action.",
      impact: "Day-7 retention rose and inventory-related support tickets dropped sharply."
    },
    challenge: {
      background: "Lantern Quest is a cozy crafting RPG with a free-to-play economy. Players collect hundreds of item types, and the backpack was the most visited screen in the game.",
      audience: "Casual mobile players aged 25–45 who play in short, one-handed sessions.",
      constraints: ["Ship within one sprint", "Reuse the existing item art", "Support small phone screens", "No changes to the economy balance"]
    },
    research: {
      methods: ["Analytics funnel review", "Player interviews", "Support ticket tagging"],
      insights: [
        { title: "Clutter feels like failure", text: "Players saw a full backpack as a sign they were playing wrong." },
        { title: "Finding beats sorting", text: "Most sessions were about locating one item, not managing all of them." },
        { title: "Selling feels risky", text: "Players feared selling items they might need for a later quest." }
      ]
    },
    ideation: [
      { type: "p", text: "I started with card sorting to learn how players mentally group items, then sketched three layouts: a tabbed grid, a list with filters, and a 'shelf' metaphor." },
      { type: "list", items: ["Tabs by purpose (Craft, Quest, Gift, Decor)", "A 'safe to sell' badge driven by quest data", "One-tap tidy up with an undo toast"] },
      { type: "image", src: "", alt: "Early inventory sketches", caption: "Early wireframes of the three layout directions." }
    ],
    testing: {
      setup: "Two rounds of moderated testing using a clickable prototype on players' own phones.",
      feedback: [
        "Round 1: the shelf metaphor charmed players but slowed item search, so it was dropped.",
        "Pivot: added a persistent search chip after players kept hunting for crafting materials.",
        "Round 2: 'safe to sell' badges cut hesitation, and task success improved."
      ]
    },
    solution: {
      highlights: ["Purpose-based tabs with item counts", "Safe-to-sell badges and undo", "Tidy up with one tap"],
      before: { src: "", caption: "Before: one long, unsorted grid." },
      after: { src: "", caption: "After: tabs, search, and calm spacing." },
      impact: "The redesign shipped in the next release and became the template for the game's gifting and decor screens."
    },
    // Extra images (optional). Put { src: "images/my-photo.jpg", alt: "What it shows", caption: "Short caption" }
    // inside any list below. Two or more images in a list sit side by side. Leave [] for none.
    images: { challenge: [{ src: "", alt: "Example", caption: "Example: an extra image in the Challenge section." }], research: [], testing: [], solution: [], reflections: [] },
    reflections: ["Players need permission to let go of items, not only tools to sort them.", "Next time I would test the economy impact earlier with the systems designers.", "Add another takeaway here."]
  },

  {
    id: "starfall-onboarding",
    visible: true,
    title: "Starfall Tactics: First-Time Onboarding",
    cardTitle: "Starfall Tactics",
    summary: "Teaching a deep turn-based strategy game in minutes without a wall of tutorial text.",
    date: "Jan – Mar 2025",
    role: "Lead UX Designer",
    accent: "var(--marigold)", onAccent: "var(--ink)",
    platform: "PC",
    icon: "star",
    cardNote: "Taught a deep strategy game in minutes.",
    cover: "",
    heroImage: "",
    tldr: {
      problem: "Over half of new players quit before finishing the first battle.",
      solution: "A guided first battle with contextual hints that fade as players learn.",
      impact: "Tutorial completion doubled and early playtime grew."
    },
    challenge: {
      background: "A premium strategy game with complex systems and a small studio launching on Steam.",
      audience: "Strategy fans who are new to this franchise, plus curious newcomers to the genre.",
      constraints: ["Small team, no new art budget", "Keyboard, mouse, and controller support", "Launch date was fixed"]
    },
    research: {
      methods: ["Playtest recordings", "Steam review analysis", "Heuristic review"],
      insights: [
        { title: "Text gets skipped", text: "Players dismissed pop-ups within a second." },
        { title: "Learning happens by doing", text: "Successful players tried an action before reading about it." },
        { title: "Fear of a bad move", text: "Players froze when they thought a mistake was permanent." }
      ]
    },
    ideation: [
      { type: "p", text: "I mapped every mechanic to the moment a player first needs it, then cut the tutorial down to the three actions that matter most." },
      { type: "list", items: ["Highlight, don't explain", "Allow a free undo during the first battle", "Unlock advanced hints only after repeated mistakes"] }
    ],
    testing: {
      setup: "Remote playtests with newcomers, comparing the old tutorial with the new guided battle.",
      feedback: ["Players loved the undo, so we kept it for the whole campaign start.", "Pivot: shortened hint copy to one line after players still skipped longer ones."]
    },
    solution: {
      highlights: ["Guided first battle", "Fading contextual hints", "Free undo in the opening missions"],
      before: { src: "", caption: "Before: full-screen text tutorial." },
      after: { src: "", caption: "After: in-world highlights." },
      impact: "Refund requests in the first two hours dropped, and positive reviews began mentioning the tutorial."
    },
    // Extra images (optional). Put { src: "images/my-photo.jpg", alt: "What it shows", caption: "Short caption" }
    // inside any list below. Two or more images in a list sit side by side. Leave [] for none.
    images: { challenge: [], research: [], testing: [], solution: [], reflections: [] },
    reflections: ["Less instruction, more safe practice.", "I would add controller-specific hint testing earlier.", "Add another takeaway here."]
  },

  {
    id: "pocket-pals-shop",
    visible: true,
    title: "Pocket Pals: Shop & Offers",
    cardTitle: "Pocket Pals",
    summary: "A friendlier in-game store that respects players and still grows revenue.",
    date: "Jan – Mar 2025",
    role: "Lead UX Designer",
    accent: "var(--marigold)", onAccent: "var(--ink)",
    platform: "Mobile",
    icon: "bag",
    cardNote: "A friendlier shop that earns trust.",
    cover: "",
    heroImage: "",
    tldr: {
      problem: "The store felt pushy, and players ignored limited-time offers.",
      solution: "A clear 'Today for you' shelf with transparent pricing and no dark patterns.",
      impact: "Conversion and positive store feedback both improved."
    },
    challenge: {
      background: "A pet-care game relying on cosmetic purchases and a seasonal event calendar.",
      audience: "Casual players, many of them younger teens and their parents.",
      constraints: ["Platform store policies", "Parental trust is essential", "Weekly content drops"]
    },
    research: {
      methods: ["Player survey", "Parent interviews", "A/B test analysis"],
      insights: [
        { title: "Clarity builds trust", text: "Players wanted prices in real money, not just gems." },
        { title: "Relevance beats volume", text: "Fewer, personalized offers got more attention." },
        { title: "Parents scan fast", text: "They looked for what the item is and what it costs, nothing else." }
      ]
    },
    ideation: [
      { type: "p", text: "I explored three store models and tested them against both player delight and business goals with the monetization lead." },
      { type: "list", items: ["Personalized shelf of three items", "Clear price and contents on every card", "Event timers that explain, not pressure"] }
    ],
    testing: {
      setup: "A two-week A/B test with a share of players, plus short interviews with parents.",
      feedback: ["The countdown timers felt stressful, so they were softened.", "Pivot: moved bundles lower on the page after players said they hid single items."]
    },
    solution: {
      highlights: ["'Today for you' shelf", "Transparent pricing", "Calm event timers"],
      before: { src: "", caption: "Before: crowded, many banners." },
      after: { src: "", caption: "After: one clear shelf." },
      impact: "The new store became the default for all players and the model for two sister titles."
    },
    // Extra images (optional). Put { src: "images/my-photo.jpg", alt: "What it shows", caption: "Short caption" }
    // inside any list below. Two or more images in a list sit side by side. Leave [] for none.
    images: { challenge: [], research: [], testing: [], solution: [], reflections: [] },
    reflections: ["Trust is a business metric.", "I'd involve legal and community teams even earlier.", "Add another takeaway here."]
  },

  {
    id: "dungeon-dash-hud",
    visible: true,
    title: "Dungeon Dash: HUD Clarity",
    cardTitle: "Dungeon Dash",
    summary: "Making a fast co-op action HUD readable at a glance for every player.",
    date: "Jan – Mar 2025",
    role: "Lead UX Designer",
    accent: "var(--marigold)", onAccent: "var(--ink)",
    platform: "Console",
    icon: "shield",
    cardNote: "Alerts every player can read mid-fight.",
    cover: "",
    heroImage: "",
    tldr: {
      problem: "Players missed critical alerts in the heat of battle.",
      solution: "A layered HUD with color-safe alerts and a customizable layout.",
      impact: "Fewer missed alerts and stronger accessibility feedback."
    },
    challenge: {
      background: "A four-player action game where information has to be readable in under a second on a TV.",
      audience: "Console players, including players with color-vision differences.",
      constraints: ["Safe zones on TVs", "Must not hide the action", "Color can't be the only signal"]
    },
    research: {
      methods: ["Eye-tracking sessions", "Accessibility audit", "Community survey"],
      insights: [
        { title: "Eyes stay center", text: "Players rarely looked at the screen corners during fights." },
        { title: "Color alone fails", text: "Red and green alerts blurred together for many players." },
        { title: "Players want control", text: "Customizing the HUD was the top accessibility request." }
      ]
    },
    ideation: [
      { type: "p", text: "I moved key alerts closer to the center, paired every color with a shape, and let players scale or hide each element." },
      { type: "image", src: "", alt: "HUD layout study", caption: "Heatmap-informed placement study." }
    ],
    testing: {
      setup: "Three playtest rounds with mixed-experience squads, including players with color-vision differences.",
      feedback: ["Shape icons made alerts legible for all testers.", "Pivot: reduced the center alert size after it blocked enemies."]
    },
    solution: {
      highlights: ["Central alert ring", "Shape plus color coding", "Per-element HUD settings"],
      before: { src: "", caption: "Before: info scattered in the corners." },
      after: { src: "", caption: "After: layered, central, customizable." },
      impact: "The HUD settings pattern was adopted across the studio's next project."
    },
    // Extra images (optional). Put { src: "images/my-photo.jpg", alt: "What it shows", caption: "Short caption" }
    // inside any list below. Two or more images in a list sit side by side. Leave [] for none.
    images: { challenge: [], research: [], testing: [], solution: [], reflections: [] },
    reflections: ["Accessibility work improves the game for everyone.", "I'd prototype with real controllers sooner.", "Add another takeaway here."]
  }
];

/* ==========================================================================
   Everything below builds the page from the data above.
   You shouldn't need to edit it.
   ========================================================================== */
const $ = (sel, root = document) => root.querySelector(sel);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Bold text: wrap words in **double asterisks** inside any text, e.g. "We cut clutter by **40%**".
const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const para = t => (t ? `<p>${rich(t)}</p>` : "");
const list = a => (a && a.length ? `<ul>${a.map(i => `<li>${rich(i)}</li>`).join("")}</ul>` : "");
const tagPills = platform => (platform ? `<span class="tags"><span class="pill">${esc(platform)}</span></span>` : "");

// Built-in item icons (colors come from styles.css; .a = accent fill, .w = paper fill)
const ICONS = {
  lantern: `<path d="M24 14c0-6 16-6 16 0"/><rect class="a" x="18" y="14" width="28" height="7" rx="3"/><path class="w" d="M20 21h24l3 23a4 4 0 0 1-4 4H21a4 4 0 0 1-4-4z"/><path class="a" d="M32 27c6 5 6 11 0 15-6-4-6-10 0-15z"/><rect class="a" x="19" y="48" width="26" height="7" rx="3"/>`,
  star: `<path class="a" d="M32 7l7.6 15.6 17 2.4-12.3 12 2.9 17L32 46l-15.2 8 2.9-17-12.3-12 17-2.4z"/>`,
  bag: `<path d="M24 24v-4a8 8 0 0 1 16 0v4"/><path class="a" d="M15 24h34l3 29H12z"/><path class="w" d="M32 33l3 6 6 1-4.5 4 1.2 6-5.7-3-5.7 3 1.2-6-4.5-4 6-1z"/>`,
  shield: `<path class="a" d="M32 7l20 7v16c0 13-9 21-20 27C21 51 12 43 12 30V14z"/><path class="w" d="M32 18v26M21 29h22"/>`,
  gem: `<path class="a" d="M20 13h24l10 13-22 27L10 26z"/><path d="M10 26h44M24 26l8 27 8-27M20 13l4 13M44 13l-4 13"/>`
};
const itemIcon = p => (/[./]/.test(p.icon || "")
  ? `<img src="${esc(p.icon)}" alt="">`
  : `<svg class="icon" viewBox="0 0 64 64" aria-hidden="true">${ICONS[p.icon] || ICONS.gem}</svg>`);
const visibleProjects = () => PROJECTS.filter(p => p.visible !== false);

// A figure: real image if src is set, otherwise a striped placeholder box.
function figure(src, alt, caption) {
  const media = src
    ? `<img src="${esc(src)}" alt="${esc(alt || caption || "")}" loading="lazy">`
    : `<div class="ph" role="img" aria-label="Placeholder image">Image placeholder</div>`;
  return `<figure class="fig">${media}${caption ? `<figcaption>${esc(caption)}</figcaption>` : ""}</figure>`;
}

// ----- Project cards -----
let selectedId = null;

function renderGrid() {
  const grid = $("#projectGrid"), items = visibleProjects();
  if (!items.length) { grid.innerHTML = `<div class="empty">No case studies are visible yet.</div>`; $("#detailPanel").hidden = true; return; }
  grid.innerHTML = items.map(p => `
    <button class="item" data-id="${esc(p.id)}" aria-pressed="false" aria-label="${esc(p.title)}" style="--accent:${esc(p.accent)};--on-accent:${esc(p.onAccent || "var(--white)")}">
      <span class="slot">${itemIcon(p)}</span>
      <span class="item-title">${esc(p.cardTitle || p.title)}</span>
    </button>`).join("");
  $("#detailPanel").innerHTML = `<div class="panel-stack">${items.map(panelHtml).join("")}</div>`;
  select(items[0].id); // the first visible project is preselected
}

// One details panel per project. They all sit in the same grid cell (see .panel-stack in styles.css),
// so the panel is always as tall as the tallest one and never jumps between projects.
function panelHtml(p) {
  const t = p.tldr || {};
  return `<div class="panel-item" data-panel="${esc(p.id)}" style="--accent:${esc(p.accent)};--on-accent:${esc(p.onAccent || "var(--white)")}">
    ${tagPills(p.platform)}<h3>${esc(p.title)}</h3>
    <div class="tldr">
      <div class="callout"><h4>Problem</h4><p>${rich(t.problem || "Add the problem you solved here.")}</p></div>
      <div class="callout"><h4>Solution</h4><p>${rich(t.solution || "Add what you designed here.")}</p></div>
      <div class="callout strong"><h4>Impact</h4><p>${rich(t.impact || "Add the outcome here.")}</p></div>
    </div>
    <button class="btn btn-primary" data-open="${esc(p.id)}">Read full case study</button>
  </div>`;
}

// Show one project's panel and mark its icon as selected
function select(id) {
  if (!visibleProjects().some(x => x.id === id)) return;
  selectedId = id;
  document.querySelectorAll(".item").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.id === id)));
  document.querySelectorAll(".panel-item").forEach(el => {
    const on = el.dataset.panel === id;
    el.classList.toggle("active", on);
    el.setAttribute("aria-hidden", String(!on));
  });
}

// ----- Case study (the 7-part layout) -----
function section(n, title, inner) {
  return `<section class="cs-section"><h3><span class="num">${n}</span>${title}</h3>${inner}</section>`;
}

const BULB = `<svg class="icon bulb" viewBox="0 0 64 64" aria-hidden="true"><path class="a" d="M32 7c-11 0-18 8-18 17 0 6 3 10 7 14 2 2 3 4 3 8h16c0-4 1-6 3-8 4-4 7-8 7-14 0-9-7-17-18-17z"/><path d="M25 50h14M27 57h10M26 25l6 6 6-6M32 31v10"/></svg>`;
const insightCard = i => `<div class="insight">${BULB}${i.title ? `<h4>${esc(i.title)}</h4>` : ""}<p>${rich(i.text)}</p></div>`;

function renderHero(p) {
  const meta = p.date || p.role || p.platform
    ? `<dl class="cs-meta">${p.date ? `<div><dt>Date</dt><dd>${esc(p.date)}</dd></div>` : ""}${p.role ? `<div><dt>Role</dt><dd>${esc(p.role)}</dd></div>` : ""}${p.platform ? `<div><dt>Platform</dt><dd><span class="pill">${esc(p.platform)}</span></dd></div>` : ""}</dl>` : "";
  return `<div class="cs-hero-inner"><button class="btn btn-ghost back" id="backBtn">← Back to projects</button>
    <h2>${esc(p.title)}</h2>${para(p.summary)}${meta}</div>`;
}

function renderCaseStudy(p) {
  // Extra images for a section: see "images" in each project (listed in the guide at the top of this file)
  const imgs = key => {
    const a = (p.images && p.images[key]) || [];
    const figs = a.map(x => figure(x.src, x.alt, x.caption)).join("");
    return a.length > 1 ? `<div class="fig-row">${figs}</div>` : figs;
  };
  const t = p.tldr || {}, c = p.challenge || {}, r = p.research || {}, ts = p.testing || {}, s = p.solution || {};

  const ideation = (p.ideation || []).map(b =>
    b.type === "list" ? list(b.items) : b.type === "image" ? figure(b.src, b.alt, b.caption) : para(b.text)).join("");

  const insights = (r.insights || []).slice(0, 3).map(insightCard).join("");
  const learnings = (p.reflections || []).map(x => insightCard(typeof x === "string" ? { text: x } : x)).join("");

  const ba = s.before || s.after
    ? `<h4>Before &amp; after</h4><div class="ba">${figure(s.before?.src, "Before", s.before?.caption)}${figure(s.after?.src, "After", s.after?.caption)}</div>` : "";

  return `
    ${p.cover ? `<div class="cs-section">${figure(p.cover, p.title)}</div>` : ""}

    ${section(1, "Challenge &amp; Impact", `<h4>Background &amp; business context</h4>${para(c.background)}
      <h4>Target audience</h4>${para(c.audience)}<h4>Key constraints</h4>${list(c.constraints)}${imgs("challenge")}`)}

    ${section(2, "User Research", `<h4>Methods</h4>${list(r.methods)}<h4>3 insights</h4><div class="insights">${insights}</div>${imgs("research")}`)}

    ${section(3, "Ideation &amp; Strategy", ideation)}

    ${section(4, "Iteration &amp; Usability Testing", `<h4>Test setup</h4>${para(ts.setup)}<h4>Critical feedback &amp; pivot points</h4>${list(ts.feedback)}${imgs("testing")}`)}

    ${section(5, "Final Solution &amp; Business Impact", `<h4>Solution highlights</h4>${list(s.highlights)}${ba}<h4>Business impact</h4>${para(s.impact)}${imgs("solution")}`)}

    ${section(6, "Reflections", `<h4>Learnings</h4><div class="insights">${learnings}</div>${imgs("reflections")}`)}
  `;
}

// ----- Case study page view + URL hash (#project-id) -----
const home = $("main"), view = $("#caseView"), homeTitle = document.title;
let savedY = 0, cameFromHome = false;

function showProject(p) {
  if (view.hidden) savedY = window.scrollY; // remember where we were on the home page
  const hero = $("#caseHero");
  hero.innerHTML = renderHero(p);
  hero.className = "cs-hero" + (p.heroImage ? " has-img" : "");
  hero.setAttribute("style", p.heroImage ? `background-image:var(--hero-scrim),url('${esc(p.heroImage)}')` : "");
  view.setAttribute("style", `--accent:${p.accent};--on-accent:${p.onAccent || "var(--white)"}`);
  $("#caseBody").innerHTML = renderCaseStudy(p);
  home.hidden = true; view.hidden = false;
  document.title = `${p.title} · ${homeTitle}`;
  window.scrollTo({ top: 0, behavior: "instant" }); // always start a case study at the top
}

function showHome() {
  const wasProject = !view.hidden;
  view.hidden = true; home.hidden = false;
  document.title = homeTitle;
  if (!wasProject) return; // already on the home page: let the browser's smooth anchor scroll run
  const target = location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null;
  if (target) target.scrollIntoView({ behavior: "instant" });
  else if (wasProject) window.scrollTo({ top: savedY, behavior: "instant" });
}

function route() {
  const p = visibleProjects().find(x => x.id === location.hash.slice(1));
  if (p) showProject(p); else showHome();
}

view.addEventListener("click", e => { if (e.target.closest("#backBtn")) { if (cameFromHome) history.back(); else location.hash = "projects"; } });
$("#projectGrid").addEventListener("click", e => { const b = e.target.closest(".item"); if (b) select(b.dataset.id); });
$("#detailPanel").addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (b) { cameFromHome = true; location.hash = b.dataset.open; } });
window.addEventListener("hashchange", route);

// ----- Mobile burger menu -----
const burger = $("#burger"), nav = $("#mainNav");
function setMenu(open) { nav.classList.toggle("open", open); burger.setAttribute("aria-expanded", String(open)); }
burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

// ----- Start up -----
renderGrid();
$("#year").textContent = new Date().getFullYear();
route();