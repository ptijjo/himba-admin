import type { LucideIcon } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StatAccent = "ember" | "saffron" | "violet" | "teal" | "alert";

const ACCENT: Record<
  StatAccent,
  { bar: string; glow: string; icon: string }
> = {
  ember: {
    bar: "from-ember to-ember-glow",
    glow: "hover:shadow-[0_0_32px_-8px_rgba(255,102,0,0.45)]",
    icon: "bg-ember/15 text-ember",
  },
  saffron: {
    bar: "from-[#F0B429] to-[#C4845A]",
    glow: "hover:shadow-[0_0_32px_-8px_rgba(240,180,41,0.35)]",
    icon: "bg-[#F0B429]/15 text-[#F0B429]",
  },
  violet: {
    bar: "from-[#7C6BFF] to-[#A39BB8]",
    glow: "hover:shadow-[0_0_32px_-8px_rgba(124,107,255,0.4)]",
    icon: "bg-[#7C6BFF]/15 text-[#7C6BFF]",
  },
  teal: {
    bar: "from-[#2A9D8F] to-[#4ECDC4]",
    glow: "hover:shadow-[0_0_32px_-8px_rgba(42,157,143,0.4)]",
    icon: "bg-[#2A9D8F]/15 text-[#2A9D8F]",
  },
  alert: {
    bar: "from-[#E83A4A] to-[#FF7A1A]",
    glow: "hover:shadow-[0_0_32px_-8px_rgba(232,58,74,0.4)]",
    icon: "bg-[#E83A4A]/15 text-[#E83A4A]",
  },
};

type StatCardProps = {
  title: string;
  value: string | number;
  hint?: string;
  className?: string;
  accent?: StatAccent;
  icon?: LucideIcon;
};

export function StatCard({
  title,
  value,
  hint,
  className,
  accent = "ember",
  icon: Icon,
}: StatCardProps) {
  const styles = ACCENT[accent];

  return (
    <Card
      className={cn(
        "himba-glass relative overflow-hidden border-border/80 transition-shadow duration-300",
        styles.glow,
        className,
      )}
    >
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r",
          styles.bar,
        )}
      />
      <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
        <CardTitle className="text-xs font-medium tracking-wide text-mist uppercase sm:text-sm">
          {title}
        </CardTitle>
        {Icon ? (
          <span
            className={cn(
              "flex size-8 items-center justify-center rounded-lg",
              styles.icon,
            )}
          >
            <Icon className="size-4" />
          </span>
        ) : null}
      </CardHeader>
      <CardContent>
        <p className="font-heading text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">
          {value}
        </p>
        {hint ? (
          <p className="mt-1.5 text-xs text-mist sm:text-sm">{hint}</p>
        ) : null}
      </CardContent>
    </Card>
  );
}
