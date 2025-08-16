import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

type TooltipVariant = 
  | "yellowCoin"
  | "sneeze"
  | "purpleCoin"
  | "money"
  | "happy"
  | "curious";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const variantShadows: Record<TooltipVariant, string> = {
  yellowCoin: "shadow-[3px_3px_0px_0px_rgba(202,176,254)] border-[rgb(202,176,254)]",
  sneeze: "shadow-[3px_3px_0px_0px_rgba(226,208,252)] border-[rgb(226,208,252)]",
  purpleCoin: "shadow-[3px_3px_0px_0px_rgba(226,208,252)] border-[rgb(226,208,252)]",
  money: "shadow-[3px_3px_0px_0px_rgba(37,181,60,1)] border-[rgb(37,181,60)]", 
  happy: "shadow-[3px_3px_0px_0px_rgba(255,138,76,1)] border-[rgb(255,138,76)]",
  curious: "shadow-[3px_3px_0px_0px_rgba(226,208,252,1)] border-[rgb(226,208,252)]"
};

export const variantTextColors: Record<TooltipVariant, string> = {
  yellowCoin: "text-[rgb(255, 227, 87)]",
  sneeze: "text-[rgb(182, 130, 255)]",
  purpleCoin: "text-[rgb(136, 52, 255)]",
  money: "text-[rgb(37,181,60)]",
  happy: "text-[rgb(255,138,76)]",
  curious: "text-[rgb(191, 145, 255)]"
};

