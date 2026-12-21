"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The hero model: a small building assembling itself in isometric 3D, in the
 * order a Revit model is actually put together. Levels and grids, slabs,
 * columns, walls, doors and windows, ceilings, HVAC, then a QA/QC verification sweep.
 *
 * It is drawn on a 2D canvas with a hand written projection, so it needs no
 * WebGL and costs a few kilobytes. The motion is the explanation: each layer
 * lands in the sequence the product pages describe. The loop stops when the
 * canvas is off screen, and reduced motion gets the finished model, still.
 */

type Kind =
  | "slab"
  | "column"
  | "wall"
  | "door"
  | "glass"
  | "ceiling"
  | "duct"
  | "unit";

type Box = {
  x0: number;
  y0: number;
  z0: number;
  x1: number;
  y1: number;
  z1: number;
  kind: Kind;
  layer: number;
  /** Storey index, so the floors can separate. */
  k: number;
  order: number;
};

const W = 10;
const D = 7;
const H = 3.2;
const T = 0.3;
const CX = W / 2;
const CY = D / 2;

const LAYERS = [
  "Levels and grids",
  "Slabs",
  "Columns",
  "Walls",
  "Doors and windows",
  "Ceilings",
  "HVAC",
  "QA/QC",
] as const;
/** Seconds at which each layer starts landing. */
const STARTS = [0, 0.8, 1.7, 2.6, 4.2, 5.2, 6.1, 7.7];
const END = 9.6;
const SEP = 0.5;
const DROP = 4;

type Opening = { c: number; w: number; z0: number; z1: number; door?: boolean };

function buildScene(): Box[] {
  const boxes: Box[] = [];
  let n = 0;
  const add = (b: Omit<Box, "order">) => boxes.push({ ...b, order: n++ });

  /** A wall along x or y, split around its openings. */
  function wall(
    axis: "x" | "y",
    fixed: number,
    a: number,
    b: number,
    zb: number,
    zt: number,
    t: number,
    k: number,
    openings: Opening[],
    layer = 3,
  ) {
    const box = (s0: number, s1: number, z0: number, z1: number, kind: Kind, l: number, thin = t) => {
      const h = thin / 2;
      if (axis === "x")
        add({ x0: s0, x1: s1, y0: fixed - h, y1: fixed + h, z0, z1, kind, layer: l, k });
      else add({ y0: s0, y1: s1, x0: fixed - h, x1: fixed + h, z0, z1, kind, layer: l, k });
    };
    const ops = [...openings].sort((p, q) => p.c - q.c);
    let cursor = a;
    for (const o of ops) {
      const s0 = o.c - o.w / 2;
      const s1 = o.c + o.w / 2;
      if (s0 > cursor) box(cursor, s0, zb, zt, "wall", layer);
      if (o.z0 > zb) box(s0, s1, zb, o.z0, "wall", layer);
      if (o.z1 < zt) box(s0, s1, o.z1, zt, "wall", layer);
      box(s0, s1, o.z0, o.z1, o.door ? "door" : "glass", 4, t * 0.4);
      cursor = s1;
    }
    if (cursor < b) box(cursor, b, zb, zt, "wall", layer);
  }

  for (let k = 0; k < 3; k++) {
    // Slabs: ground, first floor, roof.
    add({ x0: 0, y0: 0, z0: k * H, x1: W, y1: D, z1: k * H + T, kind: "slab", layer: 1, k });
  }

  for (let k = 0; k < 2; k++) {
    const zb = k * H + T;
    const zt = (k + 1) * H;
    for (const gx of [0, CX, W])
      for (const gy of [0, CY, D])
        add({
          x0: gx === 0 ? 0 : gx === W ? W - 0.3 : gx - 0.15,
          x1: gx === 0 ? 0.3 : gx === W ? W : gx + 0.15,
          y0: gy === 0 ? 0 : gy === D ? D - 0.3 : gy - 0.15,
          y1: gy === 0 ? 0.3 : gy === D ? D : gy + 0.15,
          z0: zb,
          z1: zt,
          kind: "column",
          layer: 2,
          k,
        });

    const win = (c: number): Opening => ({ c, w: 1.4, z0: zb + 0.9, z1: zb + 2.1 });
    const door = (c: number): Opening => ({ c, w: 1.1, z0: zb, z1: zb + 2.1, door: true });
    // Perimeter walls, with a front door on the ground floor.
    wall("x", 0.15, 0.3, W - 0.3, zb, zt, 0.3, k, k === 0 ? [win(2), door(CX), win(8)] : [win(2), win(5), win(8)]);
    wall("x", D - 0.15, 0.3, W - 0.3, zb, zt, 0.3, k, [win(2.5), win(7.5)]);
    wall("y", 0.15, 0.3, D - 0.3, zb, zt, 0.3, k, [win(3.5)]);
    wall("y", W - 0.15, 0.3, D - 0.3, zb, zt, 0.3, k, [win(2), win(5.2)]);
    // Partitions: a T of interior walls, one door.
    wall("x", CY, 0.3, CX, zb, zt, 0.15, k, [door(2.5)]);
    wall("y", CX, CY, D - 0.3, zb, zt, 0.15, k, []);
  }

  // Ceilings sit just under each storey's top.
  for (let k = 0; k < 2; k++)
    add({
      x0: 0.4,
      y0: 0.4,
      z0: (k + 1) * H - 0.14,
      x1: W - 0.4,
      y1: D - 0.4,
      z1: (k + 1) * H - 0.04,
      kind: "ceiling",
      layer: 5,
      k,
    });

  // HVAC: a main duct, two branches and terminals per storey, a riser, an AHU.
  for (let k = 0; k < 2; k++) {
    const zt = (k + 1) * H - 0.75;
    const zh = zt + 0.4;
    add({ x0: 1.2, x1: 8.6, y0: CY - 0.25, y1: CY + 0.25, z0: zt, z1: zh, kind: "duct", layer: 6, k });
    for (const bx of [2.5, 7.4]) {
      add({ x0: bx - 0.15, x1: bx + 0.15, y0: 0.9, y1: D - 0.9, z0: zt + 0.05, z1: zh - 0.05, kind: "duct", layer: 6, k });
      for (const ty of [0.9, D - 0.9])
        add({ x0: bx - 0.35, x1: bx + 0.35, y0: ty - 0.35, y1: ty + 0.35, z0: zt - 0.08, z1: zt + 0.05, kind: "unit", layer: 6, k });
    }
  }
  add({ x0: 8.3, x1: 8.7, y0: CY - 0.2, y1: CY + 0.2, z0: T + 0.3, z1: 2 * H + T, kind: "duct", layer: 6, k: 1 });
  add({ x0: 6.6, x1: 9, y0: 1.2, y1: 2.6, z0: 2 * H + T, z1: 2 * H + T + 1.1, kind: "unit", layer: 6, k: 2 });

  return boxes;
}

const SCENE = buildScene();

const STYLE: Record<Kind, { fill: string; stroke: string; w: number }> = {
  slab: { fill: "229,138,71", stroke: "168,86,31", w: 1.2 },
  column: { fill: "229,138,71", stroke: "168,86,31", w: 1 },
  wall: { fill: "15,23,34", stroke: "168,86,31", w: 0.9 },
  door: { fill: "229,138,71", stroke: "168,86,31", w: 1 },
  glass: { fill: "47,127,209", stroke: "31,99,168", w: 0.9 },
  ceiling: { fill: "229,138,71", stroke: "168,86,31", w: 0.6 },
  duct: { fill: "47,127,209", stroke: "31,99,168", w: 0.9 },
  unit: { fill: "47,127,209", stroke: "23,79,138", w: 1 },
};
const ALPHA: Record<Kind, [number, number, number]> = {
  // top, light side, dark side
  slab: [0.26, 0.14, 0.09],
  column: [0.55, 0.4, 0.3],
  wall: [0.07, 0.1, 0.16],
  door: [0.5, 0.4, 0.3],
  glass: [0.3, 0.22, 0.16],
  ceiling: [0.12, 0.07, 0.05],
  duct: [0.4, 0.3, 0.22],
  unit: [0.55, 0.42, 0.3],
};

const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);

export default function HeroBuilding() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const restartRef = useRef<() => void>(() => {});
  const segRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [reached, setReached] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const PHI = (32 * Math.PI) / 180;
    const sinP = Math.sin(PHI);
    const cosP = Math.cos(PHI);
    const BASE = (35 * Math.PI) / 180;

    let cw = 0;
    let ch = 0;
    let scale = 1;
    let ox = 0;
    let oy = 0;
    let start = performance.now();
    let raf = 0;
    let visible = true;
    let lastReached = -1;
    let lastFinished = false;
    const pointer = { x: 0, y: 0, sx: 0, sy: 0 };

    function project(x: number, y: number, z: number, th: number): [number, number, number] {
      const dx = x - CX;
      const dy = y - CY;
      const c = Math.cos(th);
      const s = Math.sin(th);
      const u = dx * c - dy * s;
      const v = dx * s + dy * c;
      return [u * scale + ox, (v * sinP - z * cosP) * scale + oy, v];
    }

    function fit() {
      const rect = wrap!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.max(1, rect.width);
      ch = Math.max(1, rect.height);
      canvas!.width = Math.round(cw * dpr);
      canvas!.height = Math.round(ch * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Measure the model at unit scale, at its widest, then fit it.
      scale = 1;
      ox = 0;
      oy = 0;
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      for (const th of [BASE - 0.14, BASE + 0.14]) {
        for (const x of [-2.2, W + 3]) {
          for (const y of [-2.2, D + 2.2]) {
            for (const z of [0, 2 * H + 1.2 + 2 * (SEP + 0.35)]) {
              const [px, py] = project(x, y, z, th);
              minX = Math.min(minX, px);
              maxX = Math.max(maxX, px);
              minY = Math.min(minY, py);
              maxY = Math.max(maxY, py);
            }
          }
        }
      }
      scale = Math.min((cw * 0.94) / (maxX - minX), (ch * 0.94) / (maxY - minY));
      ox = cw / 2 - ((minX + maxX) / 2) * scale;
      oy = ch / 2 - ((minY + maxY) / 2) * scale;
    }

    function face(pts: [number, number][], fill: string, stroke: string, lw: number) {
      ctx!.beginPath();
      ctx!.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx!.lineTo(pts[i][0], pts[i][1]);
      ctx!.closePath();
      ctx!.fillStyle = fill;
      ctx!.fill();
      ctx!.strokeStyle = stroke;
      ctx!.lineWidth = lw;
      ctx!.lineJoin = "round";
      ctx!.stroke();
    }

    function draw(t: number, th: number, sep: number) {
      ctx!.clearRect(0, 0, cw, ch);
      const sinT = Math.sin(th);
      const cosT = Math.cos(th);
      const zOf = (k: number) => k * sep;

      // Layer 0: grids on the ground and level markers.
      const gridA = easeOut((t - STARTS[0]) / 0.9);
      if (gridA > 0) {
        ctx!.save();
        ctx!.globalAlpha = gridA;
        ctx!.setLineDash([5, 6]);
        ctx!.strokeStyle = "rgba(31,99,168,0.45)";
        ctx!.lineWidth = 0.9;
        ctx!.fillStyle = "rgba(23,79,138,0.95)";
        ctx!.font = "500 10px var(--font-plex-mono), monospace";
        ctx!.textAlign = "center";
        ctx!.textBaseline = "middle";
        const gx = [0, CX, W];
        const gy = [0, CY, D];
        gx.forEach((x, i) => {
          const a = project(x, -1.8, 0, th);
          const b = project(x, D + 1.8, 0, th);
          ctx!.beginPath();
          ctx!.moveTo(a[0], a[1]);
          ctx!.lineTo(b[0], b[1]);
          ctx!.stroke();
          const lab = project(x, -2.4, 0, th);
          ctx!.setLineDash([]);
          ctx!.fillText("ABC"[i], lab[0], lab[1]);
          ctx!.setLineDash([5, 6]);
        });
        gy.forEach((y, i) => {
          const a = project(-1.8, y, 0, th);
          const b = project(W + 1.8, y, 0, th);
          ctx!.beginPath();
          ctx!.moveTo(a[0], a[1]);
          ctx!.lineTo(b[0], b[1]);
          ctx!.stroke();
          const lab = project(-2.4, y, 0, th);
          ctx!.setLineDash([]);
          ctx!.fillText(String(i + 1), lab[0], lab[1]);
          ctx!.setLineDash([5, 6]);
        });
        ctx!.restore();
      }

      // Boxes, far to near. Translucent fills hide the few ordering errors.
      const live: { b: Box; v: number; e: number }[] = [];
      for (const b of SCENE) {
        const start0 = STARTS[b.layer];
        const local = (t - start0 - (b.order % 9) * 0.045) / 0.8;
        if (local <= 0) continue;
        const e = easeOut(local);
        const dz = (1 - e) * DROP;
        const cx = (b.x0 + b.x1) / 2 - CX;
        const cy = (b.y0 + b.y1) / 2 - CY;
        const v = cx * sinT + cy * cosT;
        live.push({ b, v: v + (b.k * 0.001) + (b.z0 + dz) * 0.0001, e });
      }
      const rank = (b: Box) => (b.kind === "slab" ? 0 : 1);
      live.sort((p, q) => p.b.k - q.b.k || rank(p.b) - rank(q.b) || p.v - q.v);

      // The verification sweep rises through the model after the last layer.
      const sweepT = (t - STARTS[7]) / (END - STARTS[7]);
      const sweepZ = sweepT <= 0 ? -1 : sweepT * (2 * H + 2.2 + 2 * sep);

      for (const { b, e } of live) {
        const s = STYLE[b.kind];
        const [aTop, aL, aD] = ALPHA[b.kind];
        const dz = (1 - e) * DROP + zOf(b.k);
        const z0 = b.z0 + dz;
        const z1 = b.z1 + dz;
        const P = (x: number, y: number, z: number): [number, number] => {
          const p = project(x, y, z, th);
          return [p[0], p[1]];
        };
        const verified = sweepZ >= 0 && Math.abs(sweepZ - (z0 + z1) / 2) < 0.9;
        const rgb = verified ? "31,99,168" : s.stroke;
        const stroke = `rgba(${rgb},${0.95 * e})`;
        const fillRgb = verified ? "47,127,209" : s.fill;
        const mk = (a: number) => `rgba(${fillRgb},${a * e})`;

        // +x / -x
        if (sinT > 0)
          face([P(b.x1, b.y0, z0), P(b.x1, b.y1, z0), P(b.x1, b.y1, z1), P(b.x1, b.y0, z1)], mk(aL), stroke, s.w);
        else
          face([P(b.x0, b.y0, z0), P(b.x0, b.y1, z0), P(b.x0, b.y1, z1), P(b.x0, b.y0, z1)], mk(aL), stroke, s.w);
        // +y / -y
        if (cosT > 0)
          face([P(b.x0, b.y1, z0), P(b.x1, b.y1, z0), P(b.x1, b.y1, z1), P(b.x0, b.y1, z1)], mk(aD), stroke, s.w);
        else
          face([P(b.x0, b.y0, z0), P(b.x1, b.y0, z0), P(b.x1, b.y0, z1), P(b.x0, b.y0, z1)], mk(aD), stroke, s.w);
        // top
        face([P(b.x0, b.y0, z1), P(b.x1, b.y0, z1), P(b.x1, b.y1, z1), P(b.x0, b.y1, z1)], mk(aTop), stroke, s.w);
      }

      // Level markers at each slab top.
      if (t > STARTS[1]) {
        ctx!.save();
        ctx!.font = "500 10px var(--font-plex-mono), monospace";
        ctx!.textBaseline = "middle";
        for (let k = 0; k < 3; k++) {
          const a = easeOut((t - STARTS[0] - 0.4 - k * 0.15) / 0.8);
          if (a <= 0) continue;
          const z = k * H + T + zOf(k);
          const p0 = project(W + 0.6, D + 0.6, z, th);
          const p1 = project(W + 2.4, D + 0.6, z, th);
          ctx!.globalAlpha = a * 0.85;
          ctx!.strokeStyle = "rgba(31,99,168,0.8)";
          ctx!.lineWidth = 1;
          ctx!.setLineDash([]);
          ctx!.beginPath();
          ctx!.moveTo(p0[0], p0[1]);
          ctx!.lineTo(p1[0], p1[1]);
          ctx!.stroke();
          ctx!.fillStyle = "rgba(23,79,138,1)";
          ctx!.textAlign = "left";
          ctx!.fillText(k === 2 ? "ROOF" : `L${k + 1}`, p1[0] + 6, p1[1]);
        }
        ctx!.restore();
      }
    }

    function frame(now: number) {
      raf = 0;
      if (!visible) return;
      const t = (now - start) / 1000;
      const done = t >= END;
      pointer.sx += (pointer.x - pointer.sx) * 0.06;
      pointer.sy += (pointer.y - pointer.sy) * 0.06;
      const sway = done ? Math.sin((t - END) * 0.35) * 0.09 : Math.sin(t * 0.35) * 0.04;
      const th = BASE + sway + pointer.sx * 0.08;
      const sep = done ? SEP + 0.28 * (0.5 + 0.5 * Math.sin((t - END) * 0.7 - 1.2)) : SEP;
      draw(t, th, sep);

      // Progress segments are driven straight from the clock, so they fill
      // smoothly instead of jumping when a stage changes.
      for (let i = 0; i < STARTS.length; i++) {
        const el = segRefs.current[i];
        if (!el) continue;
        const from = STARTS[i];
        const to = i + 1 < STARTS.length ? STARTS[i + 1] : END;
        const f = Math.min(1, Math.max(0, (t - from) / (to - from)));
        el.style.transform = `scaleX(${f})`;
        el.dataset.active = f > 0 && f < 1 ? "true" : "false";
      }

      let r = 0;
      for (let i = 0; i < STARTS.length; i++) if (t >= STARTS[i]) r = i + 1;
      if (r !== lastReached || done !== lastFinished) {
        lastReached = r;
        lastFinished = done;
        setReached(r);
        setFinished(done);
      }
      raf = requestAnimationFrame(frame);
    }

    function kick() {
      if (!raf && visible) raf = requestAnimationFrame(frame);
    }

    fit();
    if (reduced) {
      draw(END + 1, BASE, SEP);
      queueMicrotask(() => {
        segRefs.current.forEach((el) => el && (el.style.transform = "scaleX(1)"));
        setReached(LAYERS.length);
        setFinished(true);
      });
    } else {
      kick();
    }

    restartRef.current = () => {
      if (reduced) return;
      start = performance.now();
      lastReached = -1;
      lastFinished = false;
      kick();
    };

    const ro = new ResizeObserver(() => {
      fit();
      if (reduced) draw(END + 1, BASE, SEP);
    });
    ro.observe(wrap);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    });
    io.observe(wrap);

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      pointer.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="relative">
      <div ref={wrapRef} className="relative aspect-[5/4] w-full">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="A two storey building assembling in 3D: levels and grids, slabs, columns, walls, doors and windows, ceilings and HVAC, then a QA/QC verification sweep."
          className="absolute inset-0 size-full"
        />
      </div>

      <div className="mx-auto mt-3 max-w-[520px] rounded-2xl border border-white/80 bg-white/70 p-4 shadow-[0_12px_30px_-18px_rgba(7,17,29,0.3)] backdrop-blur-xl">
        <div className="flex items-center justify-between gap-4">
          <p className="flex min-w-0 items-baseline gap-3" aria-live="off">
            <span className="font-mono text-[12px] text-graphite">
              {String(Math.max(1, Math.min(reached, LAYERS.length))).padStart(2, "0")}
              <span className="text-graphite/50"> / {String(LAYERS.length).padStart(2, "0")}</span>
            </span>
            <span className="truncate font-display text-[1.05rem] font-semibold text-ink">
              {finished ? "QA/QC passed" : LAYERS[Math.max(0, reached - 1)]}
            </span>
            {finished && (
              <span aria-hidden className="grid size-5 place-items-center rounded-full bg-accent text-[11px] text-white">
                &#10003;
              </span>
            )}
          </p>
          <button
            type="button"
            onClick={() => restartRef.current()}
            aria-label="Replay the build animation"
            className="shrink-0 rounded-full border border-ink/15 px-3.5 py-1.5 text-[12px] font-medium text-ink/70 transition-colors hover:border-ink hover:text-ink"
          >
            Replay
          </button>
        </div>
        <ol className="mt-3 grid grid-cols-8 gap-1.5">
          {LAYERS.map((name, i) => {
            return (
              <li key={name} title={name} className="h-1.5 overflow-hidden rounded-full bg-ink/10">
                <span className="sr-only">{name}</span>
                <span
                  aria-hidden
                  ref={(el) => {
                    segRefs.current[i] = el;
                  }}
                  className="hero-seg block h-full origin-left rounded-full bg-accent will-change-transform"
                  style={{ transform: "scaleX(0)" }}
                />
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
