'use client';

import * as React from 'react';
import * as ToastPrimitives from '@radix-ui/react-toast';
import { cva, type VariantProps } from 'class-variance-authority';
import { X, Brain } from 'lucide-react';
import { Icons } from '@bu/ui/icons';
import Link from 'next/link';

import { cn } from '../utils';

const ToastProvider = ToastPrimitives.Provider;

const ToastViewport = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Viewport>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Viewport>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Viewport
    ref={ref}
    className={cn(
      'fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 font-base sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]',
      className
    )}
    {...props}
  />
));
ToastViewport.displayName = ToastPrimitives.Viewport.displayName;

const toastVariants = cva(
  'group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-xl shadow-sm transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full',
  {
    variants: {
      variant: {
        // Figma Design Variants - default variants use flex layout for centered close button
        default: 'bg-white  shadow-lg p-4 text-purpleDanis text-sm items-center',
        'default-dark': 'bg-black shadow-lg p-4 text-phantomMist text-sm items-center',
        'multi-line': 'bg-white shadow-lg p-4 text-violetDanis text-sm items-start',
        'multi-line-dark': 'bg-black shadow-lg p-4 text-violetDanis text-sm items-start',
        'with-jsx': 'bg-white shadow-lg p-4 text-phantomMist text-sm items-center',
        'with-jsx-dark': 'bg-black shadow-lg p-4 text-violetDanis text-sm items-center',
        'with-link': 'bg-white shadow-lg p-4 text-purpleDanis text-sm items-center',
        'with-link-dark': 'bg-black shadow-lg p-4 text-violetDanis text-sm items-center',
        preserve: 'bg-white shadow-lg p-4 text-violetDanis text-sm items-start',
        'preserve-dark': 'bg-black shadow-lg p-4 text-phantomMist text-sm items-start',
        'action-purple': 'bg-white shadow-lg overflow-hidden text-violetDanis flex p-0 items-start',
        'action-red': 'bg-white shadow-lg overflow-hidden text-violetDanis flex p-0 items-start',
        'action-ai': 'bg-white shadow-lg overflow-hidden text-violetDanis flex p-0 items-start',
        'action-purple-dark': 'bg-black shadow-lg overflow-hidden text-morado flex p-0 items-start',
        'action-red-dark':
          'bg-black shadow-lg overflow-hidden text-violetDanis flex p-0 items-start',
        'action-ai-dark':
          'bg-black shadow-lg overflow-hidden text-violetDanis flex p-0 items-start',
        undo: 'bg-white shadow-lg p-4 text-violetDanis text-sm items-center',
        'undo-dark': 'bg-black shadow-lg p-4 text-phantomMist text-sm items-center',
        'success-light': 'bg-violeta shadow-lg p-4 text-white text-sm items-center',
        'success-dark': 'bg-purpleDanis shadow-lg p-4 text-phantomMist text-sm items-center',
        'error-light': 'bg-rojo shadow-lg p-4 text-white text-sm items-center',
        'error-dark': 'bg-rojo shadow-lg p-4 text-white text-sm items-center',
        'warning-light': 'bg-amarillo shadow-lg p-4 text-purpleDanis text-sm items-center',
        'warning-dark': 'bg-amarillo shadow-lg p-4 text-purpleDanis text-sm items-center',

        // Legacy variants for backward compatibility
        destructive: 'bg-black text-violetDanis shadow-lg p-4 pr-8 items-center',
        error: 'bg-rojo shadow-lg p-4 text-white text-sm items-center',
        success: 'bg-violeta shadow-lg p-4 text-white text-sm items-center',
        warning: 'bg-amarillo shadow-lg p-4 text-purpleDanis text-sm items-center',
        info: 'bg-blue-500 text-violetDanis shadow-lg p-4 pr-8 items-center',
        progress: 'bg-gray-50 text-violetDanis shadow-lg p-4 pr-8 items-center',
        spinner: 'bg-gray-50 text-violetDanis shadow-lg p-4 pr-8 items-center',
        ai: 'bg-purpleDanis shadow-lg p-4 pr-8 items-center',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

const Toast = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> & VariantProps<typeof toastVariants>
>(({ className, variant, ...props }, ref) => {
  return (
    <ToastPrimitives.Root
      ref={ref}
      className={cn(toastVariants({ variant }), className)}
      {...props}
    />
  );
});
Toast.displayName = ToastPrimitives.Root.displayName;

const ToastAction = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Action>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Action>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Action
    ref={ref}
    className={cn(
      'inline-flex h-8 shrink-0 items-center justify-center rounded-md border border-gray-300 bg-white px-3 text-sm font-bold text-gray-900 transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purpleDanis disabled:pointer-events-none disabled:opacity-50',
      className
    )}
    {...props}
  />
));
ToastAction.displayName = ToastPrimitives.Action.displayName;

const ToastClose = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Close>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Close> & {
    positioned?: 'absolute' | 'relative';
  }
>(({ className, positioned = 'absolute', ...props }, ref) => (
  <ToastPrimitives.Close
    ref={ref}
    className={cn(
      positioned === 'absolute'
        ? 'absolute right-2 top-2 rounded-md p-1 text-current opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-purpleDanis'
        : 'relative rounded-md p-1 text-current opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-purpleDanis flex-shrink-0',
      className
    )}
    toast-close=""
    {...props}
    aria-label="Close notification"
  >
    <X className="h-4 w-4" />
  </ToastPrimitives.Close>
));
ToastClose.displayName = ToastPrimitives.Close.displayName;

const ToastTitle = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Title>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Title>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Title
    ref={ref}
    className={cn('text-sm font-semibold leading-5 text-white', className)}
    {...props}
  />
));
ToastTitle.displayName = ToastPrimitives.Title.displayName;

const ToastDescription = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Description>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Description>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Description
    ref={ref}
    className={cn('text-xs opacity-90 leading-relaxed mt-1 text-white', className)}
    {...props}
  />
));
ToastDescription.displayName = ToastPrimitives.Description.displayName;

// Specialized Toast Components for Figma Designs
const ToastWithJsx = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> & {
    variant?: 'with-jsx' | 'with-jsx-dark';
    icon?: React.ReactNode;
    iconBgClassName?: string;
    contentClassName?: string;
  }
>(
  (
    {
      className,
      variant = 'with-jsx',
      icon,
      iconBgClassName,
      contentClassName,
      children,
      ...props
    },
    ref
  ) => {
    const isDark = variant.includes('dark');

    // Default icon background color based on variant
    const defaultIconBg = 'bg-transparent';

    // Default icon if none provided
    const defaultIcon = <Icons.EpInfoPurple />;

    return (
      <ToastPrimitives.Root
        ref={ref}
        className={cn(toastVariants({ variant }), 'flex items-center space-x-3', className)}
        {...props}
      >
        {(icon || defaultIcon) && (
          <div
            className={cn(
              'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
              iconBgClassName || defaultIconBg
            )}
          >
            {icon || defaultIcon}
          </div>
        )}
        <div className={cn('flex-1', contentClassName)}>{children}</div>
        <ToastClose positioned="relative" className="text-purpleDanis" />
      </ToastPrimitives.Root>
    );
  }
);
ToastWithJsx.displayName = 'ToastWithJsx';

// Default action button component
const ActionButton = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'secondary';
    colorScheme?: 'purple' | 'red' | 'ai' | 'neutral';
    isDark?: boolean;
  }
>(
  (
    {
      className,
      variant = 'secondary',
      colorScheme = 'neutral',
      isDark = false,
      children,
      ...props
    },
    ref
  ) => {
    const getButtonClasses = () => {
      const baseClasses = 'px-3 py-1 text-xs rounded-md transition-colors';

      if (variant === 'primary') {
        switch (colorScheme) {
          case 'purple':
            return `${baseClasses} bg-morado text-white hover:bg-purple-700`;
          case 'red':
            return `${baseClasses} bg-rojo text-white hover:bg-red-700`;
          case 'ai':
            return `${baseClasses} bg-purpleDanis text-white hover:bg-purple-700`;
          default:
            return `${baseClasses} bg-[#EEE8FF] text-white hover:bg-gray-700`;
        }
      } else {
        if (isDark) {
          return `${baseClasses} bg-gray-700 text-gray-300 hover:bg-gray-600`;
        }
        switch (colorScheme) {
          case 'purple':
            return `${baseClasses} bg-purple-100 text-purple-700 hover:bg-purple-200`;
          case 'red':
            return `${baseClasses} bg-red-100 text-red-700 hover:bg-red-200`;
          case 'ai':
            return `${baseClasses} bg-purple-100 text-purple-700 hover:bg-purple-200`;
          default:
            return `${baseClasses} bg-[#EEE8FF] text-gray-700 hover:bg-gray-200`;
        }
      }
    };

    return (
      <button ref={ref} className={cn(getButtonClasses(), className)} {...props}>
        {children}
      </button>
    );
  }
);
ActionButton.displayName = 'ActionButton';

const ToastWithActions = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> & {
    variant?:
      | 'action-purple'
      | 'action-red'
      | 'action-ai'
      | 'action-purple-dark'
      | 'action-red-dark'
      | 'action-ai-dark';
    sidebarColor?: string;
    icon?: React.ReactNode;
    actions?: {
      primary?: { label: string; onClick: () => void };
      secondary?: { label: string; onClick: () => void };
    };
    title?: string;
    description?: string;
    titleClassName?: string;
    descriptionClassName?: string;
    iconClassName?: string;
  }
>(
  (
    {
      className,
      variant = 'action-purple',
      sidebarColor,
      icon,
      actions,
      title,
      description,
      titleClassName,
      descriptionClassName,
      iconClassName,
      children,
      ...props
    },
    ref
  ) => {
    const isDark = variant.includes('dark');
    const isRed = variant.includes('red');
    const isAi = variant.includes('ai');
    const colorScheme = isRed ? 'red' : isAi ? 'ai' : 'purple';

    // Use the correct colors from the brand kit
    const bgColor = isRed ? 'bg-rojo' : isAi ? 'bg-purpleDanis' : 'bg-morado';

    // Default icon based on variant
    const defaultIcon = isRed ? (
      <Icons.EpErrorRed />
    ) : isAi ? (
      <Brain className="h-6 w-6 text-white" />
    ) : (
      <Icons.EpSuccessMorado />
    );

    // Default text styles based on variant
    const titleClasses = isDark
      ? 'text-white text-sm font-bold mb-1'
      : 'text-gray-900 text-sm font-bold mb-1';
    const descriptionClasses = isDark ? 'text-gray-300 text-xs' : 'text-gray-600 text-xs';

    return (
      <ToastPrimitives.Root
        ref={ref}
        className={cn(toastVariants({ variant }), 'min-h-[80px]', className)}
        {...props}
      >
        {/* Left icon section with full height */}
        <div
          className={cn(
            'w-16 flex items-center justify-center self-stretch',
            sidebarColor || bgColor
          )}
        >
          <div className="flex items-center justify-center bg-transparent">
            {icon || defaultIcon}
          </div>
        </div>

        {/* Content section with vertical layout */}
        <div className="flex-1 flex flex-col justify-between p-4">
          {/* Top content area */}
          <div className="flex-shrink-0">
            {children || (
              <>
                {title && <div className={cn(titleClasses, titleClassName)}>{title}</div>}
                {description && (
                  <div className={cn(descriptionClasses, descriptionClassName, 'mt-1')}>
                    {description}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Bottom actions area - only render if actions are provided */}
          {actions && (actions.primary || actions.secondary) && (
            <div className="flex justify-end gap-2 mt-4">
              {actions.secondary && (
                <ActionButton
                  variant="secondary"
                  colorScheme={colorScheme}
                  isDark={isDark}
                  onClick={actions.secondary.onClick}
                >
                  {actions.secondary.label}
                </ActionButton>
              )}
              {actions.primary && (
                <ActionButton
                  variant="primary"
                  colorScheme={colorScheme}
                  isDark={isDark}
                  onClick={actions.primary.onClick}
                >
                  {actions.primary.label}
                </ActionButton>
              )}
            </div>
          )}
        </div>
      </ToastPrimitives.Root>
    );
  }
);
ToastWithActions.displayName = 'ToastWithActions';

const ToastMultiLine = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> & {
    variant?: 'multi-line' | 'multi-line-dark';
    actions?: {
      primary?: { label: string; onClick: () => void };
      secondary?: { label: string; onClick: () => void };
    };
    message?: string;
    contentClassName?: string;
  }
>(
  (
    { className, variant = 'multi-line', actions, message, contentClassName, children, ...props },
    ref
  ) => {
    const isDark = variant.includes('dark');

    // Default text styling based on variant
    const textClasses = isDark ? 'text-white text-sm' : 'text-purple-600 text-sm';

    // Default actions if not provided
    const defaultActions = actions || {
      secondary: { label: 'Dismiss', onClick: () => {} },
      primary: { label: 'Undo', onClick: () => {} },
    };

    return (
      <ToastPrimitives.Root
        ref={ref}
        className={cn(toastVariants({ variant }), className)}
        {...props}
      >
        <div className="flex items-start space-x-3 w-full">
          <div className="flex-1">
            {children || (
              <div className={cn(textClasses, contentClassName)}>
                {message ||
                  'The Evil Rabbit jumped over the fence. The Evil Rabbit jumped over the fence.'}
              </div>
            )}
            {(actions || defaultActions) && (
              <div className="flex gap-2 mt-3 justify-end">
                {defaultActions.secondary && (
                  <ActionButton
                    variant="secondary"
                    colorScheme="purple"
                    isDark={isDark}
                    onClick={defaultActions.secondary.onClick}
                  >
                    {defaultActions.secondary.label}
                  </ActionButton>
                )}
                {defaultActions.primary && (
                  <ActionButton
                    variant="primary"
                    colorScheme="purple"
                    isDark={isDark}
                    onClick={defaultActions.primary.onClick}
                  >
                    {defaultActions.primary.label}
                  </ActionButton>
                )}
              </div>
            )}
          </div>
        </div>
      </ToastPrimitives.Root>
    );
  }
);
ToastMultiLine.displayName = 'ToastMultiLine';

const ToastWithIcon = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> & {
    variant?: 'preserve' | 'preserve-dark';
    icon?: React.ReactNode;
    iconBg?: string;
    contentClassName?: string;
    message?: string;
  }
>(
  (
    {
      className,
      variant = 'preserve',
      icon,
      iconBg,
      contentClassName,
      message,
      children,
      ...props
    },
    ref
  ) => {
    const isDark = variant.includes('dark');

    // Default icon and background based on variant (preserve = warning style)
    const defaultIcon = <Icons.EpCautionYellow />;
    const defaultIconBg = 'bg-transparent';

    // Default text styling based on variant
    const textClasses = isDark ? 'text-morado text-sm' : 'text-morado text-sm';

    return (
      <ToastPrimitives.Root
        ref={ref}
        className={cn(toastVariants({ variant }), 'flex items-center space-x-3', className)}
        {...props}
      >
        {(icon || defaultIcon) && (
          <div
            className={cn(
              'flex items-center justify-center flex-shrink-0 bg-transparent',
              iconBg || defaultIconBg
            )}
          >
            {icon || defaultIcon}
          </div>
        )}
        <div className={cn('flex-1', contentClassName)}>
          {children || (
            <div className={textClasses}>{message || 'The Evil Rabbit jumped over the fence.'}</div>
          )}
        </div>
        <ToastClose positioned="absolute" />
      </ToastPrimitives.Root>
    );
  }
);
ToastWithIcon.displayName = 'ToastWithIcon';

// Enhanced Toast component that handles common patterns through props
const EnhancedToast = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> &
    VariantProps<typeof toastVariants> & {
      message?: string;
      showClose?: boolean;
      icon?: React.ReactNode;
      iconClassName?: string;
      contentClassName?: string;
      withTitle?: string;
      withDescription?: string;
      linkText?: string;
      linkHref?: string;
      linkTarget?: string;
      linkClassName?: string;
      onLinkClick?: () => void;
    }
>(
  (
    {
      className,
      variant = 'default',
      message,
      showClose = true,
      icon,
      iconClassName,
      contentClassName,
      withTitle,
      withDescription,
      linkText,
      linkHref,
      linkTarget,
      linkClassName,
      onLinkClick,
      children,
      ...props
    },
    ref
  ) => {
    const isDark = variant?.includes('dark');
    const isAi = variant === 'ai';
    const isUndo = variant?.includes('undo');
    const isLink = variant?.includes('link');

    // Default text styling based on variant
    const getTextClasses = () => {
      if (isDark) return 'text-white text-sm';
      if (variant?.includes('success')) return 'text-white text-sm';
      if (variant?.includes('error')) return 'text-white text-sm';
      if (variant?.includes('warning')) return 'text-morado text-sm';
      return 'text-purple-600 text-sm';
    };

    // Default icon based on variant
    const getDefaultIcon = () => {
      if (isAi) return <Brain className={cn('h-5 w-5 text-white flex-shrink-0', iconClassName)} />;
      if (isUndo) return <Icons.EpUndo />;
      if (variant?.includes('warning')) return <Icons.EpCautionMorado />;
      if (variant?.includes('error')) return <Icons.EpErrorRed />;
      return null;
    };

    // Handle explicit null icon (means user wants no icon)
    const shouldShowIcon = icon !== null;
    const finalIcon = icon === undefined ? getDefaultIcon() : icon;
    const textClasses = getTextClasses();
    const defaultMessage = message || 'The Evil Rabbit jumped over the fence.';

    return (
      <Toast ref={ref} variant={variant} className={className} {...props}>
        {children || (
          <>
            {/* Only show icon for non-undo variants and when shouldShowIcon is true */}
            {!isUndo && shouldShowIcon && finalIcon}
            <div className={cn('flex-1', contentClassName)}>
              {isAi ? (
                <div className="flex items-center space-x-3 flex-1">
                  <div className="flex-1 min-w-0">
                    <ToastTitle>{withTitle || 'AI Suggestion'}</ToastTitle>
                    <ToastDescription>
                      {withDescription || 'Generated content is ready for review.'}
                    </ToastDescription>
                  </div>
                </div>
              ) : isLink ? (
                <div className={cn(textClasses)}>
                  {defaultMessage}{' '}
                  {linkText &&
                    (linkHref ? (
                      <Link
                        href={linkHref}
                        target={linkTarget}
                        className={cn(
                          'font-bold underline cursor-pointer',
                          isDark && 'font-bold',
                          linkClassName
                        )}
                        onClick={onLinkClick}
                      >
                        {linkText}
                      </Link>
                    ) : (
                      <span
                        className={cn(
                          'font-bold underline cursor-pointer',
                          isDark && 'font-bold',
                          linkClassName
                        )}
                        onClick={onLinkClick}
                      >
                        {linkText}
                      </span>
                    ))}
                </div>
              ) : (
                <div className={cn(textClasses)}>{defaultMessage}</div>
              )}
            </div>
            {/* For undo variants, show icon and close button together */}
            {isUndo ? (
              <div className="flex items-center space-x-2">
                <Icons.EpUndo />
                {showClose && <ToastClose positioned="relative" className="text-purpleDanis" />}
              </div>
            ) : (
              showClose && <ToastClose positioned="relative" className="text-purpleDanis" />
            )}
          </>
        )}
      </Toast>
    );
  }
);
EnhancedToast.displayName = 'EnhancedToast';

type ToastProps = React.ComponentPropsWithoutRef<typeof Toast>;
type ToastActionElement = React.ReactElement<typeof ToastAction>;

export {
  type ToastProps,
  type ToastActionElement,
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
  ToastWithJsx,
  ToastWithActions,
  ToastMultiLine,
  ToastWithIcon,
  ActionButton,
  EnhancedToast,
};
