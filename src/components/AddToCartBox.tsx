"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ProductDTO } from "@/types/product";
import { useCart } from "@/context/CartContext";
import Button from "@/components/ui/Button";
import QuantityStepper from "@/components/ui/QuantityStepper";

export default function AddToCartBox({ product }: { product: ProductDTO }) {
  const { addItem } = useCart();
  const router = useRouter();
  const [qty, setQty] = useState(1);

  const outOfStock = product.stock <= 0;

  function handleAdd() {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.image,
      },
      qty
    );
  }

  function handleBuyNow() {
    handleAdd();
    router.push("/cart");
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <QuantityStepper
        quantity={qty}
        onDecrease={() => setQty((q) => Math.max(1, q - 1))}
        onIncrease={() => setQty((q) => q + 1)}
      />
      <Button onClick={handleAdd} disabled={outOfStock} className="min-w-[130px] flex-1">
        {outOfStock ? "Out of Stock" : "Add to Cart"}
      </Button>
      <Button onClick={handleBuyNow} disabled={outOfStock} variant="accent" className="min-w-[130px] flex-1">
        Buy Now
      </Button>
    </div>
  );
}
