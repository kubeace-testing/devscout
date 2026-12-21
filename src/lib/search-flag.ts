// Behind the LaunchDarkly flag "new-search": new search ranking is dark until the flag is turned on.
export const NEW_SEARCH_FLAG = "new-search";

export function rankResults(items: string[], query: string, newSearch: boolean): string[] {
  const q = query.toLowerCase();
  const hits = items.filter((i) => i.toLowerCase().includes(q));
  return newSearch ? hits.sort((a, b) => a.length - b.length) : hits;
}

// DEMO-20: exact matches rank first.
export function exactFirst(items: string[], query: string): string[] {
  const q = query.toLowerCase();
  return [...items].sort((a, b) => Number(b.toLowerCase() === q) - Number(a.toLowerCase() === q));
}
