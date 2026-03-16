import { forwardRef, type SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/utils/cn";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { className, label, hint, error, children, id, ...props },
  ref
) {
  const fieldId = id ?? props.name;

  return (
    <label className="block">
      {label ? <span className="mb-2 block text-[13px] font-medium text-primary">{label}</span> : null}
      <span className="relative block">
        <select
          id={fieldId}
          ref={ref}
          className={cn(
            "h-10 w-full appearance-none rounded-sm border border-border bg-panel px-3 pr-10 text-[15px] text-primary outline-none transition-colors focus:border-accent",
            className
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary" />
      </span>
      {error ? <span className="mt-2 block text-[12px] text-danger">{error}</span> : null}
      {!error && hint ? <span className="mt-2 block text-[12px] text-secondary">{hint}</span> : null}
    </label>
  );
});
