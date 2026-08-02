import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface RadioCardOption {
  value: string;
  label: string;
  description?: string;
  icon?: ReactNode;
}

export function RadioCardGroup({
  name,
  legend,
  options,
  value,
  onChange,
  error,
}: {
  name: string;
  legend: string;
  options: RadioCardOption[];
  value: string | undefined;
  onChange: (value: string) => void;
  error?: string;
}) {
  const errorId = `${name}-error`;

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="text-sm font-medium text-foreground">{legend}</legend>
      <div
        role="radiogroup"
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "grid grid-cols-1 gap-3",
          options.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
        )}
      >
        {options.map((option) => {
          const checked = value === option.value;
          return (
            <label
              key={option.value}
              className={cn(
                "flex cursor-pointer flex-col items-start gap-2 rounded-xl border p-4 transition-colors duration-200 focus-within:outline-2 focus-within:outline-primary focus-within:outline-offset-2",
                checked
                  ? "border-primary bg-primary/5"
                  : "border-border bg-surface hover:bg-surface-alt"
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              {option.icon && (
                <span className="text-primary" aria-hidden="true">
                  {option.icon}
                </span>
              )}
              <span className="font-semibold text-foreground">{option.label}</span>
              {option.description && (
                <span className="text-sm text-muted-foreground">{option.description}</span>
              )}
            </label>
          );
        })}
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
    </fieldset>
  );
}
