/**
 * IOO customer-facing text helpers.
 * Strip source-code references and normalize raw column values.
 */

const SAFE_TOKENS = new Set([
  "IOO",
  "RGB",
  "RGBW",
  "RGBA",
  "RGBI",
  "R",
  "G",
  "B",
  "W",
  "IR",
  "UV",
  "LED",
  "SMD",
  "COB",
  "AC",
  "DC",
  "USB",
  "IP",
  "IP65",
  "IP67",
  "IP68",
  "EMC",
  "IEC",
  "CE",
  "FOV",
  "OCR",
  "PCB",
  "ID",
  "OD",
  "MM",
  "CM",
  "NM",
  "V",
  "FPS",
  "TTL",
]);

// Match uppercase code-like tokens (3+ letters, optionally with digits, slashes, hyphens).
// e.g. LBRX, LBQ25, LLA-60, IDS5, R/G/B/W, LBQ25/30/40/45
const CODE_TOKEN_RE = /\b[A-Z][A-Z0-9]{2,}(?:[\/\-][A-Z0-9]+)*\b/g;

export function sanitizeText(input: string | null | undefined): string {
  if (!input) return "";
  let out = String(input);

  // Drop common source-code preface phrases.
  out = out.replace(/\b(Based on|Versions? of|Variants? of)[^.]*?(?=[.!?]|$)/gi, "");

  // Remove parenthetical lists that contain code tokens.
  out = out.replace(/\([^)]*\)/g, (m) =>
    CODE_TOKEN_RE.test(m) ? "" : m,
  );
  CODE_TOKEN_RE.lastIndex = 0;

  // Strip remaining source-code tokens that are not in the safe list.
  out = out.replace(CODE_TOKEN_RE, (tok) => {
    const head = tok.split(/[\/\-]/)[0];
    if (SAFE_TOKENS.has(tok) || SAFE_TOKENS.has(head)) return tok;
    return "";
  });

  // Remove leftover *_series tokens (e.g. "lbrx_series").
  out = out.replace(/\b[a-z0-9]+_series\b/gi, "");

  // Cleanup: collapse spaces/punctuation left behind.
  out = out
    .replace(/\s+([,.;:])/g, "$1")
    .replace(/([,;:])\s*([.,;:])/g, "$2")
    .replace(/\s{2,}/g, " ")
    .replace(/\s+\./g, ".")
    .replace(/\.{2,}/g, ".")
    .replace(/\bmm\.,/gi, "mm,")
    .replace(/\b([a-z]+)\.,/gi, "$1,")
    .replace(/\b(and)\s+\1\b/gi, "$1")
    .replace(/\b(the|of|a|an|to|or|for|in|on|with)\s+\1\b/gi, "$1")
    .replace(/^\s*[,;:.\-]+\s*/, "")
    .trim();

  return out;
}

export function safeDescription(input: string | null | undefined): string {
  const cleaned = sanitizeText(input);
  if (cleaned.length < 12) {
    return "Configurable IOO lighting family for application-specific machine vision setups.";
  }
  return cleaned;
}

export function formatGeometry(input: string | null | undefined): string {
  if (!input) return "—";
  const words = String(input)
    .replace(/_/g, " ")
    .replace(/\bseries\b/gi, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => {
      if (/^\d/.test(w)) return w.toUpperCase(); // 12V, 24V
      return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
    });
  if (words.length === 0) return "—";
  return `${words.join(" ")} Lighting`;
}

export function dash(v: unknown): string {
  if (v === null || v === undefined) return "—";
  const s = String(v).trim();
  return s === "" ? "—" : s;
}

export function fmtNum(v: unknown, unit = ""): string {
  if (v === null || v === undefined || v === "") return "—";
  const n = typeof v === "number" ? v : Number(v);
  if (!Number.isFinite(n)) return "—";
  const txt = Number.isInteger(n) ? String(n) : String(parseFloat(n.toFixed(2)));
  return unit ? `${txt} ${unit}` : txt;
}

export function fmtRange(min: unknown, max: unknown, unit = ""): string {
  const a = fmtNum(min);
  const b = fmtNum(max);
  if (a === "—" && b === "—") return "—";
  if (a === b || b === "—") return unit ? `${a} ${unit}` : a;
  if (a === "—") return unit ? `${b} ${unit}` : b;
  return unit ? `${a}–${b} ${unit}` : `${a}–${b}`;
}

export function fmtArray(v: unknown): string {
  if (!Array.isArray(v) || v.length === 0) return "—";
  return v.map((x) => String(x)).join(", ");
}
