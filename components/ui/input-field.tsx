"use client"

import * as React from "react"
import { Eye, EyeOff, X, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

export interface InputFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string
  helperText?: string
  errorMessage?: string
  invalid?: boolean
  variant?: "filled" | "outlined" | "ghost"
  size?: "sm" | "md" | "lg"
  loading?: boolean
  clearable?: boolean
  onClear?: () => void
}

const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      className,
      type = "text",
      label,
      helperText,
      errorMessage,
      invalid,
      variant = "outlined",
      size = "md",
      loading,
      clearable,
      onClear,
      disabled,
      value,
      ...props
    },
    ref,
  ) => {
    const [showPassword, setShowPassword] = React.useState(false)
    const [internalValue, setInternalValue] = React.useState(value || "")
    const isPassword = type === "password"
    const hasError = invalid || !!errorMessage
    const inputId = React.useId()

    React.useEffect(() => {
      setInternalValue(value || "")
    }, [value])

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setInternalValue(e.target.value)
      props.onChange?.(e)
    }

    const handleClear = () => {
      setInternalValue("")
      onClear?.()
      const syntheticEvent = {
        target: { value: "" },
        currentTarget: { value: "" },
      } as React.ChangeEvent<HTMLInputElement>
      props.onChange?.(syntheticEvent)
    }

    const sizeClasses = {
      sm: "h-8 px-2 text-sm",
      md: "h-10 px-3 text-sm",
      lg: "h-12 px-4 text-base",
    }

    const variantClasses = {
      filled: "bg-muted border-transparent focus:border-ring",
      outlined: "bg-background border-input focus:border-ring",
      ghost: "bg-transparent border-transparent focus:border-ring focus:bg-background",
    }

    const labelSizeClasses = {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-sm",
    }

    return (
      <div className="space-y-2">
        {label && (
          <label
            htmlFor={inputId}
            className={cn("font-medium text-foreground", labelSizeClasses[size], disabled && "opacity-50")}
          >
            {label}
          </label>
        )}

        <div className="relative">
          <input
            id={inputId}
            type={isPassword && showPassword ? "text" : type}
            className={cn(
              "flex w-full rounded-md border transition-colors",
              "file:border-0 file:bg-transparent file:text-sm file:font-medium",
              "placeholder:text-muted-foreground",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              "disabled:cursor-not-allowed disabled:opacity-50",
              sizeClasses[size],
              variantClasses[variant],
              hasError && "border-destructive focus:border-destructive focus-visible:ring-destructive",
              (clearable && internalValue) || isPassword || loading ? "pr-10" : "",
              className,
            )}
            ref={ref}
            disabled={disabled || loading}
            value={internalValue}
            onChange={handleInputChange}
            aria-invalid={hasError}
            aria-describedby={helperText || errorMessage ? `${inputId}-description` : undefined}
            {...props}
          />

          {/* Right side icons */}
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
            {loading && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}

            {clearable && internalValue && !loading && (
              <button
                type="button"
                onClick={handleClear}
                className="p-0.5 hover:bg-muted rounded-sm transition-colors"
                aria-label="Clear input"
              >
                <X className="h-3 w-3 text-muted-foreground" />
              </button>
            )}

            {isPassword && !loading && (
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="p-0.5 hover:bg-muted rounded-sm transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <Eye className="h-4 w-4 text-muted-foreground" />
                )}
              </button>
            )}
          </div>
        </div>

        {(helperText || errorMessage) && (
          <p
            id={`${inputId}-description`}
            className={cn("text-xs", hasError ? "text-destructive" : "text-muted-foreground")}
          >
            {errorMessage || helperText}
          </p>
        )}
      </div>
    )
  },
)

InputField.displayName = "InputField"

export { InputField }
