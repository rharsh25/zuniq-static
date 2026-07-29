"use client";

import Link from "next/link";
import { ProductDTO } from "@/types/product";
import { useCart } from "@/context/CartContext";
import Button from "@/components/ui/Button";
import QuantityStepper from "@/components/ui/QuantityStepper";

export default function ProductCard({ product }: { product: ProductDTO }) {
  const { items, addItem, updateQuantity } = useCart();
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const cartItem = items.find((i) => i.productId === product.id);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/products/${product.slug}`} className="relative">
        {discount > 0 && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-amber-500 px-2.5 py-1 text-xs font-bold text-blue-950">
            {discount}% OFF
          </span>
        )}
        <div className="flex aspect-square items-center justify-center bg-blue-50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain p-4 transition-transform duration-200 group-hover:scale-105"
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <Link href={`/products/${product.slug}`} className="font-medium text-gray-900 hover:text-blue-700">
          {product.name}
        </Link>
        <div className="flex items-center gap-1 text-xs text-amber-600">
          ★ {product.rating.toFixed(1)}
        </div>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-lg font-bold text-gray-900">₹{product.price.toLocaleString("en-IN")}</span>
          {discount > 0 && (
            <span className="text-sm text-gray-400 line-through">
              ₹{product.mrp.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        {cartItem ? (
          <div className="mt-3 flex justify-center">
            <QuantityStepper
              quantity={cartItem.quantity}
              onDecrease={() => updateQuantity(product.id, cartItem.quantity - 1)}
              onIncrease={() => updateQuantity(product.id, cartItem.quantity + 1)}
            />
          </div>
        ) : (
          <Button
            onClick={() =>
              addItem({
                productId: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                image: product.image,
              })
            }
            disabled={product.stock <= 0}
            size="sm"
            className="mt-3"
          >
            {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
          </Button>
        )}
      </div>
    </div>
  );
}
