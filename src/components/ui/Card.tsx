import { HTMLAttributes } from "react";

type Tone = "white" | "blue" | "glass";

const TONE_CLASSES: Record<Tone, string> = {
  white: "border-black/10 bg-white shadow-sm hover:shadow-md",
  blue: "border-black/10 bg-blue-50 shadow-sm hover:shadow-md",
  glass:
    "border-white/60 bg-white/70 shadow-xl shadow-blue-950/5 backdrop-blur-xl hover:shadow-2xl hover:shadow-blue-950/10",
};

type CardProps = HTMLAttributes<HTMLDivElement> & { tone?: Tone };

export default function Card({ className = "", tone = "glass", ...rest }: CardProps) {
  return (
    <div
      className={`rounded-3xl border p-6 transition-all duration-300 ${TONE_CLASSES[tone]} ${className}`}
      {...rest}
    />
  );
}
