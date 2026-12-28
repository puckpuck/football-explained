/** About as much as a search engine shows. */
const ROOM = 160;

/** The first sentences that fit in a search result. The first one always stays whole. */
export function searchSummary(...texts: string[]): string {
  const [first, ...rest] = texts.join(" ").split(/(?<=[.?!]) (?=[A-Z0-9])/);
  let summary = first;
  for (const sentence of rest) {
    if (summary.length + 1 + sentence.length > ROOM) break;
    summary += ` ${sentence}`;
  }
  return summary;
}
