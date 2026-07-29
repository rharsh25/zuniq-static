"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import ZuniqLogo from "@/components/ZuniqLogo";
import Button from "@/components/ui/Button";
import { CategoryDTO } from "@/lib/categories";

export default function Header({ categories }: { categories: CategoryDTO[] }) {
  const { totalCount } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-white/70 backdrop-blur-xl relative">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/">
          <ZuniqLogo />
        </Link>

        <nav className="hidden gap-6 text-sm font-medium text-gray-700 md:flex">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/products?category=${c.slug}`}
              className="group relative py-1 transition hover:text-blue-800"
            >
              {c.name}
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-blue-700 to-amber-500 transition-transform duration-200 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/products"
            className="hidden text-sm font-medium text-gray-700 hover:text-blue-800 sm:block"
          >
            All Products
          </Link>
          <Button href="/cart" size="sm" className="relative">
            Cart
            {totalCount > 0 && (
              <span className="ml-1 rounded-full bg-amber-400 px-2 py-0.5 text-xs font-bold text-blue-950">
                {totalCount}
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
