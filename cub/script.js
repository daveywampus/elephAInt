// =====================================================================
//  NUMBERS — every estimate the app uses lives here.
//  Fact-check these, update them, and cite your source in the HTML.
//  Wh = watt-hours of electricity. Water in milliliters. CO2 in grams.
// =====================================================================
const NUMBERS = {
  // Energy per use, with an optimistic / typical / pessimistic range
  aiTasks: {
    // Short text tasks share Google's measured "median prompt" estimate
    quick:     { label: "Quick question or chat", unit: "prompt", basis: "quick", wh: { low: 0.24, typical: 0.3, high: 3 } },
    brainstorm:{ label: "Brainstorm ideas or headlines", unit: "prompt", basis: "quick", wh: { low: 0.24, typical: 0.3, high: 3 } },
    grammar:   { label: "Grammar or spelling check", unit: "prompt", basis: "quick", wh: { low: 0.24, typical: 0.3, high: 3 } },
    translate: { label: "Translate a passage", unit: "prompt", basis: "quick", wh: { low: 0.24, typical: 0.3, high: 3 } },
    search:    { label: "AI answer in a search engine", unit: "search", basis: "quick", wh: { low: 0.24, typical: 0.3, high: 3 } },
    // Longer inputs or outputs cost more
    long:      { label: "Feedback on a full draft", unit: "prompt", basis: "long", wh: { low: 1, typical: 2.5, high: 10 } },
    summary:   { label: "Summarize an article, PDF or transcript", unit: "prompt", basis: "long", wh: { low: 1, typical: 2.5, high: 10 } },
    code:      { label: "Build or fix code (like a CodePen app)", unit: "prompt", basis: "long", wh: { low: 1, typical: 2.5, high: 10 } },
    deep:      { label: "Deep research / “thinking” mode", unit: "run", basis: "deep", wh: { low: 5, typical: 15, high: 40 } },
    image:     { label: "Generate an image", unit: "image", basis: "image", wh: { low: 1, typical: 3, high: 6 } },
    video:     { label: "Generate a short video (~5 sec)", unit: "video", basis: "video", wh: { low: 100, typical: 900, high: 2000 } },
  },
  // Water per Wh: optimistic = data-center cooling only (Google 2025);
  // higher values add water used by power plants that make the electricity.
  waterPerWh: { low: 1.1, typical: 2.5, high: 5 },
  // CO2 per Wh: optimistic = Google's clean-energy figure; typical ≈ US grid average.
  co2PerWh: { low: 0.125, typical: 0.37, high: 0.6 },
  // Everyday screen time, energy per hour (device + network + data center)
  screen: {
    netflix:    { label: "Streaming shows (Netflix, YouTube)", whPerHour: 77 },
    bigtv:      { label: "Watching on a big TV", whPerHour: 100 },
    shortvideo: { label: "TikTok / Reels / Snapchat on a phone", whPerHour: 20 },
    music:      { label: "Streaming music (Spotify, Apple Music)", whPerHour: 45 },
    console:    { label: "Console gaming (online or offline)", whPerHour: 150 },
    pcgaming:   { label: "PC gaming (online or offline)", whPerHour: 300 },
    cloud:      { label: "Cloud gaming (Xbox Cloud, GeForce Now)", whPerHour: 520 },
    laptop:     { label: "Laptop browsing / homework", whPerHour: 30 },
  },
  // Things to compare against
  equiv: {
    tvWhPerHour: 100,      // a big TV
    netflixWhPerHour: 77,  // IEA, 2019 average
    phoneChargeWh: 15,     // one full smartphone charge
    microwaveWatts: 1100,
    dropMl: 0.05,
    flushMl: 6000,         // one 1.6-gallon toilet flush
    carGramsPerMile: 400,  // average US passenger car
    paperSheetMl: 5100,    // water to make one sheet of paper (Masley 2025: 2,550 prompts x 2 mL)
    dailyFootprintMl: 1600000, // average American's daily water footprint, 422 gal (Masley 2025)
  },
};

const MYTHS = [
  {
    claim: "“Every AI prompt uses a whole bottle of water.”",
    links: [{"t": "Washington Post estimate, via TechRepublic", "u": "https://techrepublic.com/article/generative-ai-data-center-water-use"}, {"t": "Google's 2025 measurement", "u": "https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference"}],
    fact: "Estimates vary a lot depending on what gets counted. A 2024 UC Riverside / Washington Post estimate put a 100-word GPT-4 email at about a bottle, counting water used at power plants. Google's 2025 measurement of its own Gemini found about 5 drops per median prompt, counting only data-center cooling. Different models, different years, different definitions. Always ask: what's included?",
  },
  {
    claim: "“Streaming 30 minutes of Netflix is like driving 4 miles.”",
    links: [{"t": "IEA fact-check", "u": "https://www.iea.org/commentaries/the-carbon-footprint-of-streaming-video-fact-checking-the-headlines"}],
    fact: "This went viral in 2019. The International Energy Agency fact-checked it and found it overstated streaming's footprint by roughly 30 to 60 times. Panic about new tech is not new.",
  },
  {
    claim: "“All screens are about the same.”",
    links: [{"t": "Carbon Trust white paper (PDF)", "u": "https://www.carbontrust.com/sites/default/files/documents/resource/public/Carbon-impact-of-video-streaming.pdf"}],
    fact: "Screen size matters a lot. The Carbon Trust found streaming on a 50-inch TV uses several times more than a laptop, and far more than a phone.",
  },
  {
    claim: "“If one prompt is tiny, AI's footprint is no big deal.”",
    links: [{"t": "IEA: Energy and AI", "u": "https://www.iea.org/reports/energy-and-ai"}],
    fact: "Both things can be true. One prompt is tiny, but billions of prompts a day add up, and new data centers can strain local power grids and water supplies. Per-person impact and total impact are different stories. A good reporter covers both.",
  },
  {
    claim: "“All AI use costs the same.”",
    links: [{"t": "MIT Technology Review", "u": "https://www.technologyreview.com/2025/05/20/1116327/ai-energy-usage-climate-footprint-big-tech/"}],
    fact: "Not even close. Generating a few seconds of AI video can use hundreds to thousands of times more energy than a quick text chat. A text prompt and a video prompt don't belong in the same headline.",
  },
  {
    claim: "“Playing online uses way more energy than playing offline.”",
    links: [{"t": "How-To Geek on game data", "u": "https://www.howtogeek.com/664369/does-online-gaming-really-use-a-ton-of-bandwidth/"}, {"t": "Berkeley Lab on cloud gaming", "u": "https://greengaming.lbl.gov/cloud-gaming"}],
    fact: "Not really. Most online games only send about 40 to 300 MB of data an hour, less than a tenth of an hour of HD Netflix. Almost all the energy is your console or PC itself. The exception is cloud gaming, where a data center runs the game and streams it to you like a video. That can add hundreds of watts.",
  },
  {
    claim: "“Cutting back on AI is a great way to save water.”",
    links: [{"t": "Andy Masley's essay", "u": "https://blog.andymasley.com/p/the-ai-water-issue-is-fake"}],
    fact: "Andy Masley (2025) runs the numbers: the average American's daily water footprint is about 422 gallons (1,600 liters), mostly from food, products and electricity. At about 2 mL per prompt, that's 800,000 prompts' worth every day. By his math, skipping one new pair of jeans saves more water than millions of prompts. Masley writes with a clear argument, so check his math against the other sources here.",
  },
  {
    claim: "“AI's water is the cooling water inside the data center.”",
    links: [{"t": "Andy Masley's essay", "u": "https://blog.andymasley.com/p/the-ai-water-issue-is-fake"}],
    fact: "Mostly not. Masley (2025) points out that about 80% of AI's reported water footprint happens at power plants making the electricity, not inside the data center. That's true of nearly everything that runs on electricity, including your laptop and your TV.",
  },
];

// ----------------------------- state ---------------------------------
const STORE_KEY = "ice-ice-maybe-v1";
let state = { ai: [], screen: [] };
let scenario = "typical";
let mythIndex = 0;

function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state.ai = Array.isArray(parsed.ai) ? parsed.ai : [];
      state.screen = Array.isArray(parsed.screen) ? parsed.screen : [];
      scenario = parsed.scenario || scenario;
    }
  } catch (e) { /* storage unavailable: keep working in memory */ }
}
function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ ...state, scenario }));
  } catch (e) { /* ignore */ }
}

// ----------------------------- helpers -------------------------------
const $ = (s) => document.querySelector(s);
const uid = () => Math.random().toString(36).slice(2, 10);
const todayStr = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD

function daysAgoStr(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toLocaleDateString("en-CA");
}

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function fmt(n) {
  if (!isFinite(n)) return "0";
  const a = Math.abs(n);
  if (a === 0) return "0";
  if (a < 0.01) return n.toFixed(3);
  if (a < 1) return n.toFixed(2);
  if (a < 10) return n.toFixed(1);
  return Math.round(n).toLocaleString();
}

function fmtEnergy(wh) {
  return wh >= 1000 ? `${fmt(wh / 1000)} kWh` : `${fmt(wh)} Wh`;
}
function fmtWater(ml) {
  return ml >= 1000 ? `${fmt(ml / 1000)} L` : `${fmt(ml)} mL`;
}
function fmtDuration(seconds) {
  if (seconds < 60) return `${fmt(seconds)} sec`;
  if (seconds < 3600) return `${fmt(seconds / 60)} min`;
  return `${fmt(seconds / 3600)} hr`;
}

// One sitting: everything logged counts. "Start over" clears it.
function inRange() { return true; }
function daysInRange() { return 1; }

function aiWh(entry) {
  const t = NUMBERS.aiTasks[entry.type];
  return t ? t.wh[scenario] * entry.count : 0;
}
function screenWh(entry) {
  const a = NUMBERS.screen[entry.activity];
  return a ? a.whPerHour * entry.hours : 0;
}

function totals() {
  const ai = state.ai.filter((e) => inRange(e.date));
  const sc = state.screen.filter((e) => inRange(e.date));
  const wh = ai.reduce((s, e) => s + aiWh(e), 0);
  const prompts = ai.reduce((s, e) => s + e.count, 0);
  const screenByActivity = {};
  sc.forEach((e) => {
    screenByActivity[e.activity] = (screenByActivity[e.activity] || 0) + screenWh(e);
  });
  const screenTotal = Object.values(screenByActivity).reduce((s, v) => s + v, 0);
  const blame = {};
  ai.forEach((e) => {
    if (e.blame) blame[e.blame] = (blame[e.blame] || 0) + aiWh(e);
  });
  return {
    wh, prompts, screenByActivity, screenTotal, blame,
    water: wh * NUMBERS.waterPerWh[scenario],
    co2: wh * NUMBERS.co2PerWh[scenario],
  };
}

// ----------------------------- render --------------------------------
function rangeLabel() {
  return "so far";
}

function renderVerdict(t) {
  const perDay = t.wh / daysInRange();
  let status, sweat = false;
  if (t.wh === 0) status = "The polar bears are thriving. Suspiciously.";
  else if (perDay < 5) status = "Polar bear status: chillin'.";
  else if (perDay < 30) status = "A cub sniffles, but recovers.";
  else if (perDay < 150) { status = "The polar bears are sweating. Mildly."; sweat = true; }
  else { status = "The ice is getting slushy. Someone go read a book."; sweat = true; }

  // glacier shrinks and the bear gets more nervous as usage grows
  const shrink = (wh) => Math.max(0.45, 1 - Math.log10(wh + 1) * 0.2);
  document.documentElement.style.setProperty("--iceA", shrink(perDay).toFixed(3));
  document.documentElement.style.setProperty("--iceB", shrink(t.screenTotal).toFixed(3));
  const dave = $("#davidImg");
  if (dave) dave.src = "../img/" + (t.screenTotal >= 150 ? "d2-worried" : t.screenTotal >= 30 ? "d2-surprised" : "d2-front-idle") + ".png";
  const mood = perDay < 5 ? "calm" : perDay < 30 ? "uneasy" : perDay < 150 ? "sweaty" : "panic";
  $("#scene").dataset.mood = mood;
  $("#moodCaption").textContent = {
    calm: "Chillin'. (He's always a little worried.)",
    uneasy: "Getting nervous…",
    sweaty: "Visibly sweating.",
    panic: "The glacier is shrinking!!",
  }[mood];

  const netflixMin = (t.wh / NUMBERS.equiv.netflixWhPerHour) * 60;
  let lines = `<p class="status">${status}</p>`;
  if (t.wh > 0) {
    lines += `<p>You used AI <strong>${t.prompts}</strong> time${t.prompts === 1 ? "" : "s"} ${rangeLabel()}, about <strong>${fmtEnergy(t.wh)}</strong> and <strong>${fmtWater(t.water)}</strong> of water. That's the same energy as <strong>${fmtDuration(netflixMin * 60)}</strong> of Netflix.</p>`;
  } else {
    lines += `<p>Nothing logged yet. Either you used your own brain, or you're hiding something. Log your AI use above to get your report.</p>`;
  }

  if (t.screenTotal > 0 && t.wh > 0) {
    const [topKey, topWh] = Object.entries(t.screenByActivity).sort((a, b) => b[1] - a[1])[0];
    const ratio = topWh / t.wh;
    if (ratio >= 1.5) {
      lines += `<p>📢 Plot twist: <strong>${esc(NUMBERS.screen[topKey].label)}</strong> used <strong>${fmt(ratio)}×</strong> more energy than all your AI use.</p>`;
    } else if (ratio < 0.67) {
      lines += `<p>Your AI use beat your other screen time. Fair enough. That one's on you.</p>`;
    }
  }

  const blameList = Object.entries(t.blame).sort((a, b) => b[1] - a[1]);
  if (blameList.length) {
    lines += `<p>🐾 The class that worried the bear most: <strong>${esc(blameList[0][0])}</strong>.</p>`;
  }

  if (t.wh > 0) {
    const readMin = Math.max(1, Math.ceil(netflixMin));
    lines += `<p class="penance">📚 <strong>Polar bear penance:</strong> skip ${readMin} minute${readMin === 1 ? "" : "s"} of streaming and read a paper book instead. In daylight, a book uses 0 Wh. The cubs thank you.</p>`;
  }
  $("#verdict").innerHTML = lines;
}

function renderStats(t) {
  const tiles = [
    { label: "AI uses", value: t.prompts, sub: rangeLabel() },
    { label: "Energy", value: fmtEnergy(t.wh), sub: `${NUMBERS.equiv.tvWhPerHour} Wh = 1 hr of big TV` },
    { label: "Water", value: fmtWater(t.water), sub: `≈ ${fmt(t.water / NUMBERS.equiv.dropMl)} drops` },
    { label: "CO₂", value: `${fmt(t.co2)} g`, sub: `≈ ${fmt((t.co2 / NUMBERS.equiv.carGramsPerMile) * 5280)} ft of driving` },
  ];
  $("#stats").innerHTML = tiles.map((x) => `
    <div class="stat"><div class="label">${x.label}</div><div class="value">${x.value}</div><div class="sub">${x.sub}</div></div>
  `).join("");
}

function renderBars(t) {
  const rows = [{ name: "Your AI use", wh: t.wh, ai: true }];
  Object.entries(t.screenByActivity).forEach(([k, wh]) => rows.push({ name: NUMBERS.screen[k].label, wh }));
  if (rows.length === 1 && t.wh === 0) {
    $("#bars").innerHTML = `<p class="empty">Log some AI use and screen time to see the comparison.</p>`;
    return;
  }
  if (rows.length === 1) {
    rows.push({ name: "1 hr of Netflix (for scale)", wh: NUMBERS.equiv.netflixWhPerHour });
  }
  rows.sort((a, b) => b.wh - a.wh);
  const max = Math.max(...rows.map((r) => r.wh), 0.0001);
  $("#bars").innerHTML = rows.map((r) => `
    <div class="bar-row ${r.ai ? "ai" : ""}">
      <span class="bar-name">${esc(r.name)}</span>
      <div class="bar-track">
        <div class="bar-fill" style="width:${(r.wh / max) * 100}%"></div>
        <span class="bar-val">${fmtEnergy(r.wh)}</span>
      </div>
    </div>`).join("");
}

function renderEquiv(t) {
  const e = NUMBERS.equiv;
  if (t.wh === 0) {
    $("#equiv").innerHTML = `<li class="empty">Nothing yet. The polar bears are watching.</li>`;
    return;
  }
  const items = [
    [fmtDuration((t.wh / e.tvWhPerHour) * 3600), "of watching a big TV"],
    [fmtDuration((t.wh / e.netflixWhPerHour) * 3600), "of streaming Netflix"],
    [fmt(t.wh / e.phoneChargeWh), "full phone charges"],
    [fmtDuration((t.wh / e.microwaveWatts) * 3600), "of running a microwave"],
    [fmt(t.water / e.dropMl), "drops of water"],
    [fmt(t.water / e.flushMl), "toilet flushes of water"],
    [fmt(t.water / e.paperSheetMl), "sheets of paper (the water it takes to make them)"],
    [`${fmt((t.water / e.dailyFootprintMl) * 100)}%`, "of the average American's daily water footprint"],
  ];
  $("#equiv").innerHTML = items.map(([n, label]) => `<li><span class="big">${n}</span><span>${label}</span></li>`).join("");
}

function renderLog() {
  const items = [
    ...state.ai.map((e) => ({ ...e, kind: "ai" })),
    ...state.screen.map((e) => ({ ...e, kind: "sc" })),
  ].sort((a, b) => b.ts.localeCompare(a.ts));

  if (!items.length) {
    $("#log").innerHTML = `<li class="empty">No entries yet.</li>`;
    return;
  }
  $("#log").innerHTML = items.map((e) => {
    if (e.kind === "ai") {
      const t = NUMBERS.aiTasks[e.type];
      return `<li>
        <div>
          <span class="tag ai">AI</span><strong>${esc(e.tool)}</strong> · ${e.count} × ${esc(t ? t.label : e.type)}
          ${e.note ? `<div>${esc(e.note)}</div>` : ""}
          <div class="meta">${e.blame ? `${esc(e.blame)} · ` : ""}${fmtEnergy(aiWh(e))}</div>
        </div>
        <button class="del" data-kind="ai" data-id="${e.id}" aria-label="Delete entry">×</button>
      </li>`;
    }
    const a = NUMBERS.screen[e.activity];
    return `<li>
      <div>
        <span class="tag sc">Screen</span>${esc(a ? a.label : e.activity)} · ${e.hours} hr
        <div class="meta">${fmtEnergy(screenWh(e))}</div>
      </div>
      <button class="del" data-kind="screen" data-id="${e.id}" aria-label="Delete entry">×</button>
    </li>`;
  }).join("");
}

function renderAssumptions() {
  const basisNote = { quick: "", long: "", deep: "", image: "", video: "" };
  const a = Object.values(NUMBERS.aiTasks).map((t) => `
    <tr><td>${esc(t.label)}${t.basis === "quick" && t.label !== "Quick question or chat" ? ' <span class="opt">(same as a quick chat)</span>' : t.basis === "long" && t.label !== "Feedback on a full draft" ? ' <span class="opt">(same as draft feedback)</span>' : ""}</td><td class="num">${t.wh.low}</td><td class="num">${t.wh.typical}</td><td class="num">${t.wh.high}</td></tr>`).join("");
  const s = Object.values(NUMBERS.screen).map((x) => `
    <tr><td>${esc(x.label)}</td><td class="num" colspan="3">${x.whPerHour} Wh per hour</td></tr>`).join("");
  $("#assumptions").innerHTML = `
    <table>
      <thead><tr><th>AI task (Wh per use)</th><th>Low</th><th>Middle</th><th>High</th></tr></thead>
      <tbody>${a}
        <tr><td>Water per Wh (mL)</td><td class="num">${NUMBERS.waterPerWh.low}</td><td class="num">${NUMBERS.waterPerWh.typical}</td><td class="num">${NUMBERS.waterPerWh.high}</td></tr>
        <tr><td>CO₂ per Wh (g)</td><td class="num">${NUMBERS.co2PerWh.low}</td><td class="num">${NUMBERS.co2PerWh.typical}</td><td class="num">${NUMBERS.co2PerWh.high}</td></tr>
      </tbody>
      <thead><tr><th colspan="4">Other screen time</th></tr></thead>
      <tbody>${s}</tbody>
    </table>`;
}

function renderMyth() {
  const m = MYTHS[mythIndex % MYTHS.length];
  $("#mythClaim").textContent = m.claim;
  $("#mythFact").textContent = m.fact;
  $("#mythLinks").innerHTML = (m.links || []).map((l) => `<a href="${esc(l.u)}" target="_blank" rel="noopener">Read it: ${esc(l.t)} ↗</a>`).join("");
}

function render() {
  const t = totals();
  renderVerdict(t);
  renderStats(t);
  renderBars(t);
  renderEquiv(t);
  renderLog();
}

// ----------------------------- events --------------------------------
function addAI({ tool, type, count, note, blame, date }) {
  state.ai.push({
    id: uid(), ts: String(Date.now()), tool, type,
    count: Math.max(1, Math.min(999, parseInt(count, 10) || 1)),
    note: (note || "").trim(), blame: (blame || "").trim(), date: date || todayStr(),
  });
  save(); render();
}

function init() {
  load();

  $("#typeSelect").innerHTML = Object.entries(NUMBERS.aiTasks)
    .map(([k, t]) => `<option value="${k}">${esc(t.label)}</option>`).join("");
  $("#activitySelect").innerHTML = Object.entries(NUMBERS.screen)
    .map(([k, a]) => `<option value="${k}">${esc(a.label)}</option>`).join("");
  $("#scenario").value = scenario;

  $("#aiForm").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    addAI(Object.fromEntries(f));
    ev.target.note.value = "";
    ev.target.count.value = 1;
  });

  document.querySelectorAll("[data-quick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const form = $("#aiForm");
      addAI({
        tool: form.tool.value, type: btn.dataset.quick, count: 1,
        note: form.note.value, blame: form.blame.value,
      });
    });
  });

  $("#screenForm").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const f = Object.fromEntries(new FormData(ev.target));
    const hours = Math.max(0, Math.min(24, parseFloat(f.hours) || 0));
    if (!hours) return;
    state.screen.push({ id: uid(), ts: String(Date.now()), activity: f.activity, hours, date: todayStr() });
    save(); render();
  });

  $("#scenario").addEventListener("change", (ev) => {
    scenario = ev.target.value;
    save(); render();
  });

  $("#log").addEventListener("click", (ev) => {
    const b = ev.target.closest(".del");
    if (!b) return;
    const list = b.dataset.kind === "ai" ? "ai" : "screen";
    state[list] = state[list].filter((e) => e.id !== b.dataset.id);
    save(); render();
  });

  // Two-click confirm (pop-up confirm boxes are blocked in some embeds)
  let armed = 0;
  $("#resetAll").addEventListener("click", (ev) => {
    const b = ev.currentTarget;
    if (!armed) { b.textContent = "Click again to clear everything"; armed = setTimeout(() => { armed = 0; b.textContent = "Start over"; }, 4000); return; }
    clearTimeout(armed); armed = 0; b.textContent = "Start over";
    state = { ai: [], screen: [] };
    save(); render();
  });

  $("#nextMyth").addEventListener("click", () => { mythIndex++; renderMyth(); });


  renderAssumptions();
  renderMyth();
  render();
}

init();