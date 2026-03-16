import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, label, hint, error, id, ...props },
  ref
) {
    const fieldId = id ?? props.name;

    return (
      <label className="block">
        {label ? <span className="mb-2 block text-[13px] font-medium text-primary">{label}</span> : null}
        <textarea
          id={fieldId}
          ref={ref}
          className={cn(
            "min-h-[112px] w-full rounded-sm border border-border bg-panel px-3 py-2.5 text-[15px] text-primary outline-none transition-colors placeholder:text-secondary/70 focus:border-accent",
            className
          )}
          {...props}
        />
        {error ? <span className="mt-2 block text-[12px] text-danger">{error}</span> : null}
        {!error && hint ? <span className="mt-2 block text-[12px] text-secondary">{hint}</span> : null}
      </label>
    );
});
