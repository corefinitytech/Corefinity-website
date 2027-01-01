/**
 * A floor plan that drafts itself once, in the order a drawing is set out:
 * grid, walls, partitions, openings, dimensions, then the rooms fill in as
 * the plan becomes a model. It is the About page's one idea: our work starts
 * from your drawings.
 *
 * Pure SVG and CSS. Every stroke uses pathLength="1", so one keyframe draws
 * any line regardless of its real length. The stage delay is a CSS variable.
 * Inside a `data-reveal` element it waits until it is scrolled into view.
 * With reduced motion, or no animation support, the finished plan shows.
 */

const GRID = "#86c5ea";
const WALL = "#0d2b4e";
const DOOR = "#c93a26";
const DIM = "#4a5565";

function Stage({
  at,
  children,
}: {
  /** Seconds after the drawing starts at which this layer starts drafting. */
  at: number;
  children: React.ReactNode;
}) {
  return (
    <g className="plan-stage" style={{ "--d": `${at}s` } as React.CSSProperties}>
      {children}
    </g>
  );
}

export default function PlanDrawing({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 410"
      aria-hidden
      className={`plan-drawing h-auto w-full ${className}`}
      fill="none"
      strokeLinecap="square"
    >
      {/* Rooms, last: the plan turning into a model. */}
      <g className="plan-fade" style={{ "--d": "3s" } as React.CSSProperties}>
        <rect x="68" y="78" width="179" height="264" fill="#dde9f6" fillOpacity="0.55" />
        <rect x="253" y="78" width="199" height="139" fill="#e3eef8" fillOpacity="0.7" />
        <rect x="253" y="223" width="199" height="119" fill="#eceff3" />
        <g fill={DIM} fontSize="11" letterSpacing="0.04em" className="font-mono">
          <text x="157" y="214" textAnchor="middle">Studio</text>
          <text x="352" y="152" textAnchor="middle">Meeting</text>
          <text x="352" y="287" textAnchor="middle">Store</text>
        </g>
      </g>

      {/* Structural grid and its bubbles. */}
      <Stage at={0}>
        <g stroke={GRID} strokeWidth="1">
          {[64, 250, 456].map((x) => (
            <path key={`v${x}`} d={`M${x} 40 V392`} pathLength={1} />
          ))}
          {[74, 220, 346].map((y) => (
            <path key={`h${y}`} d={`M40 ${y} H496`} pathLength={1} />
          ))}
          {[64, 250, 456].map((x) => (
            <circle key={`c${x}`} cx={x} cy="26" r="11" pathLength={1} />
          ))}
          {[74, 220, 346].map((y) => (
            <circle key={`r${y}`} cx="26" cy={y} r="11" pathLength={1} />
          ))}
        </g>
      </Stage>
      <g
        className="plan-fade font-mono"
        style={{ "--d": "0.6s" } as React.CSSProperties}
        fill="#1f63a8"
        fontSize="11"
        textAnchor="middle"
      >
        {["A", "B", "C"].map((l, i) => (
          <text key={l} x={[64, 250, 456][i]} y="30">
            {l}
          </text>
        ))}
        {["1", "2", "3"].map((l, i) => (
          <text key={l} x="26" y={[78, 224, 350][i]}>
            {l}
          </text>
        ))}
      </g>

      {/* External walls, with gaps left for the openings. */}
      <Stage at={0.5}>
        <g stroke={WALL} strokeWidth="1.6">
          <path pathLength={1} d="M120 70 H60 V160 M60 230 V350 H120 M160 350 H300 M380 350 H460 V70 H390 M320 70 H190" />
          <path pathLength={1} d="M120 78 H68 V160 M68 230 V342 H120 M160 342 H300 M380 342 H452 V78 H390 M320 78 H190" />
          <path pathLength={1} d="M120 70 V78 M190 70 V78 M320 70 V78 M390 70 V78 M120 342 V350 M160 342 V350 M300 342 V350 M380 342 V350 M60 160 H68 M60 230 H68" />
        </g>
      </Stage>

      {/* Partitions. */}
      <Stage at={1.3}>
        <g stroke={WALL} strokeWidth="1.3">
          <path pathLength={1} d="M247 78 V200 M253 78 V200 M247 240 V342 M253 240 V342 M247 200 H253 M247 240 H253" />
          <path pathLength={1} d="M253 217 H330 M253 223 H330 M370 217 H452 M370 223 H452 M330 217 V223 M370 217 V223" />
        </g>
      </Stage>

      {/* Windows. */}
      <Stage at={1.9}>
        <g stroke="#1f63a8" strokeWidth="1">
          <path pathLength={1} d="M120 73 H190 M120 75.5 H190 M320 73 H390 M320 75.5 H390" />
          <path pathLength={1} d="M300 345 H380 M300 347.5 H380 M63 160 V230 M65.5 160 V230" />
        </g>
      </Stage>

      {/* Doors: leaf and swing. */}
      <Stage at={2.3}>
        <g stroke={DOOR} strokeWidth="1.2">
          <path pathLength={1} d="M253 200 H293 M293 200 A40 40 0 0 1 253 240" />
          <path pathLength={1} d="M330 223 V263 M330 263 A40 40 0 0 0 370 223" />
          <path pathLength={1} d="M120 342 V302 M120 302 A40 40 0 0 1 160 342" />
        </g>
      </Stage>

      {/* Dimension string along the bottom. */}
      <Stage at={2.7}>
        <g stroke={DIM} strokeWidth="1">
          <path pathLength={1} d="M64 386 H456 M60 390 L68 382 M246 390 L254 382 M452 390 L460 382" />
        </g>
      </Stage>
      <g
        className="plan-fade"
        style={{ "--d": "3.1s" } as React.CSSProperties}
        fill={DIM}
        fontSize="11"
        textAnchor="middle"
      >
        <text x="157" y="380" className="font-mono">5 600</text>
        <text x="353" y="380" className="font-mono">6 000</text>
      </g>
    </svg>
  );
}
