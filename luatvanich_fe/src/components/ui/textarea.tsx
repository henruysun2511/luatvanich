import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[80px] w-full rounded-none border border-vanich-line bg-white px-3 py-2 text-xs shadow-2xs placeholder:text-vanich-mute-ice-dim focus-visible:outline-none focus-visible:border-vanich-gold focus-visible:ring-1 focus-visible:ring-vanich-gold/30 disabled:cursor-not-allowed disabled:opacity-50 text-vanich-navy-deep",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Textarea.displayName = "Textarea";

export { Textarea };
