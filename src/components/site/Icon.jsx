import { cn } from "@/lib/utils";

/** Material Symbols Outlined icon (font loaded in __root head). */
export function Icon({ name, className }) {
  return (
    <span aria-hidden="true" className={cn("material-symbols-outlined", className)}>
      {name}
    </span>
  );
}
