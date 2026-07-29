import { CATEGORIES, CategoryDTO } from "@/lib/data/categories";

export type { CategoryDTO };

export async function getCategories(): Promise<CategoryDTO[]> {
  return [...CATEGORIES].sort((a, b) => a.name.localeCompare(b.name));
}

export async function getCategoryMap(): Promise<Record<string, CategoryDTO>> {
  const categories = await getCategories();
  return Object.fromEntries(categories.map((c) => [c.slug, c]));
}

const DEFAULT_ICON = "⚡";

export function categoryLabelFromMap(
  slug: string,
  map: Record<string, CategoryDTO>
): string {
  return map[slug]?.name ?? slug;
}

export function categoryIconFromMap(
  slug: string,
  map: Record<string, CategoryDTO>
): string {
  return map[slug]?.icon ?? DEFAULT_ICON;
}
