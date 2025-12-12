import * as React from 'react'
import { cn } from '@/lib/cn'
import { Input, type InputProps } from './input'
import { Label } from './label'
import { type LucideIcon } from 'lucide-react'

interface FormInputProps extends Omit<InputProps, 'error'> {
  label?: string
  required?: boolean
  Icon?: LucideIcon
  error?: string
  containerClassName?: string
  labelClassName?: string
  inputClassName?: string
}

const FormInput = React.forwardRef<HTMLInputElement, FormInputProps>(
  (
    {
      label,
      required,
      Icon,
      error,
      containerClassName,
      labelClassName,
      inputClassName,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || React.useId()

    return (
      <div className={cn(
        "relative flex flex-col gap-1.5",
        containerClassName
      )}>
        
        {label && (
          <Label
            htmlFor={inputId}
            className={cn(
              "text-sm font-medium text-gray-700",
              labelClassName
            )}
          >
            {label}
            {required && <span className="text-red-500 ml-0.5">*</span>}
          </Label>
        )}

        <div className="relative">
          {Icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <Icon className="h-5 w-5 text-gray-400" />
            </div>
          )}

          <Input
            id={inputId}
            ref={ref}
            className={cn(
              Icon && "pl-10",
              error && "border-red-500 focus-visible:ring-red-500",
              inputClassName,
              className
            )}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : undefined}
            {...props}
          />
        </div>

        {error && (
          <p 
            id={`${inputId}-error`}
            className="text-sm font-medium text-red-500 flex"
          >
            {error}
          </p>
        )}
      </div>
    )
  }
)

FormInput.displayName = 'FormInput'

export { FormInput }
