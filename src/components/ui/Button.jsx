import { cn } from "../../utils/cn";

const variants = {
  primary: "btn-primary text-on-primary",
  ghost: "btn-ghost",
  outline: "border border-outline-variant/30 hover:border-primary text-on-surface-variant hover:text-on-surface transition-all font-label text-xs uppercase tracking-widest",
  danger: "bg-error-container text-on-error-container hover:brightness-110 font-headline uppercase tracking-widest px-6 py-2",
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  disabled = false,
  type = "button",
  onClick,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        variants[variant],
        "inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
