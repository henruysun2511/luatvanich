import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 rounded-none",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        accent:
          "bg-accent text-accent-foreground font-semibold shadow hover:bg-accent/90",
        // BIẾN THỂ HOÀNG GIA VẠN ÍCH (ĐỎ CHU SA CHUẨN TRANG CHỦ & ĐỐI TÁC)
        royal:
          "bg-gradient-to-b from-vanich-red-bright to-vanich-red-crimson hover:from-vanich-red-hover hover:to-vanich-red text-white font-sans font-semibold uppercase tracking-[1.2px] border-0 transition-all cursor-pointer shadow-[0_6px_16px_rgba(163,23,30,0.35),inset_0_1px_0_rgba(255,255,255,0.25)] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none",
        gold:
          "bg-gradient-to-b from-vanich-gold-light via-vanich-gold to-vanich-gold-hover text-vanich-navy-deep font-sans font-semibold shadow-xs hover:opacity-95 transition-all",
        "royal-outline":
          "border border-vanich-red-outline text-vanich-red-outline font-sans font-semibold hover:bg-vanich-red-outline hover:text-white transition-all shadow-xs",
        "gold-outline":
          "border border-vanich-gold text-vanich-gold font-sans font-semibold hover:bg-vanich-gold/10 transition-all shadow-xs",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-11 px-8 text-sm",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
