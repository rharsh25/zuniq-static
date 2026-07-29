export default function QuantityStepper({
  quantity,
  onDecrease,
  onIncrease,
}: {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
}) {
  return (
    <div className="flex items-center rounded-2xl border border-gray-300 bg-white/80 backdrop-blur">
      <button
        onClick={onDecrease}
        className="rounded-l-2xl px-3 py-2 text-lg text-gray-600 transition hover:bg-blue-50"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="w-8 text-center text-sm font-medium text-gray-900">{quantity}</span>
      <button
        onClick={onIncrease}
        className="rounded-r-2xl px-3 py-2 text-lg text-gray-600 transition hover:bg-blue-50"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
