import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const inputClassName =
  "w-full rounded-md border border-cream-300 bg-cream-50 px-3.5 py-2.5 text-sm text-ink-950 placeholder:text-ink-400 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20";

export function FormField({
  id,
  label,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label htmlFor={id} className="block text-sm font-medium text-ink-700">
        {label}
      </label>
      {children}
      {error ? (
        <p className="text-xs text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextInput(props: React.ComponentProps<"input">) {
  return <input {...props} className={cn(inputClassName, props.className)} />;
}

export function TextArea(props: React.ComponentProps<"textarea">) {
  return (
    <textarea
      {...props}
      className={cn(inputClassName, "min-h-[120px] resize-y", props.className)}
    />
  );
}

export function SelectInput(props: React.ComponentProps<"select">) {
  return <select {...props} className={cn(inputClassName, props.className)} />;
}
