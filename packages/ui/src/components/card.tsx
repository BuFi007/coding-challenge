import * as React from 'react';

import { cn } from '../utils';
import Link from 'next/link';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@bu/ui/tooltip';

// Define a simple IconCardSimple component directly in this file
const IconCardSimple = ({
  iconSrc,
  iconAlt,
  bg = 'purple',
}: {
  iconSrc: string;
  iconAlt: string;
  bg: 'yellow' | 'purple' | 'main' | 'white' | 'borderFine';
}) => {
  return (
    <div
      className={cn(
        'h-10 w-10 aspect-square flex-shrink-0 rounded-xl flex items-center justify-center',
        bg === 'yellow'
          ? 'bg-agnusDei'
          : bg === 'main'
            ? 'bg-main'
            : bg === 'white'
              ? 'bg-white'
              : 'bg-borderFine'
      )}
    >
      <img src={iconSrc} alt={iconAlt} className="w-6 h-6 lg:w-7 object-contain" />
    </div>
  );
};

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('rounded-xl bg-transparent max-w-2xl text-mtext', className)}
      {...props}
    />
  )
);
Card.displayName = 'Card';

const CardBorder = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-xl bg-transparent max-w-9xl shadow-sm w-full mx-auto text-mtext border border-borderFine',
        className
      )}
      {...props}
    />
  )
);
Card.displayName = 'Card';

const CardBg = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    bgColor?: string;
    bgImage?: string;
    gradient?: 'purple' | 'yellow';
    fill?: string;
  }
>(({ className, bgColor, bgImage, gradient, fill, ...props }, ref) => {
  let backgroundStyle = {};

  if (bgImage) {
    backgroundStyle = {
      backgroundImage: `url(${bgImage})`,
      backgroundPosition: 'bottom',
      backgroundSize: 'cover',
      backgroundRepeat: 'no-repeat',
    };
  } else if (gradient === 'purple') {
    backgroundStyle = {
      background: 'linear-gradient(96deg, #BCA6F1 18.14%, #FBF9FE 103.83%)',
    };
  } else if (gradient === 'yellow') {
    backgroundStyle = {
      background: 'linear-gradient(180deg, #FBF9FE 7.83%, #FFEBB4 203.07%)',
    };
  } else if (fill) {
    backgroundStyle = {
      background: fill,
    };
  }

  return (
    <div
      ref={ref}
      className={cn(
        'rounded-xl shadow-shadow dark:border-gray-600 text-mtext relative overflow-hidden',
        !fill && !gradient && 'bg-main',
        bgColor,
        className
      )}
      style={backgroundStyle}
      {...props}
    />
  );
});
CardBg.displayName = 'CardBg';

const PurpleCard = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-[44px] shadow-sm shadow-main hover:border-r-2 hover:border-purpura bg-violeta text-purpura hover:shadow-[6px_6px_0px_0px_rgba(105,84,207,1)] transition duration-200',
        className
      )}
      {...props}
    />
  )
);
PurpleCard.displayName = 'PurpleCard';

const FineCard = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-[44px] shadow-lg bg-white dark:bg-secondaryBlack dark:border-white/[0.2] text-mtext px-3 py-2.5 lg:px-8 lg:py-3',
        className
      )}
      {...props}
    />
  )
);
FineCard.displayName = 'FineCard';

const BgNoneCard = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('rounded-[44px]  bg-transparent border-none p-2', className)}
      {...props}
    />
  )
);
BgNoneCard.displayName = 'BgNoneCard';

const FineCardPadding = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-[30px] shadow-lg bg-white dark:bg-secondaryBlack dark:border-white/[0.2] text-mtext px-2 py-2',
        className
      )}
      {...props}
    />
  )
);
FineCard.displayName = 'FineCardPadding';

const CardTopButton = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('text-mtext px-2 pt-2 ', className)} {...props} />
  )
);
CardTopButton.displayName = 'CardTopButton';

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-col space-y-1.5 p-6', className)} {...props} />
  )
);
CardHeader.displayName = 'CardHeader';

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  title?: string;
  description?: string;
  link?: string;
  leftTooltip?: string;
  rightTooltip?: string;
}

const CardHeaderFine = React.forwardRef<HTMLDivElement, CardHeaderProps & { dashed?: boolean }>(
  (
    {
      className,
      leftIcon,
      rightIcon,
      title,
      description,
      link,
      leftTooltip,
      rightTooltip,
      onClick,
      dashed,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        'flex flex-col space-y-1.5 px-4 py-4 dark:text-white text-text',
        dashed ? 'border-dashed border-borderFine border-b' : 'border-none',
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {link && leftIcon && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link href={link} prefetch className="flex items-center gap-2">
                    <div className="flex-shrink-0 border border-borderFine rounded-xl shadow-sm text-gray-400 p-2 hover:bg-accent/10 transition-colors">
                      {leftIcon}
                    </div>
                  </Link>
                </TooltipTrigger>
                {leftTooltip && (
                  <TooltipContent>
                    <p>{leftTooltip}</p>
                  </TooltipContent>
                )}
              </Tooltip>
            </TooltipProvider>
          )}
          <div className="flex flex-col">
            {title && (
              <h3 className="font-semibold text-sm leading-normal tracking-tight">{title}</h3>
            )}
            {description && <p className="text-xs text-gray-400">{description}</p>}
          </div>
        </div>
        {rightIcon && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex-shrink-0">{rightIcon}</div>
              </TooltipTrigger>
              {rightTooltip && (
                <TooltipContent>
                  <p>{rightTooltip}</p>
                </TooltipContent>
              )}
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
    </div>
  )
);

CardHeaderFine.displayName = 'CardHeaderFine';

const CardHeaderSmallFine = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, rightIcon, title, description, link, rightTooltip, onClick, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex flex-col space-y-1.5 px-4 pt-4  dark:text-white text-text', className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-col">
          {title && <h3 className="font-semibold text-xs leading-tight tracking-tight">{title}</h3>}
          {description && <p className="text-[10px] text-gray-400">{description}</p>}
        </div>
        {rightIcon && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex-shrink-0 cursor-pointer hover:bg-accent/10 transition-colors">
                  {rightIcon}
                </div>
              </TooltipTrigger>
              {rightTooltip && (
                <TooltipContent>
                  <p>{rightTooltip}</p>
                </TooltipContent>
              )}
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
    </div>
  )
);

CardHeaderSmallFine.displayName = 'CardHeaderSmallFine';

const CardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('leading-none font-heading tracking-tight text-main', className)}
      {...props}
    />
  )
);
CardTitle.displayName = 'CardTitle';

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('text-sm text-gray-500  !mt-2', className)} {...props} />
));
CardDescription.displayName = 'CardDescription';

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('p-6 pt-0 ', className)} {...props} />
  )
);
CardContent.displayName = 'CardContent';

const CardContentFine = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('px-4 pt-4', className)} {...props} />
  )
);
CardContentFine.displayName = 'CardContentFine';

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex items-center p-6 pt-0 ', className)} {...props} />
  )
);
CardFooter.displayName = 'CardFooter';

interface CardHeaderPlusProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title' | 'children'> {
  iconSrc: string;
  iconAlt: string;
  bg: 'yellow' | 'purple';
  title: string;
  description?: string;
  rightIcon?: React.ReactNode;
  rightTooltip?: string;
  dashed?: boolean;
}

const CardHeaderPlus = React.forwardRef<HTMLDivElement, CardHeaderPlusProps>(
  (
    {
      className,
      iconSrc,
      iconAlt,
      bg,
      title,
      description,
      rightIcon,
      rightTooltip,
      dashed,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        'flex flex-col space-y-1.5 px-3 py-1.5 lg:px-3 lg:py-1.5 xl:px-3 xl:py-1.5 xl-compact:px-3 xl-compact:py-2 2xl:px-4 2xl:py-4 dark:text-white text-text',
        dashed ? 'border-dashed border-borderFine border-b' : 'border-none',
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-1.5 lg:gap-1.5 xl:gap-1.5 xl-compact:gap-1.5 2xl:gap-2">
        <div className="flex items-start gap-1 lg:gap-1 xl:gap-1 xl-compact:gap-1 2xl:gap-1.5">
          <IconCardSimple iconSrc={iconSrc} iconAlt={iconAlt} bg={bg} />
          <div className="flex flex-col">
            <h3 className="font-bold text-xs lg:text-sm xl:text-sm xl-compact:text-sm 2xl:text-lg text-main">
              {title}
            </h3>
            {description && (
              <p className="text-[8px] lg:text-xs xl:text-xs xl-compact:text-xs 2xl:text-sm text-gray-400 opacity-80">
                {description}
              </p>
            )}
          </div>
        </div>
        {rightIcon && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex-shrink-0 cursor-pointer hover:bg-accent/10 transition-colors">
                  {rightIcon}
                </div>
              </TooltipTrigger>
              {rightTooltip && (
                <TooltipContent>
                  <p>{rightTooltip}</p>
                </TooltipContent>
              )}
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
    </div>
  )
);

CardHeaderPlus.displayName = 'CardHeaderPlus';

const CardHeaderPlusNoImg = React.forwardRef<HTMLDivElement, CardHeaderPlusProps>(
  (
    {
      className,
      iconSrc,
      iconAlt,
      bg,
      title,
      description,
      rightIcon,
      rightTooltip,
      dashed,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        'flex flex-col space-y-1.5 px-3 pt-1.5 pb-1 lg:px-3 lg:pt-1.5 lg:pb-1 xl:px-3 xl:pt-1.5 xl:pb-1 xl-compact:px-3 xl-compact:pt-2 xl-compact:pb-1.5 2xl:px-4 2xl:pt-4 2xl:pb-2 dark:text-white text-text',
        dashed ? 'border-dashed border-borderFine border-b' : 'border-none',
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-1.5 lg:gap-1.5 xl:gap-1.5 xl-compact:gap-1.5 2xl:gap-2">
        <div className="flex items-start gap-1 lg:gap-1 xl:gap-1 xl-compact:gap-1 2xl:gap-1.5">
          <div className="flex flex-col">
            <h3 className="font-bold text-xs lg:text-sm xl:text-sm xl-compact:text-sm 2xl:text-lg text-main">
              {title}
            </h3>
            {description && (
              <p className="text-[8px] lg:text-xs xl:text-xs xl-compact:text-xs 2xl:text-sm text-gray-400 opacity-80">
                {description}
              </p>
            )}
          </div>
        </div>
        {rightIcon && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex-shrink-0 cursor-pointer hover:bg-accent/10 transition-colors">
                  {rightIcon}
                </div>
              </TooltipTrigger>
              {rightTooltip && (
                <TooltipContent>
                  <p>{rightTooltip}</p>
                </TooltipContent>
              )}
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
    </div>
  )
);

CardHeaderPlusNoImg.displayName = 'CardHeaderPlusNoImg';

const CardMessage = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        ' relative rounded-xl bg-white py-2 border border-borderFine shadow-xs flex flex-col items-start w-full',
        className
      )}
      {...props}
    />
  )
);
CardMessage.displayName = 'CardMessage';

function BotMessage({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('space-y-2 text-xs relative px-4 leading-relaxed w-full', className)}>
      <CardMessage>{children}</CardMessage>
    </div>
  );
}

export {
  BgNoneCard,
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
  CardTopButton,
  CardHeaderFine,
  CardHeaderPlus,
  FineCard,
  FineCardPadding,
  PurpleCard,
  CardHeaderSmallFine,
  CardHeaderPlusNoImg,
  CardContentFine,
  IconCardSimple,
  CardBg,
  CardBorder,
  CardMessage,
  BotMessage,
};
