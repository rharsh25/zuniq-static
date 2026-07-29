import { ComponentType } from "react";
import BellsAlarmsIcon from "./BellsAlarmsIcon";

const CUSTOM_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  "bells-alarms": BellsAlarmsIcon,
};

export default function CategoryIcon({
  slug,
  icon,
  className = "text-3xl",
}: {
  slug: string;
  icon: string;
  className?: string;
}) {
  const Custom = CUSTOM_ICONS[slug];
  if (Custom) return <Custom className={className} />;
  return <span className={className}>{icon}</span>;
}
