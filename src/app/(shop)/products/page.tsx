"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getProductsByCategory } from "@/lib/products";
import { CATEGORIES } from "@/lib/data/categories";
import ProductCard from "@/components/ProductCard";
import PageHero from "@/components/ui/PageHero";

const HERO_IMAGES: Record<string, string> = {
  all: "/hero/all-products.png",
  "switches-sockets": "/hero/switches-sockets.png",
  "wiring-accessories": "/hero/wiring-accessories.png",
  "mcb-distribution": "/hero/mcb-distribution.png",
  "bells-alarms": "/hero/bells-alarms.png",
};

const HERO_DESCRIPTIONS: Record<string, string> = {
  all: "Everything you need for switches, wiring, circuit protection, and safety — in one place.",
  "switches-sockets": "Modular switches, sockets, and plug tops built for everyday reliability.",
  "wiring-accessories": "Wires, conduits, ties, and tapes for clean, safe installations.",
  "mcb-distribution": "Circuit breakers and distribution boards that protect what matters.",
  "bells-alarms": "Door bells and water alarms that keep your home informed.",
};

function ProductsPageContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") ?? undefined;
  const key = category ?? "all";

  const products = getProductsByCategory(category);
  const activeCategory = CATEGORIES.find((c) => c.slug === category);
  const sortedCategories = [...CATEGORIES].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div>
      <PageHero
        eyebrow="Full Catalog"
        title={activeCategory ? activeCategory.name : "All Products"}
        description={
          HERO_DESCRIPTIONS[key] ??
          `Browse our range of ${activeCategory?.name ?? "products"}.`
        }
        image={HERO_IMAGES[key] ?? "/hero/all-products.png"}
      >
        <div className="flex flex-wrap gap-2">
          <Link
            href="/products"
            className={`rounded-full px-4 py-1.5 text-sm font-medium backdrop-blur transition ${
              !category
                ? "bg-amber-400 text-blue-950"
                : "border border-white/20 bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            All
          </Link>
          {sortedCategories.map((c) => (
            <Link
              key={c.slug}
              href={`/products?category=${c.slug}`}
              className={`rounded-full px-4 py-1.5 text-sm font-medium backdrop-blur transition ${
                category === c.slug
                  ? "bg-amber-400 text-blue-950"
                  : "border border-white/20 bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {c.name}
            </Link>
          ))}
        </div>
      </PageHero>

      <div className="mx-auto max-w-6xl py-12 pl-4 pr-20 lg:px-4">
        {products.length === 0 ? (
          <p className="text-gray-500">No products found in this category.</p>
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={null}>
      <ProductsPageContent />
    </Suspense>
  );
}
