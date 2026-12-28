import { TERMS, type Term } from "./terms";

/** Plain text, or a word that has a definition. */
export type TextPart = string | { text: string; term: Term };

/** How a term appears in a sentence, when it is not only its name. Each value is part of a pattern. */
interface Spelling {
  /** The words to mark. */
  words: string;
  /** What must come before or after them. It is not marked. Common words need this to avoid other meanings. */
  before?: string;
  after?: string;
}
const SPELLINGS: Record<string, Spelling> = {
  "safety-score": { words: "safety", before: "(?:it is|scores|scored|gives up) a " },
  "safety-position": { words: "(?:free|strong) safet(?:y|ies)" },
  screen: { words: "screen pass(?:es)?|(?:short|back|bubble|tunnel) screens?" },
  penalty: { words: "penalt(?:y|ies)" },
  "loss-of-down": { words: "loss of down|lost down" },
  down: { words: "(?:first|second|third|fourth|early) downs?" },
  drive: { words: "drives?", before: "(?:a|the|this|that|each|its|last|long|one|next|whole) " },
  read: { words: "reads?", after: " (?:him|one)\\b" },
  flat: { words: "flats?", before: "(?:the|each|right|left|short|both) " },
  pull: { words: "pulls?", after: "(?! (?:the|him|a|them|it|defenders)\\b)" },
  blitz: { words: "blitz(?:es)?" },
  spike: { words: "spikes?", before: "(?:a|the|to|can|must|and) " },
  challenge: { words: "challenges?", before: "(?:a|the|each|can|must|coach|its|one) " },
  "kneel-down": { words: "kneel(?:-downs?|ing)?" },
  "man-and-zone": { words: "man coverage|zone coverage" },
  "base-nickel-dime": { words: "nickel|dime", after: "(?! back)" },
  "strong-side": { words: "strong side|weak side" },
  "under-center": { words: "under center|shotgun" },
  "set-the-edge": { words: "sets? the edge" },
  "on-and-off-the-line": { words: "off the line" },
  "eligible-receiver": { words: "eligible(?: receivers?)?" },
  "play-action": { words: "play[- ]action" },
  secondary: { words: "secondary" },
  personnel: { words: "personnel", before: "(?:the|a|same|one|its|big|heavy|base) " },
  motion: { words: "motion", before: "(?:in|of|use|uses|with|before|a|the) " },
};

// Built without lookbehind, which older phones do not support.
const PATTERNS = TERMS.map((term) => {
  const { words, before = "", after = "" } = SPELLINGS[term.id] ?? { words: `${term.term}s?` };
  return { term, pattern: new RegExp(`(?:^|[^\\w-])${before}(${words})(?![\\w-])${after}`, "i") };
});

/**
 * Finds defined words in the text of one page. Call the result once for each text, in reading order: it marks
 * only the first use of each term. Make a new one each time the page renders.
 */
export function termMarker(): (text: string) => TextPart[] {
  const used = new Set<string>();
  return (text) => {
    const parts: TextPart[] = [];
    let rest = text;
    while (rest) {
      let best: { at: number; words: string; term: Term } | undefined;
      for (const { term, pattern } of PATTERNS) {
        if (used.has(term.id)) continue;
        const found = pattern.exec(rest);
        if (!found) continue;
        const words = found[1];
        const at = found.index + found[0].lastIndexOf(words);
        // The longer name wins, so "turnover on downs" is not marked as "turnover".
        if (!best || at < best.at || (at === best.at && words.length > best.words.length))
          best = { at, words, term };
      }
      if (!best) break;
      if (best.at) parts.push(rest.slice(0, best.at));
      parts.push({ text: best.words, term: best.term });
      used.add(best.term.id);
      rest = rest.slice(best.at + best.words.length);
    }
    if (rest) parts.push(rest);
    return parts;
  };
}
