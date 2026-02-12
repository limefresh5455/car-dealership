import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { cn } from "../../lib/utils";

export function FormField({
  label,
  id,
  type = "text",
  value,
  onChange,
  placeholder,
  suffix,
  className = "",
  required = false,
  error,
}) {
  return (
    <div
      className={cn(
        "flex flex-col md:flex-row md:items-start gap-2 md:gap-4",
        className
      )}
    >
      <Label
        htmlFor={id}
        className="form-label text-left md:text-right pt-2"
      >
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </Label>

      <div className="flex-1">
        <div className="flex items-center gap-2">
          <Input
            id={id}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            className={cn(
              "form-input flex-1",
              error &&
              "border-destructive focus-visible:ring-destructive"
            )}
          />

          {suffix && (
            <span className="text-muted-foreground">
              {suffix}
            </span>
          )}
        </div>

        {error && (
          <p className="mt-1 text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
