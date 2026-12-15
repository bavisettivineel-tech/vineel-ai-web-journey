import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium ring-offset-background transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-[#171412] text-[#FBF9F5] hover:bg-[#FF4829] shadow-[0_8px_20px_-8px_rgba(23,20,18,0.3)] hover:-translate-y-0.5",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-[#171412]/20 bg-[#FBF9F5] text-[#171412] hover:border-[#FF4829] hover:text-[#FF4829]",
        secondary:
          "bg-[#EFE9DF] text-[#171412] hover:bg-[#E7DFD2]",
        ghost: "hover:bg-[#EFE9DF] text-[#171412]",
        link: "text-[#FF4829] underline-offset-4 hover:underline",
        hero: "bg-[#FF4829] text-[#FBF9F5] font-semibold hover:bg-[#E03A1E] shadow-[0_12px_28px_-10px_rgba(255,72,41,0.45)] hover:-translate-y-0.5",
        accent:
          "bg-[#171412] text-[#FBF9F5] font-semibold hover:bg-[#FF4829] hover:-translate-y-0.5",
        "outline-primary":
          "border border-[#171412]/25 text-[#171412] bg-[#FBF9F5] hover:bg-[#171412] hover:text-[#FBF9F5] hover:border-[#171412]",
      },
      size: {
        default: "h-11 px-5 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-7 text-sm sm:text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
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
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
