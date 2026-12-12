import type { Ecotype } from '../data/ecotypes';

/** Lowercases, trims and collapses whitespace so matching ignores formatting. */
export function normalize(text: string): string {
  return text.toLowerCase().trim().replace(/\s+/g, ' ');
}

/**
 * Filters ecotypes by a free-text query.
 *
 * Every word in the query must appear somewhere in the ecotype's name, other
 * names, region or diet summary. An empty query returns everything, in the
 * original order.
 */
export function searchEcotypes(all: readonly Ecotype[], query: string): Ecotype[] {
  const words = normalize(query).split(' ').filter(Boolean);
  if (words.length === 0) return [...all];

  return all.filter((ecotype) => {
    const haystack = normalize(
      [ecotype.name, ...ecotype.alsoKnownAs, ecotype.region, ecotype.dietSummary].join(' '),
    );
    return words.every((word) => haystack.includes(word));
  });
}
