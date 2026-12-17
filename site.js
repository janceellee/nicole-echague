// Shared header, footer, page renderers and interactions. Content comes from data.js.
(function () {
  const S = window.SITE;
  const CASES = window.CASES;
  const SITES = window.WEBSITES;
  const byId = Object.fromEntries(CASES.map(c => [c.id, c]));
  const main = document.querySelector("main[data-page]");
  const page = main ? main.dataset.page : "";
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
  // Show [placeholders] highlighted so they are easy to spot.
  const fill = s => esc(s).replace(/\[([^\]]+)\]/g, '<em class="ph">[$1]</em>');
  // A profile link when filled in, the highlighted placeholder otherwise.
  const ext = v => /^\[/.test(v) ? fill(v) : `<a href="https://${esc(v)}" target="_blank" rel="noopener">${esc(v)} ↗</a>`;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const fmtDate = iso => { const [, m, d] = iso.split("-").map(Number); return `${months[m - 1]} ${d}`; };
  const caseUrl = id => `case-${id}.html`;
  const pill = status => `<span class="pill ${/^live$/i.test(status) ? "live" : "pending"}">${esc(status)}</span>`;
  const catLabel = id => (window.CATEGORIES.find(c => c.id === id) || {}).label || id;

  const ICONS = {
    salesforce: '<path d="M7 18a4 4 0 0 1-.6-7.96A5 5 0 0 1 16 8.5a3.5 3.5 0 0 1 1.5 6.72A3 3 0 0 1 14 18H7z"/>',
    ghl: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    web: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
    api: '<circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.3 11l9.4-4M7.3 13l9.4 4"/>'
  };
  const icon = id => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[id] || ""}</svg>`;

  const root = document.documentElement;

  // Header
  const links = [
    ["home", "index.html", "Home"], ["finance", "finance.html", "Finance"], ["websites", "websites.html", "Websites"], ["work", "work.html", "Builds"], ["systems", "systems.html", "Systems & APIs"],
    ["skills", "skills.html", "Skills"], ["services", "services.html", "Services"], ["about", "about.html", "About"]
  ];
  const activeKey = page;
  const wordmark = `<span class="mark" aria-hidden="true">NE</span><span class="full">${esc(S.name)}</span>`;
  // The empty bar is already in the page, so adding the menu doesn't push the content down.
  const header = document.querySelector("header.site-header") || document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="progress" aria-hidden="true"><span id="progress-bar"></span></div>
    <div class="wrap">
      <a class="logo" href="index.html" aria-label="${esc(S.name)}, home">${wordmark}</a>
      <nav class="nav" id="site-nav" aria-label="Main">
        ${links.map(([k, href, label]) => `<a href="${href}"${k === activeKey ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
        <a class="nav-contact" href="contact.html"${activeKey === "contact" ? ' aria-current="page"' : ""}>Contact me</a>
      </nav>
      <div class="header-actions">
        <a class="btn btn-primary magnetic" href="contact.html">Message me</a>
        <button class="icon-btn menu-btn" id="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu"><span class="burger"></span></button>
      </div>
    </div>`;
  if (!header.isConnected) document.body.prepend(header);

  const menuBtn = header.querySelector("#menu-btn");
  const nav = header.querySelector("#site-nav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.classList.toggle("is-open", open);
  });

  // Footer
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="wrap">
      <div class="foot-cta">
        <canvas id="stars" aria-hidden="true"></canvas>
        <span class="eyebrow">// next step</span>
        <h2>What's <span class="s">slowing you down</span>?</h2>
        <p class="muted measure">Tell me in a few lines. I usually reply within a few hours on US business days.</p>
        <a class="btn btn-primary magnetic" href="contact.html">Send me a message →</a>
      </div>
      <div class="foot-grid">
        <div class="stack">
          <a class="logo" href="index.html"><span class="mark" aria-hidden="true">NE</span>${esc(S.name)}</a>
          <p class="muted measure">${esc(S.role)}. Finance and accounting, websites, CRM systems and the integrations between them.</p>
        </div>
        <div><h3>Pages</h3><ul>${links.map(([, href, label]) => `<li><a href="${href}">${label}</a></li>`).join("")}<li><a href="contact.html">Contact</a></li></ul></div>
        <div><h3>Hire me for</h3><ul><li><a href="salesforce-developer-philippines.html">Salesforce development</a></li><li><a href="gohighlevel-developer-philippines.html">GoHighLevel</a></li><li><a href="finance.html">Bookkeeping &amp; finance</a></li></ul></div>
        <div><h3>Elsewhere</h3><ul>
          <li>${ext(S.upwork)}</li><li>${ext(S.github)}</li>
        </ul></div>
      </div>
      <div class="foot-bottom"><span>© ${new Date().getFullYear()} ${esc(S.fullName)}</span><span>${esc(S.location)}</span></div>
    </div>`;
  document.body.append(footer);

  const backTop = document.createElement("button");
  backTop.className = "back-top"; backTop.type = "button"; backTop.setAttribute("aria-label", "Back to top"); backTop.textContent = "↑";
  backTop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
  document.body.append(backTop);

  const toast = document.createElement("div");
  toast.className = "toast"; toast.setAttribute("role", "status");
  document.body.append(toast);
  let toastTimer;
  const showToast = msg => { toast.textContent = msg; toast.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2200); };

  // Shared pieces
  const siteCard = (w, cls = "", i = 0) => `
    <article class="site-card reveal ${cls}" data-kind="${w.kind}">
      <button class="browser" type="button" data-lightbox="sites" data-index="${i}" aria-label="Enlarge screenshot of ${esc(w.title)}">
        <span class="bar"><i></i><i></i><i></i></span>
        <span class="shot"><img src="${esc(w.shot)}" alt="Home page of the ${esc(w.title)} website" loading="lazy" decoding="async"></span>
        <span class="zoom" aria-hidden="true">⤢ View</span>
      </button>
      <div class="site-meta">
        <span class="kind">${esc(w.kindLabel)}</span>
        <h3>${esc(w.title)}</h3>
        <span class="client">${esc(w.client)}</span>
        <p>${esc(w.blurb)}</p>
        <div class="tags">${w.tools.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      </div>
    </article>`;

  const caseCard = c => `
    <a class="card case-card spot reveal" href="${caseUrl(c.id)}" data-cats="${c.categories.join(" ")}">
      <div class="top"><span class="eyebrow">${esc(c.kicker)}</span>${pill(c.status)}</div>
      <h3>${esc(c.title)}</h3>
      <p>${esc(c.summary)}</p>
      <div class="tags">${c.stack.slice(0, 4).map(s => `<span class="tag">${esc(s)}</span>`).join("")}</div>
      <span class="more">See the build <span class="arr">→</span></span>
    </a>`;

  const sysCard = (s, i) => `
    <figure class="sys-card reveal" data-group="${s.group}">
      <button class="sys-shot" type="button" data-lightbox="systems" data-index="${i}" aria-label="Enlarge ${esc(s.title)}">
        <img src="${esc(s.shot)}" alt="${esc(s.title)} screen" loading="lazy" decoding="async"><span class="zoom" aria-hidden="true">⤢</span>
      </button>
      <figcaption><b>${esc(s.title)}</b><span>${esc(s.text)}</span></figcaption>
    </figure>`;

  // One experience entry: year up front, expandable details, result at the end.
  // Experience reads like a workflow's run history: each role is a run with a status and duration.
  const ym = str => { const parts = str.trim().split(" "), y = +parts.pop(), m = parts[0]; return y * 12 + (m ? months.indexOf(m.slice(0, 3)) : 0); };
  const running = e => /present/i.test(e.when);
  // Ongoing roles come first, then everything else by start month.
  const span = e => e.when.split(" · ")[0];
  const startOf = e => ym(span(e).split(" – ")[0]) + (running(e) ? 1e6 : 0);
  const runLength = e => {
    const [a, b] = span(e).split(" – ");
    if (!b || running(e) || !/ /.test(a)) return "";
    const n = ym(b) - ym(a) + 1;
    return n >= 12 ? `${Math.floor(n / 12)}y ${n % 12 ? (n % 12) + "mo" : ""}`.trim() : `${n}mo`;
  };
  const tlItem = (e, i) => `
    <details class="tl-item reveal"${i === 0 ? " open" : ""}>
      <summary>
        <span class="when">${esc(e.when.split(" – ")[0].split(" ").pop())}${e.when.includes(" ") ? `<small>${esc(e.when)}</small>` : ""}</span>
        <span class="what"><b>${esc(e.role)}</b><span class="muted">${esc(e.org)}</span></span>
        <span class="run">${running(e) ? '<span class="pill live">running</span>' : '<span class="pill done">✓ success</span>'}${runLength(e) ? `<small>${runLength(e)}</small>` : ""}</span>
        <span class="plus" aria-hidden="true"></span>
      </summary>
      <div class="tl-body">
        <p class="muted measure">${esc(e.scope)}</p>
        <ol class="steps">${e.did.map((d, k) => `<li><span class="step-k">step ${k + 1}</span>${esc(d)}</li>`).join("")}</ol>
        <div class="tags">${e.tools.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <p class="result"><span class="eyebrow">output →</span>${esc(e.result)}</p>
      </div>
    </details>`;
  const runLog = list => `<div class="run-head"><span>execution history</span><span>${list.length} runs · ${list.filter(running).length} running · ${list.filter(e => !running(e)).length} ✓ success</span></div>`;

  const ENGS = [...window.ENGAGEMENTS].sort((a, b) => startOf(b) - startOf(a));

  const sortedByDate = [...CASES].sort((a, b) => b.released.localeCompare(a.released));

  // Filter chips with an animated hand-off between sets.
  const filterable = (gridEl, filtersEl, countEl, items, attr, noun, hashable) => {
    filtersEl.innerHTML = items.map((c, i) =>
      `<button class="chip" type="button" data-f="${c.id}" aria-pressed="${i === 0}">${esc(c.label)} <span class="n"></span></button>`).join("");
    const all = [...gridEl.querySelectorAll(`[${attr}]`)];
    filtersEl.querySelectorAll(".chip").forEach(b => {
      const f = b.dataset.f;
      b.querySelector(".n").textContent = f === "all" ? all.length : all.filter(el => el.getAttribute(attr).split(" ").includes(f)).length;
    });
    const apply = f => {
      let n = 0;
      gridEl.classList.add("filtering");
      setTimeout(() => {
        all.forEach(el => {
          const show = f === "all" || el.getAttribute(attr).split(" ").includes(f);
          el.hidden = !show; if (show) { n++; el.classList.add("in"); }
        });
        countEl.textContent = `${n} ${noun}${n === 1 ? "" : "s"}`;
        gridEl.classList.remove("filtering");
      }, reduceMotion ? 0 : 160);
      filtersEl.querySelectorAll(".chip").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.f === f)));
    };
    filtersEl.addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      apply(b.dataset.f);
      if (hashable) history.replaceState(null, "", b.dataset.f === "all" ? location.pathname : "#" + b.dataset.f);
    });
    const start = hashable && items.some(i => i.id === location.hash.slice(1)) ? location.hash.slice(1) : "all";
    apply(start);
  };

  // Interactive API flow: click a step, or press Run to watch the data move through.
  const apiFlow = el => {
    const steps = window.API_FLOW;
    el.innerHTML = `
      <div class="flow-head">
        <div><span class="eyebrow">Step through one</span><h3>GoHighLevel → Zapier → NetSuite</h3></div>
        <button class="btn btn-primary run-btn" type="button">▶ Run the sync</button>
      </div>
      <ol class="flow-track">${steps.map((s, i) => `
        <li><button class="flow-node" type="button" data-i="${i}" aria-pressed="${i === 0}">
          <span class="k">${esc(s.kind)}</span><b>${esc(s.title)}</b><span class="app">${esc(s.app)}</span>
        </button></li>`).join("")}
        <span class="packet" aria-hidden="true"></span>
      </ol>
      <div class="flow-detail" aria-live="polite"></div>`;
    const nodes = [...el.querySelectorAll(".flow-node")];
    const detail = el.querySelector(".flow-detail");
    const packet = el.querySelector(".packet");
    const show = i => {
      nodes.forEach((n, j) => { n.setAttribute("aria-pressed", String(i === j)); n.classList.toggle("done", j < i); });
      const s = steps[i];
      detail.innerHTML = `<div class="fd-text"><span class="eyebrow">${esc(s.kind)} · ${esc(s.app)}</span><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></div><pre><code>${esc(s.sample)}</code></pre>`;
      const node = nodes[i], track = node.closest("ol").getBoundingClientRect(), r = node.getBoundingClientRect();
      packet.style.setProperty("--x", `${r.left - track.left + r.width / 2}px`);
      packet.style.setProperty("--y", `${r.top - track.top + r.height / 2}px`);
    };
    nodes.forEach(n => n.addEventListener("click", () => { stop(); show(+n.dataset.i); }));
    let timer = null;
    const runBtn = el.querySelector(".run-btn");
    const stop = () => { clearInterval(timer); timer = null; runBtn.textContent = "▶ Run the sync"; el.classList.remove("running"); };
    runBtn.addEventListener("click", () => {
      if (timer) return stop();
      let i = 0; show(0); el.classList.add("running"); runBtn.textContent = "■ Stop";
      timer = setInterval(() => { i++; if (i >= steps.length) { stop(); showToast("Order created in NetSuite ✓"); return; } show(i); }, reduceMotion ? 900 : 1500);
    });
    show(0);
    addEventListener("resize", () => show(nodes.findIndex(n => n.getAttribute("aria-pressed") === "true")));
  };

  // Page renderers
  const render = {
    home() {
      // Three sites fanned like a hand of cards; hover spreads them, click opens the viewer.
      document.getElementById("fan").innerHTML = ["wegotu", "belkin", "babe"].map(id => {
        const i = SITES.findIndex(w => w.id === id), w = SITES[i];
        // The fan sets its own transforms, so these cards skip the scroll-reveal shift.
        return siteCard(w, "", i).replace("site-card reveal", "site-card").replace('<button class="browser"',
          `<span class="fan-label"><span>${esc(w.title)}</span><span>${esc(w.kindLabel)}</span></span><button class="browser"`);
      }).join("");
      document.getElementById("exp-rail").innerHTML = ENGS.slice(0, 2).map((e, i) => tlItem(e, i + 1)).join("");
      const stack = ["Salesforce", "Apex", "Flows", "Experience Cloud", "GoHighLevel", "Zapier", "Make", "REST APIs", "Webhooks", "NetSuite", "QuickBooks", "Xero", "Zoho Books", "SAP S/4HANA", "Excel & VBA", "Power BI", "HTML/CSS/JS", "WordPress", "WooCommerce", "Twilio", "Intercom", "Claude"];
      const row = stack.map(t => `<span>${esc(t)}</span>`).join("");
      const ticker = document.getElementById("ticker");
      if (ticker) ticker.innerHTML = row + row;
      document.getElementById("featured").innerHTML = ["belkin-membership", "ai-concierge", "phone-panel"].map(id => caseCard(byId[id])).join("");
      apiFlow(document.getElementById("api-flow"));
    },

    websites() {
      const grid = document.getElementById("sites-grid");
      grid.innerHTML = SITES.map((w, i) => siteCard(w, "", i)).join("");
      filterable(grid, document.getElementById("site-filters"), document.getElementById("site-count"), window.SITE_KINDS, "data-kind", "website", true);
    },

    systems() {
      const ints = window.INTEGRATIONS;
      const intGrid = document.getElementById("int-grid");
      intGrid.innerHTML = ints.map(x => `
        <${x.c ? `a href="${caseUrl(x.c)}"` : "div"} class="card case-card int-card reveal" data-int="${x.group}">
          <div class="int-route"><b>${esc(x.from_)}</b><i aria-label="${x.two ? "both ways" : "to"}">${x.two ? "⇄" : "→"}</i><b>${esc(x.to)}</b></div>
          <h3>${esc(x.title)}</h3><p>${esc(x.text)}</p>
          <span class="int-foot"><span class="tag">${esc(x.when)}</span>${x.c ? '<span class="more">See the project <span class="arr">→</span></span>' : ""}</span>
        </${x.c ? "a" : "div"}>`).join("");
      filterable(intGrid, document.getElementById("int-filters"), document.getElementById("int-count"), window.INTEGRATION_GROUPS, "data-int", "connection", false);
      const grid = document.getElementById("sys-grid");
      grid.innerHTML = window.SYSTEMS.map(sysCard).join("");
      filterable(grid, document.getElementById("sys-filters"), document.getElementById("sys-count"), window.SYSTEM_GROUPS, "data-group", "screen", true);
      apiFlow(document.getElementById("api-flow"));
    },

    work() {
      const grid = document.getElementById("work-grid");
      grid.innerHTML = sortedByDate.map(caseCard).join("");
      filterable(grid, document.getElementById("filters"), document.getElementById("work-count"), window.CATEGORIES, "data-cats", "project", true);
    },

    case() {
      const c = byId[main.dataset.case];
      if (!c) return;
      const i = sortedByDate.indexOf(c);
      const prev = sortedByDate[(i - 1 + sortedByDate.length) % sortedByDate.length];
      const next = sortedByDate[(i + 1) % sortedByDate.length];
      main.innerHTML = `
        <div class="wrap">
          <div class="case-hero">
            <div class="crumbs"><a href="work.html">Builds</a> / ${esc(c.kicker)}</div>
            <div class="btn-row" style="align-items:center">${pill(c.status)}<span class="mono muted">Released ${fmtDate(c.released)}, ${c.released.slice(0, 4)}</span></div>
            <h1 class="rise">${esc(c.title)}</h1>
            <p class="hero-lede measure rise d1">${esc(c.summary)}</p>
          </div>
          <div class="figures rise d2" style="margin-bottom:64px">
            ${c.metrics.map(m => `<div class="figure"><b>${fill(m.value)}</b><span>${esc(m.label)}</span></div>`).join("")}
            <div class="figure"><b data-count="${c.stack.length}">${c.stack.length}</b><span>tools and platform features</span></div>
          </div>
          ${(window.MOCKS || {})[c.id] ? `<figure class="mock reveal" role="group" aria-label="${esc(window.MOCKS[c.id].alt)}">${window.MOCKS[c.id].html}<figcaption>${esc(window.MOCKS[c.id].caption)} <span>${esc(window.MOCKS[c.id].note || "Recreated for this page with sample data.")}</span></figcaption></figure>` : ""}
          <div class="case-layout">
            <article class="case-main">
              <section class="reveal"><span class="eyebrow">The problem</span><h2>What wasn't working</h2><p>${esc(c.problem)}</p></section>
              <section class="reveal"><span class="eyebrow">Approach</span><h2>How I worked through it</h2>
                <ol>${c.approach.map(a => `<li>${esc(a)}</li>`).join("")}</ol></section>
              <section class="reveal"><span class="eyebrow">What shipped</span><h2>Components</h2>
                <div class="components"><table>
                  <thead><tr><th>Type</th><th>Component</th></tr></thead>
                  <tbody>${c.build.map(b => `<tr><td>${esc(b.type)}</td><td>${esc(b.name)}</td></tr>`).join("")}</tbody>
                </table></div></section>
              ${c.code ? `<section class="reveal"><span class="eyebrow">Code · ${esc(c.code.lang)}</span><h2>${esc(c.code.title)}</h2><pre class="code-sample"><code>${esc(c.code.src)}</code></pre></section>` : ""}
              <section class="reveal"><span class="eyebrow">Outcome</span><h2>What changed</h2>
                <ul>${c.outcome.map(o => `<li>${esc(o)}</li>`).join("")}</ul></section>
              <section class="reveal case-cta"><h2>Have a similar problem?</h2><p>Tell me in a few lines. I usually reply within a few hours on US business days.</p><a class="btn btn-primary" href="contact.html">Tell me what's slowing you down <span class="arr">→</span></a></section>
              <section class="reveal"><span class="eyebrow">Lesson learned</span><p class="lesson">“${esc(c.lesson)}”</p></section>
            </article>
            <aside class="spec card" aria-label="Project details">
              <dl>
                <dt>Role</dt><dd>${esc(c.role)}</dd>
                <dt>Timeline</dt><dd>${esc(c.timeline)}</dd>
                <dt>Environment</dt><dd>${esc(c.org)}</dd>
                <dt>Category</dt><dd>${c.categories.map(catLabel).map(esc).join(", ")}</dd>
                <dt>Stack</dt><dd><div class="tags">${c.stack.map(s => `<span class="tag">${esc(s)}</span>`).join("")}</div></dd>
                <dt>Code</dt><dd>${c.repo ? `Private GitHub repository, available on request.<br>${ext(S.github)}` : "No-code build (Zapier and Google Sheets)"}</dd>
              </dl>
            </aside>
          </div>
          <section class="reveal" style="margin:56px 0 24px"><h2>Related projects</h2><div class="grid grid-3" style="margin-top:20px">${CASES.filter(o => o !== c).sort((a, b) => b.categories.filter(k => c.categories.includes(k)).length - a.categories.filter(k => c.categories.includes(k)).length).slice(0, 3).map(caseCard).join("")}</div></section>
          <nav class="case-nav" aria-label="More builds">
            <a class="card case-card spot" href="${caseUrl(prev.id)}"><span class="mono muted">← Previous</span><h3>${esc(prev.title)}</h3></a>
            <a class="card case-card spot next" href="${caseUrl(next.id)}"><span class="mono muted">Next →</span><h3>${esc(next.title)}</h3></a>
          </nav>
        </div>`;
    },

    services() {
      const list = document.getElementById("service-list");
      const tabs = document.getElementById("service-tabs");
      tabs.innerHTML = window.SERVICES.map((s, i) => `<button class="chip" type="button" data-s="${s.id}" aria-pressed="${i === 0}">${esc(s.title)}</button>`).join("");
      list.innerHTML = window.SERVICES.map(s => `
        <div class="service reveal" id="${s.id}">
          <div class="stack">
            <h3>${esc(s.title)}</h3>
            <p class="muted">${esc(s.blurb)}</p>
            <span class="meta">Typical length: ${fill(s.timeline)}</span>
            ${s.cases.length ? `<div class="tags">${s.cases.map(id => `<a class="tag" href="${caseUrl(id)}">${esc(byId[id].title)} →</a>`).join("")}</div>` : ""}
          </div>
          <ul>${s.deliverables.map(d => `<li>${esc(d)}</li>`).join("")}</ul>
        </div>`).join("");
      tabs.addEventListener("click", e => {
        const b = e.target.closest(".chip"); if (!b) return;
        document.getElementById(b.dataset.s).scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      });
      const io = new IntersectionObserver(es => es.forEach(en => {
        if (en.isIntersecting) tabs.querySelectorAll(".chip").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.s === en.target.id)));
      }), { rootMargin: "-45% 0px -50% 0px" });
      list.querySelectorAll(".service").forEach(s => io.observe(s));
    },

    skills() {
      document.getElementById("skill-groups").innerHTML = window.SKILLS.map(g => `
        <div class="skill-group reveal">
          <h3>${esc(g.group)}</h3>
          <div class="skill-list">${g.items.map(it => `
            <div class="skill-row">
              <strong>${esc(it.name)}</strong>
              <div class="proof">${it.cases.length
                ? it.cases.map(id => `<a href="${caseUrl(id)}">${esc(byId[id].title)}</a>`).join("")
                : `<span class="muted" style="font-size:.88rem">Used in client work · see <a class="inline" href="about.html#experience">experience</a></span>`}</div>
            </div>`).join("")}
          </div>
        </div>`).join("");
    },

    finance() {
      document.getElementById("fin-grid").innerHTML = window.SYSTEMS.map((x, i) => x.group === "zoho" ? sysCard(x, i) : "").join("");
      document.getElementById("fin-roles").innerHTML = window.ENGAGEMENTS.filter(e => e.finance).map(e => `
        <div class="card reveal"><span class="eyebrow">${esc(e.when)}</span><h3>${esc(e.role)}</h3><p><b>${esc(e.org)}</b> · ${esc(e.scope)}</p><ul>${e.did.map(d => `<li>${esc(d)}</li>`).join("")}</ul></div>`).join("");
    },

    about() {
      document.getElementById("timeline").innerHTML = runLog(ENGS) + ENGS.map(tlItem).join("");
      document.getElementById("toggle-all").addEventListener("click", ev => {
        const items = [...document.querySelectorAll(".tl-item")];
        const open = !items.every(d => d.open);
        items.forEach(d => d.open = open);
        ev.target.textContent = open ? "Collapse all" : "Expand all";
      });
      document.getElementById("education").innerHTML = window.EDUCATION.map(e => `
        <div class="card spot reveal"><span class="eyebrow">${esc(e.note)}</span><h3>${esc(e.title)}</h3><p>${esc(e.org)}</p></div>`).join("");
    },

    contact() {
      const form = document.getElementById("contact-form");
      const status = document.getElementById("form-status");
      const msg = document.getElementById("f-msg"), counter = document.getElementById("msg-count");
      msg.addEventListener("input", () => { counter.textContent = `${msg.value.length} characters`; });
      form.querySelectorAll(".choice").forEach(c => c.addEventListener("click", () => {
        c.setAttribute("aria-pressed", String(c.getAttribute("aria-pressed") !== "true"));
        document.getElementById("f-type").value = [...form.querySelectorAll('.choice[aria-pressed="true"]')].map(x => x.textContent).join(", ");
      }));
      const send = document.getElementById("f-send");
      if (S.formId) send.textContent = "Send message";
      form.addEventListener("submit", async e => {
        e.preventDefault();
        if (send.disabled || !form.reportValidity()) return;
        const v = id => document.getElementById(id).value;
        const body = `Name: ${v("f-name")}\nEmail: ${v("f-email")}\nCompany: ${v("f-company")}\nInterested in: ${v("f-type") || "-"}\n\n${v("f-msg")}`;
        let intro = "This form doesn't send by itself yet. Your message is ready:";
        if (S.formId) {
          send.disabled = true; send.textContent = "Sending…"; status.hidden = true;
          let sent = false;
          try {
            const res = await fetch(`https://formspree.io/f/${encodeURIComponent(S.formId)}`, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
            sent = res.ok;
          } catch (err) { /* offline or blocked: the copy option below still works */ }
          send.disabled = false; send.textContent = "Send message";
          if (sent) {
            form.reset();
            document.getElementById("f-type").value = "";
            form.querySelectorAll(".choice").forEach(c => c.setAttribute("aria-pressed", "false"));
            counter.textContent = "0 characters";
            status.hidden = false;
            status.textContent = "Thank you! Your message was sent. I usually reply by email within a few hours on US business days.";
            return;
          }
          intro = "Sorry, your message didn't go through. Nothing was lost:";
        }
        status.hidden = false;
        status.innerHTML = `${intro} <button class="text-link" type="button" id="copy-msg">copy it</button> and send it to me on ${ext(S.upwork)}.`;
        document.getElementById("copy-msg").addEventListener("click", () => copy(body, "Message copied"));
      });
    }
  };

  // Text slots like <span data-site="email">
  document.querySelectorAll("[data-site]").forEach(el => { el.innerHTML = fill(S[el.dataset.site] || ""); });
  document.querySelectorAll("[data-ext]").forEach(el => { el.innerHTML = ext(S[el.dataset.ext] || ""); });
  document.querySelectorAll("[data-stat]").forEach(el => {
    const k = el.dataset.stat;
    el.dataset.count = { sites: SITES.length, cases: CASES.length, screens: window.SYSTEMS.length, clients: window.ENGAGEMENTS.length }[k] || 0;
    el.textContent = el.dataset.count;
  });

  if (render[page]) render[page]();

  /* ---------- Interactions ---------- */

  // Copy buttons
  const copy = async (text, done) => {
    try { await navigator.clipboard.writeText(text); showToast(done || "Copied"); }
    catch (err) { showToast("Select the text and copy it with ⌘C / Ctrl+C"); }
  };
  document.addEventListener("click", e => { const b = e.target.closest("[data-copy]"); if (b) copy(b.dataset.copy, "Email copied"); });

  // Scroll progress, header shadow, back-to-top
  const bar = document.getElementById("progress-bar");
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    header.classList.toggle("scrolled", scrollY > 8);
    backTop.classList.toggle("show", scrollY > innerHeight * 0.8);
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Reveal on scroll. Only elements below the first screen start hidden, and a timer shows everything regardless.
  const revealEls = [...document.querySelectorAll(".reveal")];
  if (!reduceMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach((el, i) => {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("pre"); el.style.transitionDelay = `${(i % 3) * 70}ms`; io.observe(el); }
    });
    setTimeout(() => revealEls.forEach(el => el.classList.add("in")), 6000);
  }

  // Count-up numbers
  const counters = [...document.querySelectorAll("[data-count]")];
  if (!reduceMotion) {
    const cio = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, end = +el.dataset.count, t0 = performance.now();
      const tick = t => { const p = Math.min(1, (t - t0) / 1100); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick); cio.unobserve(el);
      setTimeout(() => { el.textContent = end; }, 1400); // lands on the real number even if animation frames are paused
    }), { threshold: 0.6 });
    counters.forEach(el => cio.observe(el));
  }

  // Rotating words in the hero
  const rot = document.querySelector("[data-rotate]");
  if (rot) {
    const words = rot.dataset.rotate.split("|");
    let i = 0;
    rot.textContent = words[0];
    if (!reduceMotion) setInterval(() => {
      rot.classList.add("out");
      setTimeout(() => { i = (i + 1) % words.length; rot.textContent = words[i]; rot.classList.remove("out"); }, 320);
    }, 2400);
  }

  // Portrait tilt and parallax chips
  const portrait = document.querySelector(".portrait.tilt");
  if (portrait && finePointer && !reduceMotion) {
    portrait.addEventListener("pointermove", e => {
      const r = portrait.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      portrait.style.setProperty("--rx", `${-y * 8}deg`); portrait.style.setProperty("--ry", `${x * 10}deg`);
      portrait.style.setProperty("--px", `${x * 18}px`); portrait.style.setProperty("--py", `${y * 18}px`);
    });
    portrait.addEventListener("pointerleave", () => ["--rx", "--ry", "--px", "--py"].forEach(p => portrait.style.setProperty(p, "0")));
  }

  // Spotlight that follows the cursor on cards
  if (finePointer) document.addEventListener("pointermove", e => {
    const c = e.target.closest(".spot"); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", `${e.clientX - r.left}px`); c.style.setProperty("--my", `${e.clientY - r.top}px`);
  });

  // Magnetic primary buttons
  if (finePointer && !reduceMotion) document.querySelectorAll(".magnetic").forEach(b => {
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`; });
    b.addEventListener("pointerleave", () => { b.style.transform = ""; });
  });

  // Lightbox for every screenshot group
  const groups = { sites: SITES.map(w => ({ src: w.shot, title: w.title, text: `${w.kindLabel} · ${w.client}` })), systems: window.SYSTEMS.map(s => ({ src: s.shot, title: s.title, text: s.text })) };
  const lb = document.createElement("div");
  lb.className = "lightbox"; lb.hidden = true; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Screenshot viewer");
  lb.innerHTML = `<button class="lb-close" type="button" aria-label="Close">✕</button>
    <button class="lb-nav prev" type="button" aria-label="Previous">‹</button>
    <figure><img alt=""><figcaption><b></b><span></span><em></em></figcaption></figure>
    <button class="lb-nav next" type="button" aria-label="Next">›</button>`;
  document.body.append(lb);
  let lbGroup = [], lbIdx = 0, lastFocus = null;
  const lbShow = i => {
    lbIdx = (i + lbGroup.length) % lbGroup.length;
    const it = lbGroup[lbIdx];
    lb.querySelector("img").src = it.src; lb.querySelector("img").alt = it.title;
    lb.querySelector("b").textContent = it.title; lb.querySelector("figcaption span").textContent = it.text;
    lb.querySelector("em").textContent = `${lbIdx + 1} / ${lbGroup.length}`;
  };
  const lbOpen = (g, i, from) => { lbGroup = groups[g]; lastFocus = from; lb.hidden = false; document.body.classList.add("lb-open"); lbShow(i); lb.querySelector(".lb-close").focus(); };
  const lbClose = () => { lb.hidden = true; document.body.classList.remove("lb-open"); if (lastFocus) lastFocus.focus(); };
  document.addEventListener("click", e => { const t = e.target.closest("[data-lightbox]"); if (t) lbOpen(t.dataset.lightbox, +t.dataset.index, t); });
  lb.addEventListener("click", e => { if (e.target === lb) lbClose(); });
  lb.querySelector(".lb-close").addEventListener("click", lbClose);
  lb.querySelector(".prev").addEventListener("click", () => lbShow(lbIdx - 1));
  lb.querySelector(".next").addEventListener("click", () => lbShow(lbIdx + 1));
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") lbClose();
    if (e.key === "ArrowLeft") lbShow(lbIdx - 1);
    if (e.key === "ArrowRight") lbShow(lbIdx + 1);
  });
  let sx = null;
  lb.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) lbShow(lbIdx + (dx < 0 ? 1 : -1)); sx = null; });
  // Soft light that follows the cursor across the grid background
  if (finePointer) addEventListener("pointermove", e => {
    root.style.setProperty("--cx", `${e.clientX}px`); root.style.setProperty("--cy", `${e.clientY}px`);
  }, { passive: true });

  // Side dot rail: one dot per labelled section, highlights the one in view
  const railSections = [...document.querySelectorAll("[data-rail]")];
  if (railSections.length > 1) {
    const rail = document.createElement("nav");
    rail.className = "dot-rail"; rail.setAttribute("aria-label", "Sections");
    rail.innerHTML = railSections.map(sec => `<a href="#${sec.id}"><span>${esc(sec.dataset.rail)}</span></a>`).join("");
    document.body.append(rail);
    const dots = [...rail.children];
    const rio = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) dots.forEach((d, k) => d.classList.toggle("on", railSections[k] === en.target));
    }), { rootMargin: "-45% 0px -50% 0px" });
    railSections.forEach(sec => rio.observe(sec));
  }

  // Live clocks: Nicole's time in Manila next to New York
  const faces = [...document.querySelectorAll(".clock-face[data-tz]")];
  if (faces.length) {
    const tick = () => faces.forEach(f => {
      const parts = new Intl.DateTimeFormat("en-US", { timeZone: f.dataset.tz, hour: "numeric", minute: "numeric", second: "numeric", hour12: false }).formatToParts(new Date());
      const get = t => +parts.find(p => p.type === t).value;
      const h = get("hour") % 24, m = get("minute"), sec = get("second");
      f.querySelector(".h").style.transform = `rotate(${(h % 12) * 30 + m * .5}deg)`;
      f.querySelector(".m").style.transform = `rotate(${m * 6}deg)`;
      f.querySelector(".s").style.transform = `rotate(${sec * 6}deg)`;
      const cap = f.parentElement.querySelector(".clock-cap b");
      if (cap) cap.textContent = new Intl.DateTimeFormat("en-US", { timeZone: f.dataset.tz, hour: "numeric", minute: "2-digit" }).format(new Date());
    });
    tick(); setInterval(tick, 1000);
  }

  // Twinkling starfield behind the closing call to action
  const cv = document.getElementById("stars");
  if (cv && cv.getContext) {
    const ctx = cv.getContext("2d");
    let stars = [], W = 0, H = 0;
    const size = () => {
      const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.round(W * H / 2600) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.3 + .2, p: Math.random() * 6.28, v: Math.random() * .02 + .005 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      stars.forEach(st => { st.p += st.v; ctx.globalAlpha = .25 + .55 * (Math.sin(st.p) + 1) / 2; ctx.fillStyle = "#F3F1EC"; ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, 6.28); ctx.fill(); });
      if (!reduceMotion) requestAnimationFrame(draw);
    };
    size(); draw(); addEventListener("resize", size);
  }

  // Website screenshots tilt slightly toward the cursor
  if (finePointer && !reduceMotion) document.querySelectorAll(".site-card:not(.fan .site-card) .browser").forEach(b => {
    b.addEventListener("pointermove", e => {
      const r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      b.style.transform = `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 6}deg) translateY(-4px)`;
    });
    b.addEventListener("pointerleave", () => { b.style.transform = ""; });
  });
})();

// Keep heading levels in order for screen readers and search engines:
// if an h3 follows the page h1 with no h2 between, add a hidden h2 label.
(function fixHeadingOrder() {
  const labels = { websites: "Websites", work: "Builds", skills: "Skills by area", services: "Services", finance: "Finance", systems: "Systems and integrations" };
  const main = document.querySelector("main");
  const label = main && labels[main.dataset.page];
  if (!label) return;
  const heads = [...main.querySelectorAll("h1, h2, h3")];
  const i = heads.findIndex(h => h.tagName === "H1");
  const next = heads[i + 1];
  if (i < 0 || !next || next.tagName !== "H3") return;
  let block = next;
  while (block.parentElement && block.parentElement !== main && !block.parentElement.contains(heads[i])) block = block.parentElement;
  const h2 = document.createElement("h2");
  h2.className = "sr-only"; h2.textContent = label;
  block.parentElement.insertBefore(h2, block);
})();
