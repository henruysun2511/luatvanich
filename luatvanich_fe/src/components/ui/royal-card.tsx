import React from "react";
import { cn } from "@/lib/utils";

interface RoyalCardProps extends React.HTMLAttributes<HTMLDivElement> {
  withCorners?: boolean;
  withTopBorder?: boolean;
}

export function RoyalCard({
  children,
  className,
  withCorners = false,
  withTopBorder = true,
  ...props
}: RoyalCardProps) {
  return (
    <div
      className={cn(
        "relative bg-gradient-to-b from-white to-vanich-paper-alt border border-vanich-line p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-1 hover:border-vanich-gold",
        withCorners && "corner-accents",
        withTopBorder &&
          "before:content-[''] before:absolute before:-top-px before:left-0 before:right-0 before:h-[3px] before:bg-gradient-to-r before:from-vanich-gold before:to-vanich-red",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
