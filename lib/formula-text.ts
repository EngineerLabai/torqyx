/**
 * Turns the plain-text formula notation used in our content (`Delta P = f_D * (rho * v^2 / 2)`)
 * into readable parts: Greek letters, `·`, subscripts and superscripts.
 *
 * Used by the MDX pipeline and by `FormulaText`, so a formula looks the same in articles and tools.
 */
export type FormulaPart = string | { tag: "sub" | "sup"; text: string };

/** `psi` is missing on purpose: on this site it is always the unit pound per square inch. */
const GREEK: Record<string, string> = {
  Delta: "Δ",
  Omega: "Ω",
  alpha: "α",
  beta: "β",
  gamma: "γ",
  delta: "δ",
  epsilon: "ε",
  eta: "η",
  theta: "θ",
  kappa: "κ",
  lambda: "λ",
  mu: "μ",
  nu: "ν",
  xi: "ξ",
  pi: "π",
  rho: "ρ",
  sigma: "σ",
  tau: "τ",
  phi: "φ",
  omega: "ω",
};

const LETTER = "A-Za-zÇĞİÖŞÜçğıöşüα-ωΑ-Ω";
const NAMES = Object.keys(GREEK).join("|");
const GREEK_WORD = new RegExp(`(?<![${LETTER}])(${NAMES})(?![${LETTER}])`, "g");
/**
 * In running text a name is a symbol when it touches an operator ("mu = ..." yes, Turkish "olur mu" no),
 * or when it cannot be anything else ("rho").
 */
const GREEK_IN_PROSE = new RegExp(
  `(?<![${LETTER}-])(${NAMES})(?=\\s*[=^_≈·*<>≤≥]|\\s\\/\\s)|(?<=[=·*√]\\s*)(${NAMES})(?![${LETTER}-])|(?<![${LETTER}-])(rho|tau|theta|phi|epsilon|pi)(?![${LETTER}-])`,
  "g",
);
const UNIT = "(?:kN|N|kg|mPa|MPa|Pa|kW|W|kJ|J|rad)";

const normalizeDelta = (text: string) =>
  text
    .replace(/\bpropto\b/g, "∝")
    .replace(/\bd_(theta|phi)\b/g, "d$1")
    .replace(new RegExp(`\\bDelta_([${LETTER}])(?![${LETTER}\\d])`, "g"), "Δ$1")
    .replace(new RegExp(`\\bDelta ?(${NAMES})\\b`, "g"), (_match, name: string) => `Δ${GREEK[name]}`)
    .replace(new RegExp(`\\bDelta ?(?=[A-Za-z](?![${LETTER}]))`, "g"), "Δ")
    .replace(/\bdtheta\b/g, "dθ")
    .replace(/\bdphi\b/g, "dφ");

const normalizeOperators = (text: string) =>
  text
    .replace(/[ \t]*==>[ \t]*/g, " ⇒ ")
    .replace(/<=/g, "≤")
    .replace(/>=/g, "≥")
    .replace(/!=/g, "≠")
    .replace(/\+\/-/g, "±")
    .replace(/\bsqrt\(/g, "√(")
    .replace(new RegExp(`\\b(${UNIT})[ \\t]*[*·][ \\t]*(mm|m|s)\\b`, "g"), "$1·$2")
    .replace(/(\d)[ \t]*\*[ \t]*10(?=\^|⁻|[²³⁴-⁹])/g, "$1 × 10")
    .replace(/[ \t]*\*[ \t]*/g, " · ");

/** Whether a code span or line is a formula rather than, say, a part number. */
export const looksLikeFormula = (text: string) =>
  /[=*^≤≥≈√∝]|<=|>=|\bDelta ?[A-Za-z]/.test(text) ||
  new RegExp(`[${LETTER})\\]]_[{${LETTER}\\d]`).test(text) ||
  new RegExp(`^(?:${NAMES})$`).test(text.trim());

const SCRIPT =
  /\^\{([^}]+)\}|\^\(([^()]+)\)|\^(-?\d+(?:[.,]\d+)?)|\^([A-Za-z])(?![A-Za-z])|(?<=[A-Za-zÇĞİÖŞÜçğıöşüα-ωΑ-Ω0-9)\]])_(?:\{([^}]+)\}|(p0[.,]2(?!\d)|[A-Za-zÇĞİÖŞÜçğıöşüα-ω0-9]+(?:[,_][a-zçğıöşüα-ω0-9]+(?![_\w]))*))/g;

const splitScripts = (text: string): FormulaPart[] => {
  const parts: FormulaPart[] = [];
  let last = 0;
  for (const match of text.matchAll(SCRIPT)) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const sup = match[1] ?? match[2] ?? match[3] ?? match[4];
    parts.push(
      sup !== undefined
        ? { tag: "sup", text: sup.replace(/-/g, "−") }
        : { tag: "sub", text: (match[5] ?? match[6]).replace(/_/g, ",") },
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
};

/** For text that is a formula as a whole: code spans, code blocks, `<Formula>` and tool formula lines. */
export const formatFormula = (text: string): FormulaPart[] =>
  splitScripts(normalizeOperators(normalizeDelta(text).replace(GREEK_WORD, (name) => GREEK[name])));

const PROSE_SUBSCRIPT = new RegExp(
  `(?<![${LETTER}\\d_/.-])([${LETTER}]{1,4}|[ΔΣ][${LETTER}])_(p0[.,]2(?!\\d)|[${LETTER}\\d]+(?:,[a-zçğıöşü\\d]+)*)(?![${LETTER}\\d_/.]*[/_])`,
  "g",
);

/** For running text: only tokens that are unmistakably notation change, the sentence stays as written. */
export const formatProse = (text: string): FormulaPart[] => {
  const symbols = normalizeDelta(text)
    .replace(GREEK_IN_PROSE, (name) => GREEK[name])
    .replace(new RegExp(`\\b(${UNIT})[ \\t]*\\*[ \\t]*(mm|m|s)\\b`, "g"), "$1·$2")
    .replace(/(\d)[ \t]*\*[ \t]*10(?=\^)/g, "$1 × 10")
    .replace(/(?<=\S)[ \t]+\*[ \t]+(?=\S)/g, " · ");
  const parts: FormulaPart[] = [];
  let last = 0;
  const token = new RegExp(`${PROSE_SUBSCRIPT.source}|\\^(-?\\d+)|\\^([a-z])(?![${LETTER}])`, "g");
  for (const match of symbols.matchAll(token)) {
    const [whole, base, sub, supNumber, supLetter] = match;
    if (match.index > last) parts.push(symbols.slice(last, match.index));
    if (sub !== undefined) parts.push(base, { tag: "sub", text: sub });
    else parts.push({ tag: "sup", text: (supNumber ?? supLetter).replace(/-/g, "−") });
    last = match.index + whole.length;
  }
  if (last < symbols.length) parts.push(symbols.slice(last));
  return parts;
};
