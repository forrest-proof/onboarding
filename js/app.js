(() => {
  const D = window.PROOF;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/`(.+?)`/g, "<code>$1</code>").replace(/\[(.+?)\]\((#\/[\w\/-]+)\)/g, '<a href="$2">$1</a>');
  const strip = s => String(s ?? "").replace(/[*`]/g, "");

  /* ---------- saved state ---------- */
  const KEY = "proof-onboarding-v1";
  let S = { done: {}, check: {}, best: {} };
  try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { /* private mode: fine */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } };

  /* ---------- transient state ---------- */
  const stepIdx = {};      // processId -> current step
  const showAll = {};      // processId -> bool
  const answers = {};      // questionId -> chosen option
  let lifeSel = "budgeting";

  /* ---------- lookups ---------- */
  const contact = id => D.contacts.find(c => c.id === id);
  const proc = id => D.processes.find(p => p.id === id);
  const hasLesson = p => p.steps.length > 0;
  const lessons = () => D.processes.filter(hasLesson);

  const LIFE = [
    { id: "budgeting", label: "Budget", emoji: "🧮", sub: "Plan it", proc: "budgeting", owner: "AM + Forrest & Lindsay",
      text: "Every event starts with a conversation and a line-itemed budget, built with Forrest and Lindsay." },
    { id: "sow", label: "SOW", emoji: "✍️", sub: "Agree it", proc: "sow", owner: "Forrest sends, AM copied",
      text: "The budget becomes a Statement of Work. Send it to Forrest along with who is signing." },
    { id: "pos", label: "PO", emoji: "📑", sub: "Fund it", proc: "pos", owner: "Diageo opens, Forrest logs",
      text: "Once the SOW is signed, the client opens a PO. That's the funding. Forrest logs it in proof.management. **The PO has to be in place before the event gets its Emburse code.**" },
    { id: "event", label: "Event", emoji: "🎉", sub: "Run it", proc: null, owner: "The whole team",
      text: "Production and project management bring the experience to life. Every event must already be tied to a **PO** and have an **Emburse code**. Keep receipts as you go!" },
    { id: "expense-reporting", label: "Expenses", emoji: "🧾", sub: "Tag it", proc: "expense-reporting", owner: "Everyone, weekly by Wednesday",
      text: "Every expense gets a receipt, a business purpose, and an event in Emburse Spend." },
    { id: "reconciliation", label: "Reconcile", emoji: "⚖️", sub: "Prove it", proc: "reconciliation", owner: "AM + Forrest & Lindsay",
      text: "Compare budget to actuals, land on a number, and report final costs back to the brand." },
  ];

  const PAGES = [
    { id: "home", label: "Start here", ico: "👋" },
    { id: "how", label: "How we work", ico: "🧭" },
    { id: "people", label: "People & who to ask", ico: "👥" },
    { id: "tools", label: "Tools", ico: "🛠️" },
    { id: "processes", label: "Processes", ico: "🔁" },
    { id: "glossary", label: "Glossary", ico: "📖" },
    { id: "checklist", label: "Checklist", ico: "✅" },
    { id: "quiz", label: "Quiz", ico: "🎯" },
  ];

  /* ---------- small renderers ---------- */
  const statusLabel = { draft: "Draft", soon: "In progress" };   // finished ("ready") items show no badge
  const pill = s => statusLabel[s] ? `<span class="pill ${s}">${statusLabel[s]}</span>` : "";
  const initials = n => n.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
  const person = c => `
    <div class="card person">
      <div class="avatar" aria-hidden="true">${esc(initials(c.name))}</div>
      <div><strong>${esc(c.name)}</strong><small>${esc(c.role)}</small>
      <small><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></small></div>
    </div>`;
  const todo = t => t ? `<div class="callout todo"><h3>✏️ Still to write</h3><p>${md(t)}</p></div>` : "";

  /* ---------- pages ---------- */
  const pages = {};

  pages.home = () => `
    <div class="page">
      <div class="hero">
        <h1>Welcome to Proof <span class="wave">👋</span></h1>
        <p class="lead">${esc(D.company.name)}: ${esc(D.company.tagline.toLowerCase())} This is your guide to how we work, and a reference you can come back to any time.</p>
        <div class="row"><a class="btn" href="#/how">Start the tour</a><a class="btn ghost" href="#/processes">Jump to processes</a></div>
      </div>

      <section>
        <h2>The life of an event</h2>
        <p class="muted">Almost everything we do follows this path. Click each stage to see what happens and who's involved.</p>
        <div class="life" role="tablist" aria-label="Event lifecycle">
          ${LIFE.map((n, i) => `${i ? '<span class="arrow" aria-hidden="true">→</span>' : ""}
            <button class="node ${n.id === lifeSel ? "sel" : ""}" role="tab" aria-selected="${n.id === lifeSel}" data-act="life" data-id="${n.id}">
              <span class="emoji">${n.emoji}</span><b>${n.label}</b><small>${n.sub}</small></button>`).join("")}
        </div>
        <div id="lifePanel">${lifePanel()}</div>
        ${D.eventRule ? `<div class="callout" style="margin-top:16px"><h3>⚠️ ${esc(D.eventRule.title)}</h3><p>${md(D.eventRule.text)}</p></div>` : ""}
      </section>

      <section>
        <h2>Where to next?</h2>
        <div class="grid">
          ${[["#/how", "🧭", "How we work", "Our values, hours, and the way we treat clients."],
             ["#/people", "👥", "People & who to ask", "The three disciplines and the right person for any question."],
             ["#/tools", "🛠️", "Tools", "Emburse, proof.management, and the rest of the toolbox."],
             ["#/processes", "🔁", "Processes", "Step-by-step walkthroughs for the work you'll do."],
             ["#/quiz", "🎯", "Quiz", "Check what stuck, with instant feedback."],
             ["#/glossary", "📖", "Glossary", "Decode the acronyms."]]
            .map(([h, e, t, d]) => `<a class="card" href="${h}"><span class="emoji">${e}</span><h3>${t}</h3><p class="muted">${d}</p></a>`).join("")}
        </div>
      </section>
    </div>`;

  const lifePanel = () => {
    const n = LIFE.find(x => x.id === lifeSel);
    const link = n.proc ? `<a class="btn" href="#/process/${n.proc}">Open the ${esc(n.label)} walkthrough →</a>` : "";
    return `<div class="card life-panel"><h3>${n.emoji} ${esc(n.label)}</h3><p>${md(n.text)}</p>
      <p class="muted"><strong>Who:</strong> ${esc(n.owner)}</p>${link}</div>`;
  };

  pages.how = () => `
    <div class="page">
      <h1>How we work</h1>
      <p class="lead">${esc(D.company.tagline)}</p>

      <section><h2>What we believe</h2>
        <div class="grid three">${D.values.map(v => `<div class="card"><span class="emoji">${v.icon}</span><h3>${esc(v.title)}</h3><p>${md(v.text)}</p></div>`).join("")}</div>
      </section>

      <section><h2>Rhythm & response times</h2>
        <div class="stats">${D.norms.map(n => `<div class="card stat"><b>${esc(n.value)}</b><span>${esc(n.label)}</span><small>${esc(n.note)}</small></div>`).join("")}</div>
      </section>

      <section><h2>Who we work for</h2>
        ${D.clients.map(c => `<div class="card"><h3>${esc(c.name)}</h3><p>${md(c.text)}</p>
          <div class="tags">${c.brands.map(b => `<span class="tag">${esc(b)}</span>`).join("")}</div></div>`).join("")}
      </section>
      ${D.ambassadorNote ? `<section><h2>The Ambassador program</h2><div class="card"><p>${md(D.ambassadorNote)}</p></div></section>` : ""}
      <div class="pager"><span></span><a class="btn" href="#/people">Next: People →</a></div>
    </div>`;

  pages.people = () => {
    const topics = D.askTopics;
    return `
    <div class="page">
      <h1>People & who to ask</h1>
      <p class="lead">Three disciplines work together on every event. Each one "owns" something different.</p>

      <section><h2>Leadership</h2>
        <div class="org" role="img" aria-label="Leadership: ${esc(D.leadership.map(l => l.name + ", " + l.title).join("; "))}">
          <div class="box top"><strong>${esc(D.leadership[0].name)}</strong><small>${esc(D.leadership[0].title)}</small></div>
          <div class="link"></div>
          <div class="lvl">${D.leadership.slice(1).map(l => `<div class="box"><strong>${esc(l.name)}</strong><small>${esc(l.title)}</small></div>`).join("")}</div>
        </div>
      </section>

      <section><h2>The three disciplines</h2>
        <div class="grid three">${D.disciplines.map(d => `
          <div class="card"><div class="motto">${esc(d.motto)}</div><h3>${esc(d.name)}</h3>
          <p class="muted">${esc(d.short)}</p>
          <ul>${d.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("")}</div>
      </section>

      <section><h2>Who do I ask?</h2>
        <label for="askSel" class="muted">Pick what you need help with:</label><br>
        <select id="askSel" data-act="ask"><option value="">Choose a topic…</option>
          ${topics.map((t, i) => `<option value="${i}">${esc(t.topic)}</option>`).join("")}</select>
        <div id="askOut" class="grid two" style="margin-top:16px"></div>
      </section>

      <section><h2>Everyone's contact info</h2>
        <div class="card" style="margin-bottom:16px"><h3>🔎 Looking for someone else?</h3>
          <p>The org page in proof.management shows <strong>current brand assignments</strong> and <strong>contact info for everyone at the company</strong>.</p>
          <a class="btn" href="${esc(D.orgUrl)}" target="_blank" rel="noopener">Open proof.management/org ↗</a></div>
        <div class="grid two">${D.contacts.map(person).join("")}</div>
      </section>
    </div>`;
  };

  pages.tools = () => `
    <div class="page">
      <h1>Tools</h1>
      <p class="lead">${md(D.toolsIntro)}</p>
      <div class="grid two" style="margin-top:22px">
        ${D.tools.map(t => `
        <div class="card" id="tool-${t.id}">
          <span class="emoji">${t.icon}</span><h3>${esc(t.name)}</h3>
          <p>${md(t.what)}</p>
          <ul>${t.use.map(u => `<li>${md(u)}</li>`).join("")}</ul>
          ${t.owner ? `<p class="muted"><strong>Questions:</strong> ${esc(t.owner)}</p>` : ""}
          ${t.url ? `<p><a class="btn ghost" href="${esc(t.url)}" target="_blank" rel="noopener">Open ${esc(t.urlLabel || t.name)} ↗</a></p>` : ""}
          ${t.note ? `<div class="callout"><p>${md(t.note)}</p></div>` : ""}
          ${todo(t.todo)}
        </div>`).join("")}
      </div>
    </div>`;

  pages.processes = () => {
    const stages = [...new Set(D.processes.map(p => p.stage))];
    return `
    <div class="page">
      <h1>Processes</h1>
      <p class="lead">Each process has a short walkthrough, the mistakes people commonly make, who to ask, and a quick quiz. They're listed in the order they happen.</p>
      ${stages.map(st => `<section><h2>${esc(st)}</h2><div class="grid">
        ${D.processes.filter(p => p.stage === st).map(p => `
          <a class="card" href="#/process/${p.id}">
            <span class="emoji">${p.icon}</span><h3>${esc(p.name)} ${S.done[p.id] ? "✅" : ""}</h3>
            <p class="muted">${esc(p.summary)}</p>${pill(p.status)}</a>`).join("")}
      </div></section>`).join("")}
    </div>`;
  };

  pages.process = id => {
    const p = proc(id);
    if (!p) return notFound();
    const i = D.processes.indexOf(p);
    const prev = D.processes[i - 1], next = D.processes[i + 1];
    const qs = D.quiz.filter(q => q.topic === p.id);
    return `
    <div class="page">
      <div class="crumbs"><a href="#/processes">Processes</a> › ${esc(p.name)}</div>
      <h1>${p.icon} ${esc(p.name)}</h1>
      <p class="lead">${esc(p.summary)} ${pill(p.status)}</p>

      ${p.purpose || p.trigger ? `<div class="grid two">
        ${p.purpose ? `<div class="card"><h3>🎯 Why it exists</h3><p>${md(p.purpose)}</p></div>` : ""}
        ${p.trigger ? `<div class="card"><h3>⏰ What starts it</h3><p>${md(p.trigger)}</p></div>` : ""}</div>` : ""}
      ${p.note ? `<p class="muted" style="margin-top:14px">${md(p.note)}</p>` : ""}

      ${hasLesson(p) ? `<section><h2>Walkthrough</h2><div id="stepper">${stepper(p)}</div></section>` : ""}

      ${p.mistakes.length ? `<section><h2>Common mistakes</h2><div class="callout warn"><ul>${p.mistakes.map(m => `<li>${md(m)}</li>`).join("")}</ul></div></section>` : ""}
      ${p.tips && p.tips.length ? `<section><h2>Good to know</h2><div class="callout"><ul>${p.tips.map(m => `<li>${md(m)}</li>`).join("")}</ul></div></section>` : ""}
      ${p.ask && p.ask.length ? `<section><h2>Who to ask</h2><div class="grid two">${p.ask.map(a => person(contact(a))).join("")}</div></section>` : ""}
      ${p.todo ? `<section>${todo(p.todo)}</section>` : ""}

      ${qs.length ? `<section><h2>Check yourself</h2><div id="quiz-${p.id}">${quizHTML(qs, p.id)}</div></section>` : ""}

      ${hasLesson(p) ? `<section><div class="row">
        <button class="btn ${S.done[p.id] ? "ghost" : ""}" data-act="done" data-id="${p.id}">${S.done[p.id] ? "✅ Completed (click to undo)" : "Mark this lesson complete"}</button></div></section>` : ""}

      <div class="pager">
        ${prev ? `<a class="btn ghost" href="#/process/${prev.id}">← ${esc(prev.name)}</a>` : "<span></span>"}
        ${next ? `<a class="btn ghost" href="#/process/${next.id}">${esc(next.name)} →</a>` : "<span></span>"}
      </div>
    </div>`;
  };

  const stepper = p => {
    const n = p.steps.length, i = Math.min(stepIdx[p.id] || 0, n - 1);
    const all = !!showAll[p.id];
    const head = `<div class="stepper-head">
      ${all ? "<span></span>" : `<div class="dots">${p.steps.map((_, k) => `<button class="dot ${k < i ? "past" : k === i ? "cur" : ""}" data-act="step" data-id="${p.id}" data-i="${k}" aria-label="Step ${k + 1}" ${k === i ? 'aria-current="step"' : ""}>${k + 1}</button>`).join("")}</div>`}
      <div class="seg" role="group" aria-label="View"><button class="${all ? "" : "on"}" data-act="view" data-id="${p.id}" data-v="one">One at a time</button><button class="${all ? "on" : ""}" data-act="view" data-id="${p.id}" data-v="all">All steps</button></div></div>`;
    if (all) return head + `<ol class="all">${p.steps.map(s => `<li><div><strong>${esc(s.title)}</strong><p>${md(s.detail)}</p></div></li>`).join("")}</ol>`;
    const s = p.steps[i];
    return head + `<div class="card step-card"><div class="num">Step ${i + 1} of ${n}</div><h3>${esc(s.title)}</h3><p>${md(s.detail)}</p></div>
      <div class="row" style="margin-top:14px"><button class="btn ghost" data-act="step" data-id="${p.id}" data-i="${i - 1}" ${i === 0 ? "disabled" : ""}>← Back</button>
      <button class="btn" data-act="step" data-id="${p.id}" data-i="${i + 1}" ${i === n - 1 ? "disabled" : ""}>Next →</button></div>`;
  };

  pages.glossary = () => `
    <div class="page">
      <h1>Glossary</h1>
      <p class="lead">Proof-speak, decoded.</p>
      <input class="filter" id="gFilter" type="search" placeholder="Filter terms…" aria-label="Filter glossary">
      <dl class="gloss" id="gList">${glossList("")}</dl>
    </div>`;
  const glossList = q => {
    q = q.toLowerCase();
    const items = [...D.glossary].sort((a, b) => a.term.localeCompare(b.term)).filter(g => (g.term + g.def).toLowerCase().includes(q));
    return items.length ? items.map(g => `<div><dt>${esc(g.term)}</dt><dd>${md(g.def)}</dd></div>`).join("") : `<p class="muted">No matches.</p>`;
  };

  pages.checklist = () => {
    const total = D.checklist.reduce((a, g) => a + g.items.length, 0);
    return `
    <div class="page">
      <h1>Onboarding checklist</h1>
      <p class="lead">Tick things off as you go. Your progress is saved in this browser. <span class="pill draft">Draft</span></p>
      <p class="muted" id="checkCount">${checkCount()} of ${total} done</p>
      ${D.checklist.map((g, gi) => `<section><h2>${esc(g.when)}</h2><div class="card">
        ${g.items.map((it, ii) => { const k = `${gi}-${ii}`; return `<label class="check"><input type="checkbox" data-act="check" data-k="${k}" ${S.check[k] ? "checked" : ""}><span>${md(it)}</span></label>`; }).join("")}
      </div></section>`).join("")}
    </div>`;
  };
  const checkCount = () => Object.values(S.check).filter(Boolean).length;

  pages.quiz = () => `
    <div class="page">
      <h1>Quiz</h1>
      <p class="lead">${D.quiz.length} questions across everything you've covered. Pick an answer for instant feedback.</p>
      <div id="quiz-all">${quizHTML(D.quiz, "all")}</div>
    </div>`;

  const quizHTML = (qs, scope) => {
    const answered = qs.filter(q => answers[q.id] !== undefined);
    const correct = answered.filter(q => answers[q.id] === q.answer).length;
    const body = qs.map((q, qi) => {
      const a = answers[q.id], done = a !== undefined;
      return `<div class="card q"><h3>${qs.length > 1 ? qi + 1 + ". " : ""}${md(q.q)}</h3><div class="opts">
        ${q.options.map((o, oi) => `<button class="opt ${done ? (oi === q.answer ? "right" : oi === a ? "wrong" : "") : ""}" data-act="answer" data-q="${q.id}" data-i="${oi}" data-scope="${scope}" ${done ? "disabled" : ""}>${done && oi === q.answer ? "✓ " : done && oi === a ? "✗ " : ""}${esc(o)}</button>`).join("")}
      </div>${done ? `<p class="why">${a === q.answer ? "🎉 Nice! " : "Not quite. "}${md(q.why)}</p>` : ""}</div>`;
    }).join("");
    let end = "";
    if (answered.length === qs.length && qs.length) {
      const pct = Math.round((correct / qs.length) * 100);
      S.best[scope] = Math.max(S.best[scope] || 0, pct); save();
      end = `<div class="card score"><b>${correct} / ${qs.length}</b><p>${pct === 100 ? "Perfect score! 🏆" : pct >= 70 ? "Solid work. Review the explanations above for the rest." : "Good start. Re-read the lessons and try again."}</p>
        <button class="btn" data-act="retry" data-scope="${scope}">Try again</button></div>`;
    }
    return body + end;
  };

  const notFound = () => `<div class="page"><h1>Hmm, can't find that</h1><p><a class="btn" href="#/home">Back to start</a></p></div>`;

  /* ---------- router ---------- */
  const fmtDate = iso => { const d = new Date(iso + "T12:00:00"); return isNaN(d) ? iso : d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }); };
  const view = $("#view");
  const route = () => {
    const [pg, arg] = location.hash.replace(/^#\/?/, "").split("/");
    const name = pg || "home";
    const html = name === "process" ? pages.process(arg) : pages[name] ? pages[name]() : notFound();
    view.innerHTML = html + `<div class="foot">Last updated by Forrest on ${esc(fmtDate(D.lastUpdated))}</div>`;
    window.scrollTo(0, 0);
    document.title = (name === "home" ? "" : titleFor(name, arg) + " · ") + "How Proof Works";
    renderNav(name, arg);
    closeMenu();
  };
  const titleFor = (name, arg) => name === "process" ? (proc(arg) || { name: "Process" }).name : (PAGES.find(p => p.id === name) || { label: "Page" }).label;

  const renderNav = (name, arg) => {
    const inProc = name === "process" || name === "processes";
    $("#nav").innerHTML = PAGES.map(p => {
      const act = p.id === name;
      let h = `<a href="#/${p.id}" class="${act ? "active" : ""}" ${act ? 'aria-current="page"' : ""}><span class="ico">${p.ico}</span>${p.label}</a>`;
      if (p.id === "processes" && inProc) {
        h += D.processes.map(pr => `<a class="sub ${name === "process" && arg === pr.id ? "active" : ""}" href="#/process/${pr.id}">${esc(pr.name)}${S.done[pr.id] ? '<span class="tick">✓</span>' : ""}</a>`).join("");
      }
      return h;
    }).join("");
    const L = lessons(), done = L.filter(p => S.done[p.id]).length, pct = L.length ? Math.round(done / L.length * 100) : 0;
    $("#progress").innerHTML = `Lessons complete: <strong>${done} / ${L.length}</strong><div class="bar"><i style="width:${pct}%"></i></div>`;
  };

  /* ---------- events ---------- */
  const rerender = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };

  document.addEventListener("click", e => {
    const t = e.target.closest("[data-act]"); if (!t) return;
    const act = t.dataset.act;
    if (act === "life") { lifeSel = t.dataset.id; rerender("#lifePanel", lifePanel());
      $$(".node").forEach(n => { const on = n.dataset.id === lifeSel; n.classList.toggle("sel", on); n.setAttribute("aria-selected", on); }); }
    else if (act === "step") { const p = proc(t.dataset.id), i = +t.dataset.i; if (i >= 0 && i < p.steps.length) { stepIdx[p.id] = i; rerender("#stepper", stepper(p)); } }
    else if (act === "view") { const p = proc(t.dataset.id); showAll[p.id] = t.dataset.v === "all"; rerender("#stepper", stepper(p)); }
    else if (act === "done") { const id = t.dataset.id; S.done[id] = !S.done[id]; save(); route(); }
    else if (act === "answer") {
      const q = D.quiz.find(x => x.id === t.dataset.q); answers[q.id] = +t.dataset.i;
      const scope = t.dataset.scope; const qs = scope === "all" ? D.quiz : D.quiz.filter(x => x.topic === scope);
      rerender("#quiz-" + scope, quizHTML(qs, scope));
    }
    else if (act === "retry") {
      const scope = t.dataset.scope; const qs = scope === "all" ? D.quiz : D.quiz.filter(x => x.topic === scope);
      qs.forEach(q => delete answers[q.id]); rerender("#quiz-" + scope, quizHTML(qs, scope));
      $("#quiz-" + scope).scrollIntoView({ block: "start" });
    }
  });

  document.addEventListener("change", e => {
    const t = e.target.closest("[data-act]"); if (!t) return;
    if (t.dataset.act === "check") {
      S.check[t.dataset.k] = t.checked; save();
      const total = D.checklist.reduce((a, g) => a + g.items.length, 0);
      $("#checkCount").textContent = `${checkCount()} of ${total} done`;
    } else if (t.dataset.act === "ask") {
      const topic = D.askTopics[+t.value];
      rerender("#askOut", topic ? topic.who.map(w => person(contact(w))).join("") : "");
    }
  });

  document.addEventListener("input", e => {
    if (e.target.id === "gFilter") rerender("#gList", glossList(e.target.value));
  });

  /* ---------- search ---------- */
  const INDEX = [];
  const buildIndex = () => {
    PAGES.forEach(p => INDEX.push({ kind: "Page", title: p.label, text: "", href: `#/${p.id}` }));
    D.processes.forEach(p => INDEX.push({ kind: "Process", title: p.name, text: [p.summary, p.purpose, p.trigger, ...p.steps.map(s => s.title + " " + s.detail), ...p.mistakes, ...(p.tips || [])].join(" "), href: `#/process/${p.id}` }));
    D.tools.forEach(t => INDEX.push({ kind: "Tool", title: t.name, text: t.what + " " + t.use.join(" "), href: `#/tools` }));
    D.glossary.forEach(g => INDEX.push({ kind: "Glossary", title: g.term, text: g.def, href: `#/glossary` }));
    D.contacts.forEach(c => INDEX.push({ kind: "Person", title: c.name, text: c.role + " " + c.email, href: `#/people` }));
    D.values.forEach(v => INDEX.push({ kind: "Value", title: v.title, text: v.text, href: `#/how` }));
  };
  const searchBox = $("#search"), resBox = $("#results");
  const doSearch = q => {
    q = q.trim().toLowerCase();
    if (!q) { resBox.hidden = true; return; }
    const words = q.split(/\s+/);
    const hits = INDEX.map(it => {
      const t = it.title.toLowerCase(), x = strip(it.text).toLowerCase();
      if (!words.every(w => t.includes(w) || x.includes(w))) return null;
      return { it, score: (words.every(w => t.includes(w)) ? 10 : 0) + (t.startsWith(q) ? 5 : 0) };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 8);
    resBox.innerHTML = hits.length
      ? hits.map(({ it }) => `<a href="${it.href}"><span class="kind">${it.kind}</span><strong>${esc(strip(it.title))}</strong><small>${esc(snippet(strip(it.text), words[0]))}</small></a>`).join("")
      : `<div class="none">Nothing found for "${esc(q)}".</div>`;
    resBox.hidden = false;
  };
  const snippet = (txt, w) => { if (!txt) return ""; const i = Math.max(0, txt.toLowerCase().indexOf(w)); return (i > 30 ? "…" : "") + txt.slice(Math.max(0, i - 30), i + 80) + (txt.length > i + 80 ? "…" : ""); };
  searchBox.addEventListener("input", () => doSearch(searchBox.value));
  searchBox.addEventListener("focus", () => doSearch(searchBox.value));
  resBox.addEventListener("click", () => { resBox.hidden = true; searchBox.value = ""; });
  document.addEventListener("click", e => { if (!e.target.closest(".search")) resBox.hidden = true; });
  document.addEventListener("keydown", e => {
    if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); searchBox.focus(); }
    if (e.key === "Escape") { resBox.hidden = true; searchBox.blur(); closeMenu(); }
    if (e.key === "Enter" && document.activeElement === searchBox) { const a = $("a", resBox); if (a) { location.hash = a.getAttribute("href"); resBox.hidden = true; searchBox.value = ""; searchBox.blur(); } }
  });

  /* ---------- mobile menu ---------- */
  const closeMenu = () => { document.body.classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false"); };
  $("#menuBtn").addEventListener("click", () => { const o = document.body.classList.toggle("open"); $("#menuBtn").setAttribute("aria-expanded", o); });
  $("#scrim").addEventListener("click", closeMenu);

  /* ---------- go ---------- */
  buildIndex();
  window.addEventListener("hashchange", route);
  route();
})();
