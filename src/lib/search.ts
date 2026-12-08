import { ROUTES } from "@/constants/routes";
import { SERVICES } from "@/constants/services";
import { toAnchorId } from "@/lib/format";
import type { IconComponent } from "@/types";

export interface SearchResult {
  title: string;
  href: string;
  icon: IconComponent;
  /** Name of the parent service; absent when the result is a service itself. */
  parent?: string;
}

const normalise = (value: string) =>
  value
    .toLowerCase()
    .replace(/licence/g, "license")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/** The name on its own, then combined with each of its hidden keywords. */
const withKeywords = (name: string, keywords: readonly string[] = []) =>
  [name, ...keywords.map((keyword) => `${name} ${keyword}`)].map(normalise);

const SERVICE_ENTRIES = SERVICES.map((service) => ({
  result: {
    title: service.name,
    href: ROUTES.serviceDetail(service.slug),
    icon: service.icon,
  } as SearchResult,
  keywords: service.keywords ?? [],
  parentNames: [] as string[],
}));

const ITEM_ENTRIES = SERVICES.flatMap((service) =>
  service.items.map((item) => ({
    result: {
      title: item.title,
      href: `${ROUTES.serviceDetail(service.slug)}#${toAnchorId(item.title)}`,
      icon: service.icon,
      parent: service.name,
    } as SearchResult,
    keywords: item.keywords ?? [],
    parentNames: withKeywords(service.name, service.keywords),
  })),
);

const SERVICE_RESULTS = SERVICE_ENTRIES.map(({ result }) => result);

const SEARCH_INDEX = [...SERVICE_ENTRIES, ...ITEM_ENTRIES].map(
  ({ result, keywords, parentNames }) => {
    const title = normalise(result.title);

    return {
      result,
      title,
      ownNames: withKeywords(result.title, keywords),
      parentNames,
      everything: [title, ...parentNames].join(" "),
    };
  },
);

/**
 * True when every word starts some word of the text, so "pan" does not match "company".
 * A plural also matches its singular: "returns" finds "return".
 */
const matches = (text: string, words: readonly string[]) => {
  const padded = ` ${text} `;
  return words.every(
    (word) =>
      padded.includes(` ${word}`) ||
      (word.length > 3 && word.endsWith("s") && padded.includes(` ${word.slice(0, -1)} `)),
  );
};

/**
 * Matches titles and hidden keywords, then parent service names; title matches rank first.
 * Only when that finds nothing, words may be split between a title and its parent service.
 * An empty query lists the main services.
 */
export function searchServices(query: string): readonly SearchResult[] {
  const term = normalise(query);
  if (!term) return query.trim() ? [] : SERVICE_RESULTS;

  // "&" is dropped by normalise, so "and" is ignored to treat both spellings alike.
  const words = term.split(" ").filter((word) => word !== "and");
  if (!words.length) return [];

  const rank = ({ title, ownNames, parentNames }: (typeof SEARCH_INDEX)[number]) => {
    if (matches(title, words)) return title.startsWith(term) ? 0 : 1;
    if (ownNames.some((name) => matches(name, words))) return 2;
    return parentNames.some((name) => matches(name, words)) ? 3 : null;
  };

  const ranked = SEARCH_INDEX.flatMap((entry) => {
    const score = rank(entry);
    return score === null ? [] : [{ result: entry.result, score }];
  }).sort((a, b) => a.score - b.score);

  if (ranked.length) return ranked.map(({ result }) => result);

  return SEARCH_INDEX.filter(({ everything }) => matches(everything, words)).map(
    ({ result }) => result,
  );
}
