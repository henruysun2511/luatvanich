import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center border px-2.5 py-0.5 text-[11px] font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-none",
  {
    variants: {
      variant: {
        default:
          "border-vanich-navy-deep bg-vanich-navy-deep text-white shadow-xs",
        secondary:
          "border-vanich-line bg-vanich-paper text-vanich-navy-deep",
        destructive:
          "border-vanich-red-outline/40 bg-vanich-red-outline/10 text-vanich-red-outline shadow-xs",
        outline:
          "border-vanich-line bg-white text-vanich-navy-deep",
        accent:
          "border-transparent bg-accent text-accent-foreground font-bold",
        royal:
          "border-vanich-gold/40 bg-vanich-navy-deep text-vanich-gold-light shadow-xs",
        gold:
          "border-vanich-gold/50 bg-vanich-paper text-vanich-gold-dark",
        emerald:
          "border-emerald-600/30 bg-emerald-50 text-emerald-800",
        amber:
          "border-amber-600/30 bg-amber-50 text-amber-800",
        vermilion:
          "border-vanich-red-outline/40 bg-vanich-red-outline/10 text-vanich-red-outline font-semibold",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
