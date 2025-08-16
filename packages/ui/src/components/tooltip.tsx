'use client';

import * as React from 'react';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import Image from 'next/image';
import { cn } from '@bu/ui/cn';
import { TooltipProvider } from '@radix-ui/react-tooltip';

const Tooltip = TooltipPrimitive.Root;

const TooltipTrigger = TooltipPrimitive.Trigger;

type TooltipVariant = 'yellowCoin' | 'sneeze' | 'purpleCoin' | 'money' | 'happy' | 'curious';

interface TooltipContentProps
  extends React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content> {
  variant?: TooltipVariant;
}

type IconComponent = React.FC<{ className?: string }>;
type ImageIconComponent = () => JSX.Element;
type VariantIcon = IconComponent | ImageIconComponent;

const variantIcons: Record<TooltipVariant, VariantIcon> = {
  yellowCoin: () => (
    <Image src="/assets/info-bu/yellow-coin-bu.png" alt="Yellow coin" width={20} height={20} />
  ),
  sneeze: () => <Image src="/assets/info-bu/sneeze-bu.png" alt="Sneeze" width={20} height={20} />,
  purpleCoin: () => (
    <Image src="/assets/info-bu/purple-coin-bu.svg" alt="Purple coin" width={20} height={20} />
  ),
  money: () => <Image src="/assets/info-bu/money-bu.png" alt="Money" width={20} height={20} />,
  happy: () => <Image src="/assets/info-bu/happy-bu.png" alt="Happy" width={20} height={20} />,
  curious: () => (
    <Image src="/assets/info-bu/curious-bu.png" alt="Curious" width={20} height={20} />
  ),
};

const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  TooltipContentProps
>(({ className, sideOffset = 4, variant = 'happy', children, ...props }, ref) => {
  const IconComponent = variantIcons[variant as keyof typeof variantIcons];

  return (
    <TooltipPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        'z-50 overflow-hidden text-main font-bold bg-white dark:bg-secondaryBlack shadow-sm justify-center mr-2 items-center rounded-xl px-3 py-1.5 text-xs animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-1">
        {IconComponent && <IconComponent className="size-6" />}
        {children}
      </div>
    </TooltipPrimitive.Content>
  );
});
TooltipContent.displayName = 'TooltipContent';

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
