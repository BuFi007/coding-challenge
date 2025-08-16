'use client';

import * as React from 'react';
import { useRef, useState } from 'react';
import * as AvatarPrimitive from '@radix-ui/react-avatar';
import Image from 'next/image';
import { cn } from '../utils';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
  MotionValue,
} from 'framer-motion';
import { Dialog, DialogTrigger } from './dialog';
import { UserDialog } from './user-dialog';
import { Minus } from 'lucide-react';

const Avatar = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Root
    ref={ref}
    className={cn(
      'relative flex bg-violetDanis h-10 w-10 shrink-0 overflow-hidden rounded-xl outline outline-borderFine dark:outline-borderFine',
      className
    )}
    {...props}
  />
));
Avatar.displayName = AvatarPrimitive.Root.displayName;

const AvatarImage = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Image>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Image>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Image
    ref={ref}
    className={cn('aspect-square h-full w-full bg-violetDanis', className)}
    {...props}
  />
));
AvatarImage.displayName = AvatarPrimitive.Image.displayName;

const AvatarFallback = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Fallback>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Fallback
    ref={ref}
    className={cn(
      'flex h-full w-full items-center justify-center rounded-xl bg-violetDanis text-purpleDanis font-base',
      className
    )}
    {...props}
  />
));
AvatarFallback.displayName = AvatarPrimitive.Fallback.displayName;

const AvatarFallbackSquare = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Fallback>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Fallback
    ref={ref}
    className={cn(
      'flex h-full w-full items-center justify-center rounded-xl bg-violetDanis text-text font-base',
      className
    )}
    {...props}
  />
));
AvatarFallbackSquare.displayName = AvatarPrimitive.Fallback.displayName;

const AvatarImageNext = React.forwardRef<
  React.ElementRef<typeof Image>,
  React.ComponentPropsWithoutRef<typeof Image>
>(({ className, onError, ...props }, ref) => {
  const [hasError, setHasError] = React.useState(false);

  if (hasError || !props.src) {
    return null;
  }

  return (
    <Image
      ref={ref}
      className={cn('aspect-square bg-violetDanis h-full w-full absolute rounded-lg', className)}
      width={40}
      height={40}
      onError={e => {
        setHasError(true);
        onError?.(e);
      }}
      {...props}
    />
  );
});

/**
 * This component composes Avatar + an optional
 * status indicator in the bottom-right corner.
 */
interface AvatarStatusProps extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root> {
  src?: string;
  alt?: string;
  online?: boolean;
}

const AvatarStatus = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Root>,
  AvatarStatusProps
>(({ src, alt, online, className, ...props }, ref) => {
  return (
    <AvatarPrimitive.Root
      ref={ref}
      className={cn('relative inline-flex h-10 w-10 rounded-lg bg-violetDanis', className)}
      {...props}
    >
      {/* Use either `AvatarImage` or `AvatarImageNext` here */}
      <AvatarImageNext src={src as string} alt={alt as string} />

      {/* Fallback if no image or on error */}
      <AvatarFallback>
        {alt
          ? alt
              .split(' ')
              .map(word => word[0]?.toUpperCase())
              .join('')
          : '??'}
      </AvatarFallback>

      {/* Online/Offline status dot */}
      <span
        className={cn(
          'absolute bottom-0 right-0 block h-3 w-3 rounded-xl border-2 border-borderFine dark:border-borderFine',
          online ? 'bg-green-1000' : 'bg-gray-300'
        )}
      />
    </AvatarPrimitive.Root>
  );
});
AvatarStatus.displayName = 'AvatarStatus';

function CounterButton({
  isExpanded,
  onClick,
  count,
}: {
  isExpanded: boolean;
  onClick: () => void;
  count: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        'flex items-center justify-center rounded-xl border-2 border-white',
        'bg-black text-center text-xs font-maedium text-white hover:bg-gray-600',
        'dark:border-gray-800 dark:bg-white dark:text-black h-6 w-6',
        'relative ml-2'
      )}
      style={{
        zIndex: 40,
      }}
    >
      {isExpanded ? <Minus className="h-4 w-4" /> : <>+{count}</>}

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 2, x: '-50%' }}
            className="px-2 py-0.5 whitespace-pre rounded-md bg-gray-100 border 
                     dark:bg-neutral-800 dark:border-neutral-900 dark:text-white 
                     border-borderFine text-neutral-700 absolute left-1/2 
                     -translate-x-1/2 -top-8 w-max text-xs z-50"
          >
            {isExpanded ? 'Collapse team list' : `Show ${count} more team members`}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

/* eslint-disable @next/next/no-img-element */

interface Avatar {
  imageUrl: string;
  full_name?: string;
  /**
   * Whether this user is currently online.
   * If omitted, it defaults to false
   */
  online?: boolean;
  email?: string;
}

interface AvatarCirclesProps {
  className?: string;
  numPeople?: number;
  avatarUrls: Avatar[];
  walletAddress?: string;
}

function AnimatedAvatarStatus({
  mouseX,
  user,
  index,
  totalAvatars,
  walletAddress,
}: {
  mouseX: MotionValue;
  user: Avatar;
  index: number;
  totalAvatars: number;
  walletAddress?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, val => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  // Slightly larger size than before, but still smaller than original
  const widthTransform = useTransform(distance, [-150, 0, 150], [32, 40, 32]);
  const heightTransform = useTransform(distance, [-150, 0, 150], [32, 40, 32]);
  const marginRightTransform = useTransform(distance, [-150, 0, 150], [-12, 6, -12]);

  const width = useSpring(widthTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  const height = useSpring(heightTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  const marginRight = useSpring(marginRightTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  return (
    <Dialog>
      <DialogTrigger asChild>
        <motion.div
          ref={ref}
          style={{
            width,
            height,
            marginRight,
            zIndex: hovered ? 50 : totalAvatars - index,
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="relative cursor-pointer"
        >
          <AvatarPrimitive.Root
            className={cn(
              'relative inline-flex rounded-xl bg-violetDanis overflow-hidden',
              'h-full w-full'
            )}
          >
            <motion.img
              src={user.imageUrl}
              alt={user.full_name || `Avatar ${index + 1}`}
              className="h-full w-full object-cover rounded-lg"
            />
            <span
              className={cn(
                'absolute bottom-0 right-0 block h-2 w-2 rounded-xl border-2 border-white',
                user.online ? 'bg-green-1000' : 'bg-gray-300'
              )}
            />
          </AvatarPrimitive.Root>

          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0, y: 10, x: '-50%' }}
                animate={{ opacity: 1, y: 0, x: '-50%' }}
                exit={{ opacity: 0, y: 2, x: '-50%' }}
                className="px-2 py-0.5 whitespace-pre rounded-md bg-gray-100 border dark:bg-neutral-800 dark:border-neutral-900 dark:text-white border-borderFine text-neutral-700 absolute left-1/2 -translate-x-1/2 -top-8 w-fit text-xs z-50"
              >
                {user.full_name || `User ${index + 1}`}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </DialogTrigger>

      <UserDialog
        imageUrl={user.imageUrl}
        full_name={user.full_name!}
        online={user.online!}
        email={user.email!}
        walletAddress={walletAddress}
      />
    </Dialog>
  );
}

function AvatarCircles({ className, avatarUrls, walletAddress }: AvatarCirclesProps) {
  const mouseX = useMotionValue(Infinity);
  const [isExpanded, setIsExpanded] = useState(false);

  // Sort avatars - online users first
  const sortedAvatars = [...avatarUrls].sort((a, b) => {
    if (a.online === b.online) return 0;
    return a.online ? -1 : 1;
  });

  const initialUsers = sortedAvatars.slice(0, 4); // Show up to 4 users initially
  const remainingUsers = sortedAvatars.slice(4);
  const shouldShowCounter = sortedAvatars.length > 4;
  const maxDisplayUsers = 20;

  // Create rows of 10 users for expanded view, using sorted avatars
  const rows = isExpanded
    ? Array.from(
        {
          length: Math.ceil(Math.min(sortedAvatars.length, maxDisplayUsers) / 10),
        },
        (_, i) => sortedAvatars.slice(i * 10, Math.min((i + 1) * 10, maxDisplayUsers))
      )
    : [];

  if (!isExpanded) {
    return (
      <motion.div
        onMouseMove={e => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className={cn('flex items-center', className)}
      >
        {initialUsers.map((user, index) => (
          <a
            key={index}
            className="relative"
            style={{
              zIndex: initialUsers.length - index,
            }}
          >
            <AnimatedAvatarStatus
              mouseX={mouseX}
              user={user}
              index={index}
              totalAvatars={initialUsers.length}
              walletAddress={walletAddress}
            />
          </a>
        ))}

        {shouldShowCounter && (
          <CounterButton
            isExpanded={false}
            onClick={() => setIsExpanded(true)}
            count={Math.min(remainingUsers.length, maxDisplayUsers - 6)}
          />
        )}
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="relative">
          <motion.div
            onMouseMove={e => mouseX.set(e.pageX)}
            onMouseLeave={() => mouseX.set(Infinity)}
            className={cn('flex items-center', className)}
          >
            {row.map((user, index) => (
              <a
                key={index}
                className="relative"
                style={{
                  zIndex: row.length - index,
                }}
              >
                <AnimatedAvatarStatus
                  mouseX={mouseX}
                  user={user}
                  index={index}
                  totalAvatars={row.length}
                  walletAddress={walletAddress}
                />
              </a>
            ))}

            {rowIndex === rows.length - 1 && (
              <CounterButton isExpanded={true} onClick={() => setIsExpanded(false)} count={0} />
            )}
          </motion.div>
        </div>
      ))}
    </div>
  );
}
export {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarImageNext,
  AvatarStatus,
  AvatarCircles,
  AvatarFallbackSquare,
};
