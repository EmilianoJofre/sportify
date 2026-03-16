import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, label, hint, error, id, ...props },
  ref
) {
  const fieldId = id ?? props.name;

  return (
    <label className="block">
      {label ? <span className="mb-2 block text-[13px] font-medium text-primary">{label}</span> : null}
      <input
        id={fieldId}
        ref={ref}
        className={cn(
          "h-10 w-full rounded-sm border border-border bg-panel px-3 text-[15px] text-primary outline-none transition-colors placeholder:text-secondary/70 focus:border-accent",
          className
        )}
        {...props}
      />
      {error ? <span className="mt-2 block text-[12px] text-danger">{error}</span> : null}
      {!error && hint ? <span className="mt-2 block text-[12px] text-secondary">{hint}</span> : null}
    </label>
  );
});
