/**
 * Inline logo (mark + wordmark). The wordmark is real text set in Poppins so
 * it stays crisp and accessible. Standalone files live in /public/brand.
 */
export function LogoMark({ className = "size-10", variant = "color" }: { className?: string; variant?: "color" | "white" }) {
  const drop = variant === "white" ? "#FFFFFF" : "#0B3C5D";
  const shine = variant === "white" ? "#0B3C5D" : "#FFFFFF";
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <path d="M30 6C30 6 8 29 8 44a22 22 0 0 0 44 0C52 29 30 6 30 6Z" fill={drop} />
      <path d="M16 47q7-7 14 0t14 0" fill="none" stroke="#1FB6C1" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M21 32q-3.5 5-3.8 10.5" fill="none" stroke={shine} strokeWidth="3.2" strokeLinecap="round" opacity={variant === "white" ? 0.55 : 0.9} />
      <path d="M52 7l2.2 6.3 6.3 2.2-6.3 2.2L52 24l-2.2-6.3-6.3-2.2 6.3-2.2Z" fill="#1FB6C1" />
    </svg>
  );
}

export function Logo({ variant = "color" }: { variant?: "color" | "white" }) {
  const isWhite = variant === "white";
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark variant={variant} className="size-10 shrink-0 sm:size-11" />
      <span className="flex flex-col leading-none">
        <span className={`font-heading text-lg font-bold tracking-wide sm:text-xl ${isWhite ? "text-white" : "text-navy"}`}>
          INTER CLEAN
        </span>
        <span className={`font-heading text-[0.68rem] font-semibold tracking-[0.42em] sm:text-xs ${isWhite ? "text-aqua-300" : "text-aqua-700"}`}>
          SERVICES
        </span>
      </span>
    </span>
  );
}
