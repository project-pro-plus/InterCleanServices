import { criStatement } from "@/content/chemicals";
import { Icon } from "./Icon";

/** Highlighted Carpet and Rug Institute (CRI) statement; works on light and navy backgrounds. */
export function CriNote({ className = "" }: { className?: string }) {
  return (
    <p className={`flex items-start gap-4 rounded-2xl border border-line border-l-4 border-l-aqua-700 bg-white p-5 text-left text-body shadow-card ${className}`}>
      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-aqua-100 text-aqua-700">
        <Icon name="shield" className="size-6" />
      </span>
      <span className="font-medium leading-relaxed">{criStatement}</span>
    </p>
  );
}
