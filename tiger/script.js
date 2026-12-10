// =====================================================================
//  TIGER TALE TRACKER: a reporter-voice checker for student journalists
//  It matches words, so it can't read context. Use it as a second look,
//  not a verdict. Words inside "quotation marks" never count against you.
// =====================================================================
const el = (id) => document.getElementById(id);

const inputText = el("inputText");
const preview = el("preview");
const emoji = el("emoji");
const statusText = el("statusText");
const barKnob = el("barKnob");
const scoreNum = el("scoreNum");
const posHitsEl = el("posHits");
const negHitsEl = el("negHits");
const tipsEl = el("tips");
const clearBtn = el("clearBtn");

// ---------------- WORD LISTS ----------------
// Only truly loaded words. Everyday news words like "issue," "concern,"
// "important" or "serious" are left out on purpose: they're normal reporting.
const POSITIVE = [
  "amazing","awesome","beloved","brilliant","excellent","exciting","fantastic",
  "flawless","heartwarming","impressive","incredible","inspiring","legendary",
  "magnificent","outstanding","perfect","phenomenal","remarkable","spectacular",
  "stunning","superb","terrific","thrilling","triumphant","wonderful","great","best"
];

const NEGATIVE = [
  "absurd","appalling","awful","chaotic","clueless","corrupt","disastrous",
  "disgraceful","disgusting","dumb","embarrassing","horrible","horrific",
  "infuriating","lazy","outrageous","pathetic","ridiculous","shameful",
  "shocking","stupid","terrible","useless","worst","pointless","nightmare"
];

// Attribution verbs that hint at a judgment, with a neutral swap
const LOADED_VERBS = {
  "claimed":"said","claims":"says","claiming":"saying",
  "admitted":"said","admits":"says",
  "insisted":"said","insists":"says",
  "bragged":"said","brags":"says","boasted":"said","boasts":"says",
  "confessed":"said","conceded":"said",
  "whined":"said","complained":"said","ranted":"said","raged":"said",
  "gushed":"said","snapped":"said",
  "slammed":"criticized","blasted":"criticized","lashed out":"criticized",
  "ripped":"criticized","bashed":"criticized"
};

// Words that put the reporter's opinion into the story
const OPINION = [
  "obviously","clearly","unfortunately","fortunately","sadly","luckily",
  "of course","should","must","needs to","need to","i think","i believe",
  "i feel","in my opinion","hopefully"
];
const FIRST_PERSON = ["i","me","my","we","our","us"];

// Words that turn up the volume without adding facts
const INTENSIFIERS = [
  "very","extremely","incredibly","totally","absolutely","really","super",
  "insanely","ridiculously","highly","truly","literally"
];

// Signs of evidence and attribution (these are good)
const OBJECTIVE = [
  "according to","reported","data","evidence","study","research",
  "survey","results","analysis","measured","observed","estimate",
  "percent","percentage"
];
const ATTRIBUTION = ["said","says","according to","told","explained","wrote","stated","added"];

// What a student sees when they tap a highlighted word
const WHY = {
  pos: (w) => `“${w}” praises in your own voice. Let a fact or a quoted source carry the praise.`,
  neg: (w) => `“${w}” judges in your own voice. Describe what happened, or attribute the judgment to a source.`,
  verb: (w) => `“${w}” hints at how you feel about the speaker. Try “${LOADED_VERBS[w.toLowerCase()] || "said"}.”`,
  op: (w) => `“${w}” is an opinion marker. In news, sources make the judgments, not the reporter.`,
  fp: (w) => `“${w}” puts you in the story. Rephrase, or attribute the idea to a source.`,
  int: (w) => `“${w}” turns up the volume without adding facts. Cut it, or swap in a specific detail.`,
  obj: () => `Evidence or attribution. Nice: this is what neutral reporting leans on.`,
};

// ---------------- UTILITIES ----------------
function escapeHTML(str){
  return str.replace(/[&<>"']/g, m => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m]));
}
function reEscape(s){ return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
function phraseRe(p, flags = "gi"){
  return new RegExp(`\\b${reEscape(p.trim()).replace(/\\s+/g, "\\s+")}\\b`, flags);
}
function countPhrase(text, phrase){
  const m = text.match(phraseRe(phrase));
  return m ? m.length : 0;
}

// ---------------- QUOTE HANDLING ----------------
function getQuoteRanges(text){
  const ranges = [];
  for (const re of [/"[^"]*"/g, /“[^”]*”/g]){
    let match;
    while ((match = re.exec(text)) !== null) ranges.push({ start: match.index, end: re.lastIndex });
  }
  return ranges.sort((a, b) => a.start - b.start);
}
function stripQuotedText(text){
  let out = "", cursor = 0;
  for (const r of getQuoteRanges(text)){
    if (r.start < cursor) continue;
    out += text.slice(cursor, r.start) + " ".repeat(r.end - r.start);
    cursor = r.end;
  }
  return out + text.slice(cursor);
}

// ---------------- HIGHLIGHTING ----------------
// Scan plain text once, collect every match with its category, keep the
// longest non-overlapping ones, then build the HTML. (Never re-scan HTML.)
const CATS = [
  ["verb", Object.keys(LOADED_VERBS), "hlVerb"],
  ["op", OPINION, "hlOp"],
  ["pos", POSITIVE, "hlPos"],
  ["neg", NEGATIVE, "hlNeg"],
  ["int", INTENSIFIERS, "hlInt"],
  ["obj", OBJECTIVE, "hlObj"],
  ["fp", FIRST_PERSON, "hlFp"],
];
function markSegment(seg){
  const hits = [];
  CATS.forEach(([cat, list, cls], pri) => {
    for (const p of list){
      const re = phraseRe(p);
      let m;
      while ((m = re.exec(seg)) !== null) hits.push({ s: m.index, e: m.index + m[0].length, cat, cls, pri, w: m[0] });
    }
  });
  hits.sort((a, b) => a.s - b.s || (b.e - b.s) - (a.e - a.s) || a.pri - b.pri);
  let out = "", cursor = 0;
  for (const h of hits){
    if (h.s < cursor) continue;
    out += escapeHTML(seg.slice(cursor, h.s));
    out += `<span class="hl ${h.cls}" tabindex="0" data-why="${escapeHTML(WHY[h.cat](h.w))}">${escapeHTML(h.w)}</span>`;
    cursor = h.e;
  }
  return out + escapeHTML(seg.slice(cursor));
}
function buildHighlights(raw){
  if (!raw.trim()) return "<span style='color:var(--muted)'>Your highlighted draft will appear here. Tap any highlighted word to see why.</span>";
  let output = "", cursor = 0;
  for (const r of getQuoteRanges(raw)){
    if (r.start < cursor) continue;
    output += markSegment(raw.slice(cursor, r.start));
    output += `<span class="quotedText">${escapeHTML(raw.slice(r.start, r.end))}</span>`;
    cursor = r.end;
  }
  return output + markSegment(raw.slice(cursor));
}

// ---------------- SCORING ----------------
function computeScore(text){
  const voice = stripQuotedText(text);
  const lower = voice.toLowerCase();
  const sum = (list) => list.reduce((n, p) => n + countPhrase(lower, p), 0);

  const positiveHits = sum(POSITIVE);
  const negativeHits = sum(NEGATIVE);
  let objectiveHits = sum(OBJECTIVE);
  const numbers = (lower.match(/\b\d{1,3}(?:,\d{3})*(?:\.\d+)?\b/g) || []).length;
  objectiveHits += Math.min(6, numbers) * 0.5;

  let toneScore = (positiveHits - negativeHits) * 8;
  if (objectiveHits > 0) toneScore *= 0.9;
  toneScore = Math.max(-50, Math.min(50, Math.round(toneScore)));

  // Reporter-voice checklist
  const verbsFound = Object.keys(LOADED_VERBS).filter((v) => countPhrase(lower, v));
  const opinionFound = OPINION.filter((p) => countPhrase(lower, p));
  const fpFound = FIRST_PERSON.filter((p) => countPhrase(lower, p));
  const intFound = INTENSIFIERS.filter((p) => countPhrase(lower, p));
  const quotes = getQuoteRanges(text).length;
  const attributions = ATTRIBUTION.reduce((n, p) => n + countPhrase(text.toLowerCase(), p), 0);
  const words = (text.match(/\b[\w’'-]+\b/g) || []).length;

  return {
    toneScore, positiveHits, negativeHits, objectiveHits,
    verbs: verbsFound, verbCount: verbsFound.reduce((n, v) => n + countPhrase(lower, v), 0),
    opinion: opinionFound, opinionCount: opinionFound.reduce((n, p) => n + countPhrase(lower, p), 0) + fpFound.reduce((n, p) => n + countPhrase(lower, p), 0),
    firstPerson: fpFound,
    intens: intFound, intCount: intFound.reduce((n, p) => n + countPhrase(lower, p), 0),
    quotes, attributions, words,
  };
}

// ---------------- UI ----------------
function setCheck(id, n, goodWhenZero = true){
  const node = el(id);
  if (!node) return;
  node.querySelector(".v").textContent = n;
  node.classList.toggle("ok", goodWhenZero ? n === 0 : n > 0);
  node.classList.toggle("warn", goodWhenZero ? n > 0 : n === 0);
}

function updateUI(){
  const text = inputText.value || "";
  const r = computeScore(text);
  const score = r.toneScore;

  scoreNum.textContent = score;
  posHitsEl.textContent = r.positiveHits;
  negHitsEl.textContent = r.negativeHits;
  barKnob.style.top = `${50 - score}%`;
  document.querySelector('[role="meter"]').setAttribute("aria-valuenow", score);

  emoji.classList.remove("pos","neutral","neg");
  const mood = score >= 20 ? "pos" : score <= -20 ? "neg" : "neutral";
  emoji.classList.add(mood);
  statusText.textContent = { pos: "Leans positive", neutral: "Neutral voice", neg: "Leans negative" }[mood];
  const tigerImg = el("tigerImg");
  tigerImg.src = `tiger-${mood}.png`;
  tigerImg.alt = { pos: "Pixel tiger grinning", neutral: "Pixel tiger with a calm face", neg: "Pixel tiger frowning" }[mood];

  setCheck("chkVerbs", r.verbCount);
  setCheck("chkOpinion", r.opinionCount);
  setCheck("chkInt", r.intCount);
  const sources = Math.max(r.quotes, r.attributions);
  setCheck("chkSources", sources, false);
  el("chkSources").classList.toggle("ok", sources >= 2);
  el("chkSources").classList.toggle("warn", text.trim() !== "" && sources < 2);

  preview.innerHTML = buildHighlights(text);

  const tips = [];
  if (!text.trim()){
    tips.push("Type or paste a draft. Words inside quotation marks belong to your sources, so they never count against you.");
    tips.push("Tap any highlighted word in the preview to see why it was flagged.");
  } else {
    if (r.verbs.length){
      const swaps = r.verbs.slice(0, 4).map((v) => `“${v}” → “${LOADED_VERBS[v]}”`).join(", ");
      tips.push(`Loaded attribution: ${swaps}. Neutral verbs keep you out of the story.`);
    }
    if (r.opinion.length || r.firstPerson.length){
      tips.push(`Opinion in your voice: ${[...r.opinion, ...r.firstPerson].slice(0, 5).map((w) => `“${w}”`).join(", ")}. Let sources make the judgments.`);
    }
    if (r.positiveHits || r.negativeHits){
      tips.push(`Charged words in your voice: ${r.positiveHits} positive, ${r.negativeHits} negative. Swap them for specific facts.`);
    }
    if (r.intens.length){
      tips.push(`Intensifiers: ${r.intens.slice(0, 5).map((w) => `“${w}”`).join(", ")}. Try cutting them and reading it again.`);
    }
    if (r.words > 60 && sources < 2){
      tips.push(sources === 0
        ? "No sources yet. Who can you quote or attribute this to?"
        : "Only one source so far. Whose perspective is missing? Try The Three-Sixty Gem for other angles.");
    }
    if (r.objectiveHits === 0 && r.words > 50){
      tips.push("No evidence words or numbers yet. Add data, a study, or a specific detail.");
    }
    if (!tips.length) tips.push("Nice. Your reporter voice is staying neutral. Do one last read for fairness: who else should be in this story?");
  }
  tipsEl.innerHTML = tips.map((t) => `<li>${escapeHTML(t)}</li>`).join("");
}

// Tap a highlight to show its explanation (works on phones too)
preview.addEventListener("click", (ev) => {
  const h = ev.target.closest(".hl");
  document.querySelectorAll(".hl.show").forEach((x) => { if (x !== h) x.classList.remove("show"); });
  if (h) h.classList.toggle("show");
});

inputText.addEventListener("input", updateUI);
clearBtn.addEventListener("click", () => { inputText.value = ""; updateUI(); inputText.focus(); });
updateUI();
