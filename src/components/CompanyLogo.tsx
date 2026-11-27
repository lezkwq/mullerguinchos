import { Truck } from "lucide-react";
import { cn } from "@/lib/utils";

interface CompanyLogoProps {
  size?: "sm" | "lg";
  className?: string;
}

export function CompanyLogo({ size = "sm", className }: CompanyLogoProps) {
  const isLarge = size === "lg";

  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        className={cn(
          "flex shrink-0 items-center justify-center rounded-sm bg-primary text-primary-foreground",
          isLarge ? "h-12 w-12" : "h-9 w-9",
        )}
      >
        <Truck className={isLarge ? "h-6 w-6" : "h-5 w-5"} aria-hidden="true" />
      </span>

      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-extrabold tracking-tight text-secondary-foreground",
            isLarge ? "text-xl" : "text-base",
          )}
        >
          GUINCHOS
        </span>
        <span
          className={cn(
            "font-bold tracking-[0.22em] text-primary",
            isLarge ? "mt-0.5 text-xs" : "mt-0.5 text-[10px]",
          )}
        >
          MÜLLER
        </span>
      </div>
    </div>
  );
}
