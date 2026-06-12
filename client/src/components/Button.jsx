import { Loader2 } from "lucide-react";
import { cn } from "../utils/cn.js";

export function Button({ children, className, variant = "primary", loading = false, ...props }) {
  const variants = {
    primary: "bg-ink text-white hover:bg-fern",
    secondary: "bg-white text-ink border border-stone-200 hover:border-fern",
    ghost: "bg-transparent text-ink hover:bg-white",
    danger: "bg-coral text-white hover:bg-ink"
  };

  return (
    <button
      className={cn(
        "inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        className
      )}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading && <Loader2 size={16} className="animate-spin" />}
      {children}
    </button>
  );
}
