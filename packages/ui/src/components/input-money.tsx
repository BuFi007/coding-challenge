import * as React from "react";
import { NumberFlowWrapper } from "./number-flow-wrapper";
import { cn } from "../utils";

export interface InputMoneyProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "type"> {
  value?: string | number | readonly string[] | null;
  isError?: boolean;
  currency?: string;
  locale?: string;
}

const InputMoney = React.forwardRef<HTMLInputElement, InputMoneyProps>(
  ({ className, value, isError, currency, locale = "en-US", onFocus, onBlur, onChange, ...props }, ref) => {
    const [isFocused, setIsFocused] = React.useState(false);
    const [localValue, setLocalValue] = React.useState(value?.toString() || "");
    const inputRef = React.useRef<HTMLInputElement>(null);

    // Combine refs
    React.useImperativeHandle(ref, () => inputRef.current!);

    React.useEffect(() => {
      setLocalValue(value?.toString() || "");
    }, [value]);

    const numericValue = React.useMemo(() => {
      const parsed = parseFloat(localValue || "0");
      return isNaN(parsed) ? 0 : parsed;
    }, [localValue]);

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      onFocus?.(e);
      // Select all text when focused for better UX
      setTimeout(() => {
        inputRef.current?.select();
      }, 0);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      onBlur?.(e);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setLocalValue(e.target.value);
      onChange?.(e);
    };

    return (
      <div className={cn("relative min-h-[1.5em]", className)}>
        {/* Input - always present to maintain consistent height */}
        <input
          ref={inputRef}
          type="text"
          className={cn(
            "w-full text-center text-6xl bg-transparent py-1 placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
            "transition-opacity duration-200",
            !isFocused && "opacity-0 pointer-events-none",
            isError && "text-destructive"
          )}
          value={localValue}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={handleChange}
          {...props}
        />
        
        {/* NumberFlow display - positioned absolutely over the input when not focused */}
        {!isFocused && (
          <div 
            className="absolute inset-0 flex items-center justify-center cursor-text"
            onClick={() => inputRef.current?.focus()}
          >
            <NumberFlowWrapper
              value={numericValue}
              format={{
                minimumFractionDigits: localValue.includes('.') ? 
                  Math.min((localValue.split('.')[1] || '').length, 4) : 0,
                maximumFractionDigits: 4,
              }}
              willChange
              locales={locale}
              className="text-6xl"
            />
          </div>
        )}
      </div>
    );
  }
);

InputMoney.displayName = "InputMoney";

export { InputMoney }; 