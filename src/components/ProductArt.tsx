import type { JSX } from "react";

/**
 * Product artwork: one small isometric scene per product, showing its own job
 * with the input on the left and the Revit result on the right. They are
 * illustrations of the process, not screenshots of real projects.
 */
const C = "#1e4f8a";
const B = "#2f6db5";
const INK = "#0f1722";

type Pt = [number, number];
type Proj = (x: number, y: number, z: number) => Pt;

/** Isometric projection: x runs right and down, y runs left and down, z is up. */
const iso =
  (ox: number, oy: number, s: number): Proj =>
  (x, y, z) => [ox + (x - y) * 0.866 * s, oy + (x + y) * 0.5 * s - z * s];

const pts = (a: Pt[]) => a.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");

/** Rough deterministic noise, so server and client render the same dots. */
function rnd(i: number) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

type Tone = { t: string; l: string; r: string };
const TONE = {
  wall: { t: "#ffffff", l: "#edf0f4", r: "#d9dfe7" },
  slab: { t: "#e9f0f9", l: "#d0def0", r: "#bcd0e8" },
  column: { t: "#cfdef0", l: "#a4bfdf", r: "#84a6cf" },
  duct: { t: "#f6dcb8", l: "#e8bb8a", r: "#d6a06c" },
  white: { t: "#ffffff", l: "#f1f3f6", r: "#e0e5ec" },
  wood: { t: "#ecd0aa", l: "#d3aa78", r: "#bd9462" },
  paper: { t: "#ffffff", l: "#eef1f5", r: "#e2e7ee" },
  glass: { t: "#cfe6fb", l: "#a9d0f3", r: "#8fc0ec" },
} satisfies Record<string, Tone>;

type BoxSpec = {
  x0: number; y0: number; z0: number;
  x1: number; y1: number; z1: number;
  c: Tone;
  stroke?: string;
  sw?: number;
  op?: number;
};

/** Boxes are drawn far to near, which is enough for axis aligned scenes. */
function Boxes({ p, list }: { p: Proj; list: BoxSpec[] }) {
  const sorted = [...list].sort(
    (a, b) =>
      Number(a.z1 > 0.001) - Number(b.z1 > 0.001) ||
      a.x1 + a.y1 - (b.x1 + b.y1) ||
      a.z0 - b.z0,
  );
  return (
    <>
      {sorted.map((b, i) => {
        const st = b.stroke ?? C;
        const sw = b.sw ?? 0.7;
        const op = b.op ?? 1;
        return (
          <g key={i} strokeLinejoin="round" opacity={op}>
            <polygon
              points={pts([p(b.x0, b.y1, b.z0), p(b.x1, b.y1, b.z0), p(b.x1, b.y1, b.z1), p(b.x0, b.y1, b.z1)])}
              fill={b.c.l} stroke={st} strokeWidth={sw}
            />
            <polygon
              points={pts([p(b.x1, b.y0, b.z0), p(b.x1, b.y1, b.z0), p(b.x1, b.y1, b.z1), p(b.x1, b.y0, b.z1)])}
              fill={b.c.r} stroke={st} strokeWidth={sw}
            />
            <polygon
              points={pts([p(b.x0, b.y0, b.z1), p(b.x1, b.y0, b.z1), p(b.x1, b.y1, b.z1), p(b.x0, b.y1, b.z1)])}
              fill={b.c.t} stroke={st} strokeWidth={sw}
            />
          </g>
        );
      })}
    </>
  );
}

function Line({ p, a, b, dash, color = INK, w = 1, op = 1 }: { p: Proj; a: [number, number, number]; b: [number, number, number]; dash?: string; color?: string; w?: number; op?: number }) {
  const A = p(...a);
  const Bp = p(...b);
  return <line x1={A[0]} y1={A[1]} x2={Bp[0]} y2={Bp[1]} stroke={color} strokeWidth={w} strokeDasharray={dash} strokeOpacity={op} strokeLinecap="round" />;
}

function Poly({ p, path, close, dash, color = INK, w = 1, op = 1, fill = "none" }: { p: Proj; path: [number, number, number][]; close?: boolean; dash?: string; color?: string; w?: number; op?: number; fill?: string }) {
  const pp = path.map((q) => p(...q));
  return close ? (
    <polygon points={pts(pp)} fill={fill} stroke={color} strokeWidth={w} strokeDasharray={dash} strokeOpacity={op} strokeLinejoin="round" />
  ) : (
    <polyline points={pts(pp)} fill="none" stroke={color} strokeWidth={w} strokeDasharray={dash} strokeOpacity={op} strokeLinecap="round" strokeLinejoin="round" />
  );
}

/** A soft ground shadow under a scene. */
function Shadow({ p, w, d }: { p: Proj; w: number; d: number }) {
  const a = p(-0.4, -0.4, -0.3);
  const b = p(w + 0.4, -0.4, -0.3);
  const c = p(w + 0.4, d + 0.4, -0.3);
  const e = p(-0.4, d + 0.4, -0.3);
  const sh = pts([a, b, c, e].map((q) => [q[0] + 3, q[1] + 6] as Pt));
  return <polygon points={sh} fill={INK} fillOpacity="0.09" />;
}

function Arrow({ x = 150, y = 150 }: { x?: number; y?: number }) {
  return (
    <g stroke={INK} strokeOpacity="0.5" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x - 8} ${y}h16M${x + 3} ${y - 5.5}l5.5 5.5l-5.5 5.5`} />
    </g>
  );
}

/** A flat sheet of paper lying on the ground, with room for linework. */
function sheet(w: number, d: number): BoxSpec {
  return { x0: 0, y0: 0, z0: -0.06, x1: w, y1: d, z1: 0, c: TONE.paper, stroke: "#aeb7c3", sw: 0.8 };
}

/** The little 2 storey house shell used by several scenes. */
function room(w: number, d: number, h: number, cut = 0.9): BoxSpec[] {
  const t = 0.22;
  return [
    { x0: -0.1, y0: -0.1, z0: -0.3, x1: w + 0.1, y1: d + 0.1, z1: 0, c: TONE.slab },
    { x0: 0, y0: 0, z0: 0, x1: w, y1: t, z1: h, c: TONE.wall },
    { x0: 0, y0: 0, z0: 0, x1: t, y1: d, z1: h, c: TONE.wall },
    { x0: 0, y0: d - t, z0: 0, x1: w, y1: d, z1: cut, c: TONE.wall },
    { x0: w - t, y0: 0, z0: 0, x1: w, y1: d, z1: cut, c: TONE.wall },
  ];
}

function Sketch() {
  const L = iso(76, 130, 13.5);
  const R = iso(222, 130, 13.5);
  const shell = room(5, 5, 2.2);
  const parts: BoxSpec[] = [
    { x0: 2.5, y0: 0, z0: 0, x1: 2.72, y1: 2.9, z1: 2.2, c: TONE.wall },
    { x0: 0, y0: 2.7, z0: 0, x1: 2.72, y1: 2.92, z1: 2.2, c: TONE.wall },
    // Window pane in the back wall.
    { x0: 0.9, y0: 0.22, z0: 0.8, x1: 2.1, y1: 0.28, z1: 1.7, c: TONE.glass, stroke: B, op: 0.9 },
    // A door leaf in the cut front wall.
    { x0: 2.0, y0: 4.78, z0: 0, x1: 2.9, y1: 4.84, z1: 0.9, c: TONE.column },
  ];
  return (
    <>
      <Shadow p={R} w={5} d={5} />
      <Boxes p={R} list={[...shell, ...parts]} />
      <Boxes p={L} list={[sheet(5, 4.6)]} />
      {/* Hand drawn plan on the sheet, with a wobble. */}
      <g>
        <Poly p={L} path={[[0.4, 0.3, 0], [2.4, 0.2, 0], [4.7, 0.4, 0], [4.6, 2.4, 0], [4.7, 4.3, 0], [2.3, 4.2, 0], [0.3, 4.3, 0], [0.4, 2.2, 0], [0.4, 0.3, 0]]} dash="3 2" color={INK} w={1.2} op={0.6} />
        <Poly p={L} path={[[2.5, 0.3, 0], [2.6, 1.6, 0], [2.5, 2.8, 0], [0.5, 2.7, 0]]} dash="3 2" color={INK} w={1.1} op={0.55} />
        <Poly p={L} path={[[3.1, 4.2, 0], [3.4, 3.7, 0], [3.9, 3.7, 0], [4.1, 4.2, 0]]} color={INK} w={1} op={0.5} />
      </g>
      {/* A pencil resting on the sheet. */}
      <g strokeLinecap="round">
        <line x1="128" y1="168" x2="160" y2="186" stroke="#f2b84b" strokeWidth="5" />
        <line x1="160" y1="186" x2="167" y2="190" stroke={INK} strokeWidth="5" />
        <line x1="128" y1="168" x2="124" y2="166" stroke="#e8b27a" strokeWidth="5" />
      </g>
      <Arrow x={152} y={150} />
    </>
  );
}

function Dwg() {
  const L = iso(80, 132, 13);
  const R = iso(200, 140, 13);
  const slab: BoxSpec = { x0: -0.1, y0: -0.1, z0: -0.3, x1: 6.1, y1: 4.1, z1: 0, c: TONE.slab };
  const cols: BoxSpec[] = [];
  for (const x of [0, 2.85, 5.7])
    for (const y of [0, 3.7]) cols.push({ x0: x, y0: y, z0: 0, x1: x + 0.3, y1: y + 0.3, z1: 2.5, c: TONE.column });
  const walls: BoxSpec[] = [
    { x0: 0.3, y0: 0, z0: 0, x1: 5.7, y1: 0.2, z1: 2.5, c: TONE.wall },
    { x0: 0, y0: 0.3, z0: 0, x1: 0.2, y1: 3.7, z1: 2.5, c: TONE.wall },
    { x0: 3.0, y0: 0.2, z0: 0, x1: 3.2, y1: 2.4, z1: 2.5, c: TONE.wall },
    { x0: 0.3, y0: 3.8, z0: 0, x1: 5.7, y1: 4.0, z1: 0.8, c: TONE.wall },
    { x0: 5.8, y0: 0.3, z0: 0, x1: 6.0, y1: 3.7, z1: 0.8, c: TONE.wall },
  ];
  const bubbles: [number, string][] = [[0.15, "A"], [3.0, "B"], [5.85, "C"]];
  return (
    <>
      {/* Grid lines and bubbles on the ground. */}
      {bubbles.map(([x, n]) => {
        const top = R(x, -1.3, 0);
        return (
          <g key={n}>
            <Line p={R} a={[x, -1.0, 0]} b={[x, 4.6, 0]} dash="4 3" color={B} w={0.9} op={0.6} />
            <circle cx={top[0]} cy={top[1] - 7} r="7.5" fill="#fff" stroke={B} strokeWidth="1" />
            <text x={top[0]} y={top[1] - 4} fontSize="8.5" textAnchor="middle" fill={B} className="font-mono">{n}</text>
          </g>
        );
      })}
      <Shadow p={R} w={6} d={4} />
      <Boxes p={R} list={[slab, ...walls, ...cols]} />
      {/* The source DWG: thin double line linework on a sheet. */}
      <Boxes p={L} list={[sheet(5, 4.6)]} />
      <g>
        <Poly p={L} path={[[0.3, 0.3, 0], [4.7, 0.3, 0], [4.7, 4.3, 0], [0.3, 4.3, 0]]} close color={INK} w={0.9} op={0.7} />
        <Poly p={L} path={[[0.55, 0.55, 0], [4.45, 0.55, 0], [4.45, 4.05, 0], [0.55, 4.05, 0]]} close color={INK} w={0.9} op={0.7} />
        <Poly p={L} path={[[2.5, 0.55, 0], [2.5, 2.6, 0], [4.45, 2.6, 0]]} color={INK} w={0.9} op={0.7} />
        <Poly p={L} path={[[2.35, 0.55, 0], [2.35, 2.75, 0], [4.45, 2.75, 0]]} color={INK} w={0.9} op={0.7} />
      </g>
      <text x="40" y="224" fontSize="8.5" fill={INK} fillOpacity="0.55" className="font-mono">A-WALL  A-COLS</text>
      <Arrow x={150} y={150} />
    </>
  );
}

function Hvac({ label = "ASHRAE 62.1 · RTS" }: { label?: string | null } = {}) {
  const p = iso(130, 124, 15);
  const shell = room(6, 4, 2.7, 0).slice(0, 3);
  const duct = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number): BoxSpec => ({ x0, y0, z0, x1, y1, z1, c: TONE.duct, stroke: "#a8622a", sw: 0.8 });
  const diffuser = (cx: number, cy: number): BoxSpec => ({ x0: cx - 0.32, y0: cy - 0.32, z0: 1.55, x1: cx + 0.32, y1: cy + 0.32, z1: 1.68, c: TONE.white, stroke: B, sw: 0.8 });
  const list: BoxSpec[] = [
    ...shell,
    // AHU outside the room, on the right.
    { x0: 6.2, y0: 0.5, z0: 0, x1: 7.5, y1: 2.1, z1: 2.5, c: { t: "#4a7db6", l: "#2c5b94", r: "#1f4678" }, stroke: "#173a66", sw: 0.9 },
    duct(0.4, 1.0, 1.7, 6.2, 1.5, 2.2),
    duct(1.4, 1.5, 1.8, 1.8, 3.3, 2.15),
    duct(3.0, 1.5, 1.8, 3.4, 3.3, 2.15),
    duct(4.5, 1.5, 1.8, 4.9, 3.3, 2.15),
    diffuser(1.6, 3.45),
    diffuser(3.2, 3.45),
    diffuser(4.7, 3.45),
    diffuser(1.6, 0.55),
    diffuser(3.2, 0.55),
  ];
  const slabBox = shell[0];
  return (
    <>
      <Shadow p={p} w={6} d={4} />
      <Boxes p={p} list={[slabBox, ...shell.slice(1), ...list.slice(3)]} />
      {/* Airflow chevrons along the main duct. */}
      {[1.2, 2.6, 4.0, 5.2].map((x) => {
        const a = p(x, 1.25, 2.28);
        return <path key={x} d={`M${a[0] - 3} ${a[1] - 2}l4 2l-4 2`} stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />;
      })}
      {label && (
        <text x="36" y="228" fontSize="8.5" fill={B} className="font-mono">{label}</text>
      )}
    </>
  );
}

/**
 * The HVAC model under review: the same scene, with issue pins on the
 * elements that failed a check and a short issue list beside it.
 */
function HvacQa() {
  const p = iso(130, 124, 15);
  const pins: [number, number, number][] = [
    [3.2, 3.45, 1.7],
    [4.7, 1.25, 2.3],
    [6.8, 1.3, 2.6],
  ];
  return (
    <>
      <Hvac label={null} />
      {pins.map(([x, y, z], i) => {
        const [sx, sy] = p(x, y, z);
        return (
          <g key={i}>
            <line x1={sx} y1={sy} x2={sx} y2={sy - 14} stroke={C} strokeWidth="1" />
            <circle cx={sx} cy={sy - 19} r="6" fill="#fff" stroke={C} strokeWidth="1.2" />
            <text x={sx} y={sy - 16.2} fontSize="8" textAnchor="middle" fill={C} className="font-mono">{i + 1}</text>
          </g>
        );
      })}
      <g transform="translate(206 76)">
        <rect width="78" height="52" rx="6" fill="#fff" stroke={INK} strokeOpacity="0.12" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(8 ${10 + i * 14})`}>
            <circle cx="3" cy="0" r="3" fill="none" stroke={C} strokeWidth="1" />
            <rect x="11" y="-2" width={i === 1 ? 40 : 52} height="4" rx="2" fill={INK} fillOpacity="0.14" />
          </g>
        ))}
      </g>
      <text x="36" y="228" fontSize="8.5" fill={C} className="font-mono">3 issues · by element</text>
    </>
  );
}

/** Dots on the faces of a building, as a laser scan would leave them. */
function scanDots(boxes: BoxSpec[], p: Proj) {
  const out: { x: number; y: number; k: number }[] = [];
  let n = 0;
  for (const b of boxes) {
    const area = (b.y1 - b.y0 + b.x1 - b.x0) * (b.z1 - b.z0);
    const count = Math.min(70, Math.round(area * 5));
    for (let i = 0; i < count; i++) {
      n++;
      const r1 = rnd(n);
      const r2 = rnd(n + 4000);
      const onLeft = rnd(n + 9000) > 0.5;
      const x = onLeft ? b.x0 + (b.x1 - b.x0) * r1 : b.x1;
      const y = onLeft ? b.y1 : b.y0 + (b.y1 - b.y0) * r1;
      const z = b.z0 + (b.z1 - b.z0) * r2;
      const [sx, sy] = p(x, y, z);
      out.push({ x: sx + (rnd(n + 77) - 0.5) * 2.2, y: sy + (rnd(n + 88) - 0.5) * 2.2, k: z });
    }
  }
  return out;
}

function Scan() {
  const L = iso(76, 128, 13.5);
  const R = iso(222, 128, 13.5);
  const t = 0.25;
  const h = 2.2;
  const shell: BoxSpec[] = [
    { x0: -0.1, y0: -0.1, z0: -0.3, x1: 5.1, y1: 5.1, z1: 0, c: TONE.slab },
    { x0: 0, y0: 0, z0: 0, x1: 5, y1: t, z1: h, c: TONE.wall },
    { x0: 0, y0: 0, z0: 0, x1: t, y1: 5, z1: h, c: TONE.wall },
    { x0: 5 - t, y0: 0, z0: 0, x1: 5, y1: 2.5, z1: h, c: TONE.wall },
    { x0: 3, y0: 2.5 - t, z0: 0, x1: 5, y1: 2.5, z1: h, c: TONE.wall },
    { x0: 3 - t, y0: 2.5 - t, z0: 0, x1: 3, y1: 5, z1: h, c: TONE.wall },
    { x0: 0, y0: 5 - t, z0: 0, x1: 3, y1: 5, z1: h, c: TONE.wall },
    { x0: 1.2, y0: t, z0: 0.8, x1: 2.4, y1: t + 0.06, z1: 1.7, c: TONE.glass, stroke: B },
  ];
  const dots = scanDots(shell.slice(1, 7), L);
  return (
    <>
      <Shadow p={R} w={5} d={5} />
      <Boxes p={R} list={shell} />
      <g>
        {dots.map((d, i) => (
          <circle key={i} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r="1.15" fill={d.k > 1.2 ? "#1f63a8" : "#4b8fd1"} fillOpacity={0.45 + rnd(i + 5) * 0.5} />
        ))}
      </g>
      <Arrow x={152} y={150} />
    </>
  );
}

function Family() {
  const p = iso(206, 150, 14);
  const top: BoxSpec = { x0: 0, y0: 0, z0: 1.6, x1: 4, y1: 2.4, z1: 1.85, c: TONE.wood, stroke: "#8a5a2b" };
  const legs: BoxSpec[] = [];
  for (const [x, y] of [[0.15, 0.15], [3.65, 0.15], [0.15, 2.05], [3.65, 2.05]])
    legs.push({ x0: x, y0: y, z0: 0, x1: x + 0.2, y1: y + 0.2, z1: 1.6, c: TONE.wood, stroke: "#8a5a2b" });
  const h1 = p(4, 0, 1.85);
  const h2 = p(0, 2.4, 1.85);
  const dimA = p(-0.7, 2.4, 0);
  const dimB = p(-0.7, 2.4, 1.85);
  const wa = p(0, 3.2, 0);
  const wb = p(4, 3.2, 0);
  return (
    <>
      <Shadow p={p} w={4} d={2.4} />
      <Boxes p={p} list={[...legs, top]} />
      {/* Dimension lines and parameter handles. */}
      <g stroke={B} strokeWidth="1" fill="none" strokeLinecap="round">
        <path d={`M${dimA[0]} ${dimA[1]}L${dimB[0]} ${dimB[1]}M${dimA[0] - 3} ${dimA[1]}h6M${dimB[0] - 3} ${dimB[1]}h6`} />
        <path d={`M${wa[0]} ${wa[1]}L${wb[0]} ${wb[1]}`} />
        <path d={`M${wa[0] - 2.5} ${wa[1] + 3}l5 -6M${wb[0] - 2.5} ${wb[1] + 3}l5 -6`} />
      </g>
      <g fill="#fff" stroke={B} strokeWidth="1.3">
        <circle cx={h1[0]} cy={h1[1]} r="3.5" />
        <circle cx={h2[0]} cy={h2[1]} r="3.5" />
      </g>
      <text x="246" y="226" fontSize="9" fill={B} textAnchor="end" className="font-mono">.rfa</text>

      {/* The source photo of the object. */}
      <defs>
        <linearGradient id="photo-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f6f9" />
          <stop offset="1" stopColor="#dfe4ea" />
        </linearGradient>
        <linearGradient id="photo-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efd5b0" />
          <stop offset="1" stopColor="#cfa571" />
        </linearGradient>
      </defs>
      <rect x="28" y="84" width="104" height="124" rx="9" fill="#fff" stroke="#aeb7c3" strokeWidth="1.2" />
      <rect x="33" y="89" width="94" height="106" rx="5" fill="url(#photo-wall)" />
      <rect x="33" y="165" width="94" height="30" fill="#cfd6df" />
      <ellipse cx="80" cy="180" rx="38" ry="5" fill={INK} fillOpacity="0.14" />
      <rect x="48" y="125" width="64" height="9" rx="1.5" fill="url(#photo-wood)" stroke="#8a5a2b" strokeWidth="0.8" />
      <rect x="52" y="134" width="6" height="45" fill="#c79c66" stroke="#8a5a2b" strokeWidth="0.7" />
      <rect x="102" y="134" width="6" height="45" fill="#b98c57" stroke="#8a5a2b" strokeWidth="0.7" />
      <rect x="64" y="95" width="34" height="22" rx="2" fill="#fff" stroke="#c4cbd5" />
      <rect x="28" y="200" width="104" height="8" fill="none" />
      <Arrow x={150} y={146} />
    </>
  );
}

function Module() {
  const L = iso(96, 122, 13);
  const R = iso(228, 128, 11);
  const h = 2.5;
  const base = room(6, 4, h, 0.01).slice(0, 3);
  const part = (x: number): BoxSpec => ({ x0: x, y0: 0.22, z0: 0, x1: x + 0.1, y1: 2.3, z1: 1.9, c: TONE.wall });
  const wc = (cx: number): BoxSpec[] => [
    { x0: cx - 0.3, y0: 0.22, z0: 0, x1: cx + 0.3, y1: 0.55, z1: 1.0, c: TONE.white, stroke: INK, sw: 0.6 },
    { x0: cx - 0.3, y0: 0.55, z0: 0, x1: cx + 0.3, y1: 1.3, z1: 0.5, c: TONE.white, stroke: INK, sw: 0.6 },
    { x0: cx - 0.27, y0: 0.6, z0: 0.5, x1: cx + 0.27, y1: 1.25, z1: 0.56, c: { t: "#dde3ea", l: "#cbd3dc", r: "#bcc5cf" }, stroke: INK, sw: 0.5 },
  ];
  const vanity: BoxSpec[] = [
    { x0: 1.0, y0: 3.3, z0: 0, x1: 5.2, y1: 3.8, z1: 0.9, c: TONE.wood, stroke: "#8a5a2b" },
    ...[1.6, 3.1, 4.6].map((cx): BoxSpec => ({ x0: cx - 0.3, y0: 3.4, z0: 0.9, x1: cx + 0.3, y1: 3.7, z1: 0.96, c: TONE.glass, stroke: B })),
  ];
  const list: BoxSpec[] = [
    ...base,
    part(2),
    part(4),
    ...[1.0, 3.0, 4.9].flatMap(wc),
    ...vanity,
  ];
  const shadow = <Shadow p={L} w={6} d={4} />;
  return (
    <>
      {shadow}
      <Boxes p={L} list={list} />
      {/* The sheet that comes with the module. */}
      <Boxes p={R} list={[sheet(3.6, 4.6)]} />
      <g>
        <Poly p={R} path={[[0.3, 0.3, 0], [3.3, 0.3, 0], [3.3, 3.2, 0], [0.3, 3.2, 0]]} close color={C} w={1.2} op={0.9} />
        <Poly p={R} path={[[1.3, 0.3, 0], [1.3, 1.6, 0]]} color={C} w={1.2} />
        <Poly p={R} path={[[2.3, 0.3, 0], [2.3, 1.6, 0]]} color={C} w={1.2} />
        <Poly p={R} path={[[0.3, 3.7, 0], [3.3, 3.7, 0], [3.3, 4.3, 0], [0.3, 4.3, 0]]} close color={INK} w={0.9} op={0.5} />
      </g>
      <Arrow x={168} y={148} />
    </>
  );
}

const art: Record<string, () => JSX.Element> = {
  "sketch-to-bim": Sketch,
  "dwg-to-revit": Dwg,
  "hvac-builder": Hvac,
  "hvac-qa-qc": HvacQa,
  "scan-to-bim": Scan,
  "family-generator": Family,
  "module-automation": Module,
};

export default function ProductArt({
  slug,
  tall = false,
  cover = false,
}: {
  slug: string;
  /** Fill a roughly square card: the finished model is enlarged and the left edge cropped. */
  cover?: boolean;
  /** Portrait framing for the tall fan cards: the drawing is enlarged and sits in the upper part. */
  tall?: boolean;
}) {
  const Drawing = art[slug] ?? Sketch;
  const h = tall ? 400 : 240;
  return (
    <svg
      viewBox={tall ? `0 0 300 ${h}` : cover ? "112 84 168 140" : "0 58 300 182"}
      aria-hidden
      className="absolute inset-0 size-full"
      preserveAspectRatio={tall || cover ? "xMidYMid slice" : "xMidYMax meet"}
    >
      <defs>
        <linearGradient id={`art-bg-${h}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e8eef6" />
        </linearGradient>
        <pattern id="art-grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M30 0H0V30" fill="none" stroke={INK} strokeOpacity="0.06" />
        </pattern>
      </defs>
      <rect width="300" height={h} fill={`url(#art-bg-${h})`} />
      <rect width="300" height={h} fill="url(#art-grid)" />
      {tall ? (
        <g transform="translate(-22 -22) scale(1.15)">
          <Drawing />
        </g>
      ) : (
        <Drawing />
      )}
    </svg>
  );
}
