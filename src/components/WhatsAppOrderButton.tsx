"use client";

import { CartItem } from "@/types/product";
import { BUSINESS_PHONE_WHATSAPP, BUSINESS_PHONE_TEL, BUSINESS_PHONE_DISPLAY } from "@/lib/contact";
import Button from "@/components/ui/Button";

function buildOrderMessage(items: CartItem[], subtotal: number) {
  const lines = items.map(
    (i) => `• ${i.name} x${i.quantity} — ₹${(i.price * i.quantity).toLocaleString("en-IN")}`
  );
  return [
    "Hi Zuniq, I'd like to place an order:",
    "",
    ...lines,
    "",
    `Subtotal: ₹${subtotal.toLocaleString("en-IN")}`,
    "",
    "Please confirm availability and delivery details.",
  ].join("\n");
}

export default function WhatsAppOrderButton({
  items,
  subtotal,
}: {
  items: CartItem[];
  subtotal: number;
}) {
  function handleClick() {
    const message = encodeURIComponent(buildOrderMessage(items, subtotal));
    window.open(`https://wa.me/${BUSINESS_PHONE_WHATSAPP}?text=${message}`, "_blank");
  }

  return (
    <div className="mt-6 flex flex-col gap-3">
      <Button onClick={handleClick} variant="accent" fullWidth>
        Order via WhatsApp
      </Button>
      <a
        href={`tel:${BUSINESS_PHONE_TEL}`}
        className="text-center text-sm font-medium text-gray-600 hover:text-blue-700"
      >
        or call us at {BUSINESS_PHONE_DISPLAY}
      </a>
    </div>
  );
}
