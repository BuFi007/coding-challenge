'use client';

import { Drawer as DrawerPrimitive } from 'vaul';

import * as React from 'react';

import { cn } from '../utils';
import { ScrollArea } from './scroll-area';
import { motion } from 'framer-motion';

const Drawer = ({
  shouldScaleBackground = true,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Root>) => (
  <DrawerPrimitive.Root shouldScaleBackground={shouldScaleBackground} {...props} />
);
Drawer.displayName = 'Drawer';

const DrawerTrigger = DrawerPrimitive.Trigger;

const DrawerPortal = DrawerPrimitive.Portal;

const DrawerClose = DrawerPrimitive.Close;

const DrawerOverlay = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DrawerPrimitive.Overlay
    ref={ref}
    className={cn('fixed inset-0 z-50 bg-overlay', className)}
    {...props}
  />
));
DrawerOverlay.displayName = DrawerPrimitive.Overlay.displayName;

const DrawerContent = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DrawerPortal>
    <DrawerOverlay />
    <DrawerPrimitive.Content
      ref={ref}
      className={cn(
        'fixed inset-x-0 bottom-0 z-50',
        'w-[95%] max-w-[1028px] mx-auto bg-white border border-borderFine rounded-t-lg',
        'h-[85vh]',
        className
      )}
      {...props}
    >
      <div className="mx-auto mt-4 h-2 w-[100px] rounded-full bg-main" />
      <div className="h-[calc(85vh-40px)] overflow-hidden">
        <ScrollArea className="h-full px-6">{children}</ScrollArea>
      </div>
    </DrawerPrimitive.Content>
  </DrawerPortal>
));
DrawerContent.displayName = 'DrawerContent';

/**
 * InvoiceDrawerContent - Special drawer content with custom SVG background
 * that has spikes on top and curves on the bottom
 */
const InvoiceDrawerContent = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DrawerPortal>
    <DrawerOverlay />
    <DrawerPrimitive.Content
      ref={ref}
      className={cn(
        'fixed inset-x-0 bottom-0 z-50',
        'w-[95%] max-w-[1028px] mx-auto',
        'h-[85vh]',
        'bg-transparent border-none overflow-visible',
        className
      )}
      {...props}
    >
      {/* Sexy decorative handle on top of drawer */}
      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-10 p-2 rounded-full bg-transparent">
        <motion.div
          className="bg-main h-2 w-24 rounded-full cursor-pointer shadow-lg"
          style={{ boxShadow: '0 0 10px rgba(138, 75, 255, 0.5)' }}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
        ></motion.div>
      </div>

      {/* SVG Background with the irregular shape */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1102 1608"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M318.493 0L330.491 13.4199L342.853 0L354.851 13.4199L367.212 0L379.573 13.4199L391.571 0H391.936L403.934 13.4199L416.295 0L428.293 13.4199L440.654 0L453.017 13.4199L465.015 0H465.378L477.376 13.4199L489.737 0L502.099 13.4199L514.097 0L526.459 13.4199L538.457 0H538.82L550.818 13.4199L563.18 0L575.541 13.4199L587.539 0L599.901 13.4199L612.263 0L624.261 13.4199L636.622 0L648.983 13.4199L650.802 11.2236L660.981 0L673.344 13.4199L685.705 0L697.703 13.4199L710.064 0L722.426 13.4199L734.424 0H734.788L746.786 13.4199L759.147 0L771.146 13.4199L783.507 0L795.868 13.4199L807.866 0L820.229 13.4199L832.59 0L844.588 13.4199L856.949 0L869.312 13.4199L881.31 0L893.671 13.4199L906.032 0L918.03 13.4199L930.392 0L942.754 13.4199L955.115 0L967.113 13.4199L979.475 0L991.836 13.4199L1003.83 0L1016.2 13.4199L1028.56 0L1040.56 13.4199L1052.92 0L1065.28 13.4199L1077.64 0L1089.64 13.4199L1102 0V1531.4C1080.09 1535.26 1056.54 1531.36 1035 1517.55C991.456 1489.55 936.173 1492.35 895.278 1524.75L817.654 1585.94C782.44 1613.94 733.593 1613.54 698.757 1585.14L629.084 1528.35C585.917 1492.75 525.333 1491.55 480.652 1525.15L395.834 1588.74C360.619 1615.14 313.665 1614.34 279.208 1586.74L197.798 1521.55C159.175 1490.75 106.92 1485.95 63.7539 1509.95L58.4531 1512.75C39.3413 1523.37 19.1018 1526.63 0 1523.98V0L12.3613 13.4199L24.3594 0L36.7217 13.4199L49.083 0L61.0811 13.4199L73.4424 0L85.8037 13.4199L97.8018 0L110.164 13.4199L122.525 0L134.523 13.4199L146.885 0L159.246 13.4199L171.244 0L183.606 13.4199L195.968 0L207.966 13.4199L220.327 0L232.688 13.4199L244.687 0L257.049 13.4199L269.41 0L281.408 13.4199L293.77 0L306.131 13.4199L318.129 0H318.493Z"
          fill="url(#paint0_linear)"
        />
        <defs>
          <linearGradient
            id="paint0_linear"
            x1="551"
            y1="0"
            x2="551"
            y2="1608"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#F1E8FF" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
        </defs>
      </svg>

      <div className="h-[calc(85vh-40px)] overflow-hidden">
        <ScrollArea className="h-full px-6">{children}</ScrollArea>
      </div>
    </DrawerPrimitive.Content>
  </DrawerPortal>
));
InvoiceDrawerContent.displayName = 'InvoiceDrawerContent';

const DrawerHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn('grid gap-1.5 p-4 text-center font-bold sm:text-left', className)}
    {...props}
  />
);
DrawerHeader.displayName = 'DrawerHeader';

const DrawerFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('mt-auto flex flex-col gap-2 p-4 font-bold', className)} {...props} />
);
DrawerFooter.displayName = 'DrawerFooter';

const DrawerTitle = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DrawerPrimitive.Title
    ref={ref}
    className={cn('text-lg font-heading leading-none tracking-tight', className)}
    {...props}
  />
));
DrawerTitle.displayName = DrawerPrimitive.Title.displayName;

const DrawerDescription = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DrawerPrimitive.Description
    ref={ref}
    className={cn('text-sm font-base text-text dark:text-darkText', className)}
    {...props}
  />
));
DrawerDescription.displayName = DrawerPrimitive.Description.displayName;

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
  InvoiceDrawerContent,
};
