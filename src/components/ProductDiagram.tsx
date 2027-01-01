import type { Product } from "@/lib/products";

const BOX_W = 240;
const BOX_H = 36;
const GAP = 12;

function column(count: number, height: number) {
  const total = count * BOX_H + (count - 1) * GAP;
  const top = (height - total) / 2;
  return Array.from({ length: count }, (_, i) => top + i * (BOX_H + GAP));
}

/**
 * Input to output, drawn from the product's own data. Dashes travel along the
 * connectors once the diagram is scrolled into view, showing the direction of
 * the work. It must sit inside a Reveal. Small screens get the same content as a stacked list, since the
 * drawing would shrink its labels below readable size.
 */
export default function ProductDiagram({ product }: { product: Product }) {
  const { input, output } = product;
  const rows = Math.max(input.items.length, output.items.length);
  const height = Math.max(220, rows * (BOX_H + GAP) + 40);
  const ins = column(input.items.length, height);
  const outs = column(output.items.length, height);
  const mid = height / 2;
  const summary = `${input.items.join(", ")} go into ${product.name}, which produces ${output.items.join(", ")}.`;

  return (
      <figure data-reveal="up" className="rounded-[28px] bg-mist p-5 sm:p-8">
        <div className="hidden sm:block">
          <svg
            viewBox={`0 0 800 ${height}`}
            role="img"
            aria-label={summary}
            className="h-auto w-full"
          >
            <text x="0" y="14" className="fill-graphite font-mono" fontSize="11" letterSpacing="1.2">
              INPUT
            </text>
            <text x="800" y="14" textAnchor="end" className="fill-graphite font-mono" fontSize="11" letterSpacing="1.2">
              OUTPUT
            </text>

            {ins.map((y, i) => (
              <path
                key={`i-${input.items[i]}`}
                d={`M${BOX_W} ${y + BOX_H / 2} C ${BOX_W + 40} ${y + BOX_H / 2}, 290 ${mid}, 320 ${mid}`}
                fill="none"
                stroke="#1e4f8a"
                strokeWidth="1.4"
                className="flow-line"
                style={{ "--d": `${0.5}s` } as React.CSSProperties}
              />
            ))}
            {outs.map((y, i) => (
              <path
                key={`o-${output.items[i]}`}
                d={`M480 ${mid} C 510 ${mid}, ${560 - 40} ${y + BOX_H / 2}, 560 ${y + BOX_H / 2}`}
                fill="none"
                stroke="#1e4f8a"
                strokeWidth="1.4"
                className="flow-line"
                style={{ "--d": `${0.95}s` } as React.CSSProperties}
              />
            ))}

            {ins.map((y, i) => (
              <g key={`ib-${input.items[i]}`} className="dg-in" style={{ "--d": `${0.2 + i * 0.08}s` } as React.CSSProperties}>
                <rect x="0" y={y} width={BOX_W} height={BOX_H} rx="10" className="fill-white stroke-rule" />
                <text x="14" y={y + BOX_H / 2 + 4} fontSize="12.5" className="fill-ink">
                  {input.items[i]}
                </text>
              </g>
            ))}

            <g className="dg-core">
              <rect x="320" y={mid - 56} width="160" height="112" rx="16" className="fill-navy" />
              <rect x="326" y={mid - 50} width="148" height="100" rx="12" fill="none" stroke="#8ec1ee" strokeOpacity="0.5" />
              <text x="400" y={mid - 8} textAnchor="middle" fontSize="13" fontWeight="600" className="fill-white">
                CoreFinity
              </text>
              <text x="400" y={mid + 12} textAnchor="middle" fontSize="11" className="fill-sky font-mono">
                build and check
              </text>
              <text x="400" y={mid + 32} textAnchor="middle" fontSize="11" className="fill-white font-mono">
                engineer approves
              </text>
            </g>

            {outs.map((y, i) => (
              <g key={`ob-${output.items[i]}`} className="dg-out" style={{ "--d": `${1.1 + i * 0.08}s` } as React.CSSProperties}>
                <rect x="560" y={y} width={BOX_W} height={BOX_H} rx="10" className="fill-white stroke-royal-ink/40" />
                <text x="574" y={y + BOX_H / 2 + 4} fontSize="12.5" className="fill-ink">
                  {output.items[i]}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="grid gap-5 sm:hidden">
          <DiagramList label="Input" items={input.items} />
          <div className="rounded-2xl bg-navy px-4 py-3 text-center">
            <p className="text-[13px] font-semibold text-white">CoreFinity</p>
            <p className="mt-0.5 font-mono text-[11px] text-sky">build and check</p>
            <p className="font-mono text-[11px] text-royal">engineer approves</p>
          </div>
          <DiagramList label="Output" items={output.items} accent />
        </div>
        <figcaption className="sr-only">{summary}</figcaption>
      </figure>
  );
}

function DiagramList({
  label,
  items,
  accent = false,
}: {
  label: string;
  items: string[];
  accent?: boolean;
}) {
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-graphite">{label}</p>
      <ul className="mt-2 grid gap-2">
        {items.map((it) => (
          <li
            key={it}
            className={`rounded-xl border bg-white px-3.5 py-2.5 text-[14px] text-ink ${
              accent ? "border-royal-ink/40" : "border-rule"
            }`}
          >
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}
