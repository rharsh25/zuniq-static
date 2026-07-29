"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import QuantityStepper from "@/components/ui/QuantityStepper";
import PageHero from "@/components/ui/PageHero";
import WhatsAppOrderButton from "@/components/WhatsAppOrderButton";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div>
        <PageHero eyebrow="Your Order" title="Your Cart" image="/hero/cart.png" />
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
          <p className="text-lg text-gray-600">Your cart is empty.</p>
          <Button href="/products" className="mt-4">
            Browse Products
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHero eyebrow="Your Order" title="Your Cart" image="/hero/cart.png" />

      <div className="mx-auto max-w-4xl px-4 py-12">
        <div className="flex flex-col gap-4">
          {items.map((item) => (
            <Card key={item.productId} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <div className="flex items-center gap-4">
                <Link
                  href={`/products/${item.slug}`}
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-50"
                >
                  {item.image.startsWith("/") ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.image} alt={item.name} className="h-full w-full object-contain p-2" />
                  ) : (
                    <span className="text-2xl">⚡</span>
                  )}
                </Link>
                <div className="flex-1">
                  <Link href={`/products/${item.slug}`} className="font-medium text-gray-900 hover:text-blue-700">
                    {item.name}
                  </Link>
                  <div className="text-sm text-gray-500">
                    ₹{item.price.toLocaleString("en-IN")} each
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.productId)}
                  className="text-sm text-red-600 hover:underline sm:hidden"
                >
                  Remove
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <QuantityStepper
                  quantity={item.quantity}
                  onDecrease={() => updateQuantity(item.productId, item.quantity - 1)}
                  onIncrease={() => updateQuantity(item.productId, item.quantity + 1)}
                />
                <div className="text-right font-semibold text-gray-900 sm:w-24">
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </div>
                <button
                  onClick={() => removeItem(item.productId)}
                  className="hidden text-sm text-red-600 hover:underline sm:inline"
                >
                  Remove
                </button>
              </div>
            </Card>
          ))}
        </div>

        <Card tone="blue" className="mt-8 flex items-center justify-between">
          <span className="text-lg font-semibold text-gray-800">Subtotal</span>
          <span className="text-2xl font-bold text-gray-900">
            ₹{subtotal.toLocaleString("en-IN")}
          </span>
        </Card>

        <WhatsAppOrderButton items={items} subtotal={subtotal} />
      </div>
    </div>
  );
}
