import { cva } from "class-variance-authority";
import { ChevronDown } from "lucide-react";
import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const controlVariants = cva(
  "w-full rounded-input border-hairline px-5 py-4.5 text-regular text-heading transition-colors placeholder:text-body focus:border-primary focus:bg-white",
  {
    variants: {
      invalid: { true: "border-error bg-error-soft", false: "border-transparent bg-input" },
    },
    defaultVariants: { invalid: false },
  },
);

interface FieldBaseProps {
  id: string;
  label: string;
  error?: string;
  wrapperClassName?: string;
}

type FormFieldProps = FieldBaseProps &
  (
    | ({ as?: "input" } & InputHTMLAttributes<HTMLInputElement>)
    | ({ as: "select" } & SelectHTMLAttributes<HTMLSelectElement>)
    | ({ as: "textarea" } & TextareaHTMLAttributes<HTMLTextAreaElement>)
  );

export function FormField(props: FormFieldProps) {
  const { label, error, wrapperClassName, ...fieldProps } = props;
  const errorId = `${fieldProps.id}-error`;
  const shared = {
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
    className: cn(controlVariants({ invalid: Boolean(error) }), fieldProps.className),
  };

  const renderControl = () => {
    if (fieldProps.as === "select") {
      const { as: _as, ...selectProps } = fieldProps;
      return (
        <div className="relative">
          <select
            {...selectProps}
            {...shared}
            className={cn(shared.className, "appearance-none pr-12")}
          />
          <ChevronDown
            className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2"
            aria-hidden="true"
          />
        </div>
      );
    }
    if (fieldProps.as === "textarea") {
      const { as: _as, ...textareaProps } = fieldProps;
      return (
        <textarea
          {...textareaProps}
          {...shared}
          className={cn(shared.className, "min-h-40 resize-y")}
        />
      );
    }
    const { as: _as, ...inputProps } = fieldProps;
    return <input {...inputProps} {...shared} />;
  };

  return (
    <div className={cn("flex flex-col", wrapperClassName)}>
      <label htmlFor={fieldProps.id} className="sr-only">
        {label}
      </label>
      {renderControl()}
      {error && (
        <p id={errorId} className="mt-1.5 pl-1 text-caption text-error-text">
          {error}
        </p>
      )}
    </div>
  );
}
