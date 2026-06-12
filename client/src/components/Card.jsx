import { cn } from "../utils/cn.js";

export function Card({ children, className }) {
  return <section className={cn("rounded-lg border border-stone-200 bg-white p-5 shadow-soft", className)}>{children}</section>;
}
