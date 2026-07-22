import categoriesConfig from "../../config/categories.json";

export const KNOWN_CATEGORIES: ReadonlySet<string> = new Set(categoriesConfig.categories);

export function isKnownCategory(category: string): boolean {
  return KNOWN_CATEGORIES.has(category);
}
