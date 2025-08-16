"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center cursor-pointer whitespace-nowrap rounded-md text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border border-none rounded-xl px-4 py-1 text-purpleDanis hover:bg-purpleDanis hover:text-white shadow-sm ",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-borderFine border-dotted text-blue-700 bg-background shadow-sm hover:bg-blue-50 hover:text-indigo-500",
        secondary:
          "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-secondary-foreground hover:text-primary underline-offset-4 hover:underline transition-color",
        danissNew:
          "border border-none rounded-xl px-4 py-1 text-purpleDanis hover:bg-purpleDanis hover:text-white shadow-sm ",
        violetDanis:
          "border border-none rounded-xl px-4 py-1 text-purpleDaniss hover:bg-purpleDaniss hover:text-white shadow-sm ",
      },
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  tabValue?: string;
  storeType?: "market" | "payment" | "tab" | "earn" | "checking";
  recordingState?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      asChild = false,
      tabValue,
      storeType,
      recordingState,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        className={cn(buttonVariants({ className }))}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
