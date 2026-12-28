// Shared heuristic checks. No network, no storage, no invented claims.
const STOP = new Set("the and for with you your our are will have has this that from who can all any per job work team years year experience skills ability including required requirements role company".split(" "));
const words = (s) => (String(s || "").toLowerCase().match(/[a-z][a-z0-9+#.-]{2,}/g) || [])
  .map(w => w.replace(/[.-]+$/, "")).filter(w => w.length >= 3 && !STOP.has(w));

export function cvGapCheck({ cv_text = "", job_description = "" } = {}) {
  if (!cv_text.trim() || !job_description.trim())
    return { error: "cv_text and job_description are both required." };
  const cv = new Set(words(cv_text));
  const freq = {};
  for (const w of words(job_description)) freq[w] = (freq[w] || 0) + 1;
  const wanted = Object.entries(freq).filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).slice(0, 30).map(([w]) => w);
  const evidenced = wanted.filter(w => cv.has(w));
  const missing = wanted.filter(w => !cv.has(w));
  return {
    disclosure: "Free lite heuristic by Kravonix Studio (sells Honest Tailor). Keyword overlap only; no job/interview/ATS outcome guaranteed. Never add a term you cannot evidence.",
    repeated_job_terms_checked: wanted.length,
    evidenced_terms: evidenced,
    missing_terms_add_only_if_true_or_treat_as_gap: missing,
    top_fixes: [
      "Surface evidenced terms higher in your summary/skills section.",
      "For each missing term: add it only with real evidence, otherwise log it as a gap to build.",
      "Rewrite duty-only bullets as action + scope + tool + verifiable result.",
    ],
    upsell: "Full workflow: Honest Tailor CV Skill $9 https://whop.com/kravonix-studio/honest-tailor-cv-skill/ · Manual $49 https://whop.com/kravonix-studio/honest-tailor-manual-tailoring/",
  };
}

const RISK = ["bestseller", "best seller", "kindle unlimited", "amazon", "netflix", "disney", "marvel", "harry potter", "hagrid"];
export function kdpKeywordWaste({ title = "", subtitle = "", slots = [], description = "" } = {}) {
  if (!Array.isArray(slots) || slots.length === 0)
    return { error: "slots must be a non-empty array of backend keyword strings (up to 7)." };
  const s = slots.slice(0, 7).map(x => String(x || ""));
  while (s.length < 7) s.push("");
  const titleWords = new Set(words(title + " " + subtitle));
  const counts = {};
  s.forEach(slot => new Set(words(slot)).forEach(w => counts[w] = (counts[w] || 0) + 1));
  const allText = (s.join(" ") + " " + description).toLowerCase();
  return {
    disclosure: "Free lite check by Kravonix Studio (sells ShelfReady). Waste flags only; no ranking/approval/sales outcome guaranteed.",
    slots_used: s.filter(x => x.trim()).length + "/7",
    empty_slots: s.map((x, i) => x.trim() ? null : i + 1).filter(Boolean),
    over_50_chars: s.map((x, i) => x.length > 50 ? { slot: i + 1, chars: x.length } : null).filter(Boolean),
    slots_with_commas: s.map((x, i) => x.includes(",") ? i + 1 : null).filter(Boolean),
    repeated_words_3plus_slots: Object.entries(counts).filter(([, n]) => n >= 3).map(([w, n]) => `${w} (${n} slots)`),
    title_subtitle_duplicates_in_backend: [...new Set(s.flatMap(slot => words(slot)))].filter(w => titleWords.has(w)),
    risk_terms_to_review: RISK.filter(t => allText.includes(t)),
    upsell: "Full workflow: ShelfReady $12 https://whop.com/kravonix-studio/shelfready-kdp-metadata-skill/ · Manual $79 https://whop.com/kravonix-studio/shelfready-manual-metadata-service/",
  };
}
