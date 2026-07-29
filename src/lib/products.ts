import { PRODUCTS } from "@/lib/data/products";
import { ProductDTO } from "@/types/product";

export function getAllProducts(): ProductDTO[] {
  return PRODUCTS;
}

export function getFeaturedProducts(limit: number): ProductDTO[] {
  return [...PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, limit);
}

export function getProductsByCategory(category?: string): ProductDTO[] {
  if (!category) return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
}

export function getProductBySlug(slug: string): ProductDTO | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getAllProductSlugs(): string[] {
  return PRODUCTS.map((p) => p.slug);
}
