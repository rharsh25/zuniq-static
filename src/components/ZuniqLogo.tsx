export default function ZuniqLogo({
  className = "",
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/zuniq-logo.png"
      alt="Zuniq"
      className={`h-8 w-auto ${variant === "light" ? "invert" : ""} ${className}`}
    />
  );
}
