"use strict";

// DeadlineRadar local parser: extract go/no-go signals from pasted page text.
// Fields the page does not state are reported as missing, never guessed.

function findDeadline(text) {
  const patterns = [
    /(?:deadline|submissions? close|due)[^.\n]{0,80}?((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d{1,2}(?:,? \d{4})?(?:[^.\n]{0,30}?(?:UTC|PST|PDT|EST|EDT|GMT))?)/i,
    /(\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2})?(?:\s*(?:UTC|Z))?)/,
  ];
  for (const p of patterns) {
    const m = text.match(p);
    if (m) return m[1].trim();
  }
  return null;
}

function findPrize(text) {
  const cash = text.match(/\$\s?[\d,]+(?:\.\d+)?\s?(?:USD|dollars)?/i);
  const creditsOnly = /(credits|kudos|swag|points only|no cash)/i.test(text);
  if (cash) return { value: cash[0], cash: true };
  if (creditsOnly) return { value: "credits / non-cash only", cash: false };
  return null;
}

function findEligibility(text) {
  const m = text.match(/(open worldwide|worldwide|eligible countries|residents of|Thailand|United States only|US only|18\+|at least 18)/i);
  return m ? m[1] : null;
}

function findFees(text) {
  if (/(free to enter|no entry fee|free registration)/i.test(text)) return "free";
  const m = text.match(/(entry fee|registration fee|submission fee)[^.\n]{0,40}/i);
  return m ? m[0].trim() : null;
}

function findFormat(text) {
  const bits = [];
  if (/demo video/i.test(text)) bits.push("demo video");
  if (/github/i.test(text)) bits.push("public repo");
  if (/devpost|hackersquad|submission form/i.test(text)) bits.push("submission form");
  return bits.length ? bits.join(", ") : null;
}

function analyze(text) {
  return [
    ["Deadline", findDeadline(text)],
    ["Cash prize", (() => { const p = findPrize(text); return p ? p.value : null; })()],
    ["Eligibility", findEligibility(text)],
    ["Fees", findFees(text)],
    ["Submission format", findFormat(text)],
  ];
}

function render(rows) {
  const items = rows.map(([label, value]) =>
    value
      ? `<li><span class="ok">✓</span> <strong>${label}:</strong> ${value}</li>`
      : `<li><span class="missing">⚠ ${label}: not stated — verify before you build</span></li>`
  ).join("");
  const missing = rows.filter(([, v]) => !v).length;
  const verdict = missing === 0
    ? "All five checks stated. Read the rules once, then build."
    : `${missing} field(s) missing. Do not start until you verify them.`;
  return `<div class="card"><h2>Go / no-go card</h2><ul>${items}</ul><p>${verdict}</p></div>`;
}

const SAMPLE = `Ultra-fast Buildathon, Dec 14-20, 2026. Submissions close Sunday, December 20 at 8:59 PM PST.
Up to $100,000 in prizes. Open worldwide except sanctioned regions. Free to enter.
Submit a working project, a demo video, and a public GitHub repository on HackerSquad.`;

if (typeof document !== "undefined") {
  document.getElementById("check").addEventListener("click", () => {
    const text = document.getElementById("input").value;
    document.getElementById("result").innerHTML = render(analyze(text));
  });
  document.getElementById("sample").addEventListener("click", () => {
    document.getElementById("input").value = SAMPLE;
  });
}

if (typeof module !== "undefined") module.exports = { analyze, SAMPLE };
