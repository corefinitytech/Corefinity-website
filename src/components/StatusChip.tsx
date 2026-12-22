import { statusLabel, type ProductStatus } from "@/lib/products";

/**
 * A product's readiness, always as words. The dot is decoration; the label
 * carries the meaning, so it reads the same without colour.
 */
const tone: Record<ProductStatus, { dot: string; text: string }> = {
  available: { dot: "bg-[#2f9d6a]", text: "text-ink" },
  "assisted-service": { dot: "bg-accent", text: "text-ink" },
  "pilot-available": { dot: "bg-copper", text: "text-ink" },
  "private-beta": { dot: "bg-copper", text: "text-ink" },
  "in-development": { dot: "bg-graphite", text: "text-graphite" },
};

export default function StatusChip({
  status,
  className = "",
}: {
  status: ProductStatus;
  className?: string;
}) {
  const t = tone[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-white/85 px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.06em] ${t.text} ${className}`}
    >
      <span aria-hidden className={`size-1.5 rounded-full ${t.dot}`} />
      <span className="sr-only">Status: </span>
      {statusLabel[status]}
    </span>
  );
}
