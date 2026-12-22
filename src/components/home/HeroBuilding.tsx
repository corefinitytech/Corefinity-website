"use client";

import { useEffect, useRef } from "react";

/**
 * The hero model: a two storey building assembling itself as a clean,
 * solid shaded isometric cutaway, floors lifted apart so every layer can be
 * read. It goes up in the order a Revit model is built: levels and grids,
 * slabs, columns, walls, doors and windows, HVAC, then a QA/QC sweep rises
 * through the model and ticks each level as it passes.
 *
 * It is drawn on a 2D canvas with a hand written projection, so it needs no
 * WebGL. Faces are opaque, so nothing shows through anything else: what you
 * see is what a section view of the model would show. The loop stops when the
 * canvas is off screen, and reduced motion gets the finished model, still.
 */

type Kind = "slab" | "column" | "wall" | "door" | "glass" | "duct" | "diffuser" | "unit";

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

const W = 9;
const D = 6.5;
const H = 3;
const T = 0.3;
const CX = W / 2;
const CY = D / 2;

const LAYERS = [
  "Levels and grids",
  "Slabs",
  "Columns",
  "Walls",
  "Doors and windows",
  "HVAC",
  "QA/QC",
] as const;
/** Seconds at which each layer starts landing. */
const STARTS = [0, 0.8, 1.7, 2.6, 4.0, 5.1, 6.7];
const END = 8.9;
const SEP = 1.15;
const DROP = 4.5;
const QA = LAYERS.length - 1;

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
  ) {
    const box = (s0: number, s1: number, z0: number, z1: number, kind: Kind, layer: number, th = t) => {
      const h = th / 2;
      if (axis === "x") add({ x0: s0, x1: s1, y0: fixed - h, y1: fixed + h, z0, z1, kind, layer, k });
      else add({ y0: s0, y1: s1, x0: fixed - h, x1: fixed + h, z0, z1, kind, layer, k });
    };
    const ops = [...openings].sort((p, q) => p.c - q.c);
    let cursor = a;
    for (const o of ops) {
      const s0 = o.c - o.w / 2;
      const s1 = o.c + o.w / 2;
      if (s0 > cursor) box(cursor, s0, zb, zt, "wall", 3);
      if (o.z0 > zb) box(s0, s1, zb, o.z0, "wall", 3);
      if (o.z1 < zt) box(s0, s1, o.z1, zt, "wall", 3);
      box(s0, s1, o.z0, o.z1, o.door ? "door" : "glass", 4, t * 0.35);
      cursor = s1;
    }
    if (cursor < b) box(cursor, b, zb, zt, "wall", 3);
  }

  // Slabs: ground, first floor, roof.
  for (let k = 0; k < 3; k++)
    add({ x0: 0, y0: 0, z0: k * H, x1: W, y1: D, z1: k * H + T, kind: "slab", layer: 1, k });

  for (let k = 0; k < 2; k++) {
    const zb = k * H + T;
    const zt = (k + 1) * H;

    // Columns on the grid.
    for (const gx of [0.15, CX, W - 0.15])
      for (const gy of [0.15, D - 0.15])
        add({ x0: gx - 0.15, x1: gx + 0.15, y0: gy - 0.15, y1: gy + 0.15, z0: zb, z1: zt, kind: "column", layer: 2, k });

    const win = (c: number): Opening => ({ c, w: 1.5, z0: zb + 0.8, z1: zb + 2.0 });
    const door = (c: number): Opening => ({ c, w: 1.0, z0: zb, z1: zb + 2.0, door: true });

    // Back and left walls at full height; the other two are low, as in a
    // cutaway, so the inside stays readable.
    wall("x", 0.12, 0.3, W - 0.3, zb, zt, 0.24, k, k === 0 ? [win(1.9), win(6.9)] : [win(1.9), win(4.5), win(6.9)]);
    wall("y", 0.12, 0.3, D - 0.3, zb, zt, 0.24, k, [win(3.2)]);
    wall("x", D - 0.12, 0.3, W - 0.3, zb, zb + 0.9, 0.24, k, []);
    wall("y", W - 0.12, 0.3, D - 0.3, zb, zb + 0.9, 0.24, k, []);
    // One partition with a door.
    wall("y", CX + 0.9, 0.3, 3.8, zb, zt, 0.16, k, [door(2.4)]);
  }

  // HVAC under each ceiling: a main duct, two branches and diffusers.
  for (let k = 0; k < 2; k++) {
    const top = (k + 1) * H;
    const z0 = top - 0.95;
    const z1 = top - 0.5;
    add({ x0: 0.6, x1: W - 0.6, y0: 2.5, y1: 3.0, z0, z1, kind: "duct", layer: 5, k });
    for (const bx of [2.0, 6.3]) {
      add({ x0: bx - 0.17, x1: bx + 0.17, y0: 1.0, y1: D - 1.0, z0: z0 + 0.06, z1: z1 - 0.06, kind: "duct", layer: 5, k });
      for (const ty of [1.0, D - 1.0])
        add({ x0: bx - 0.36, x1: bx + 0.36, y0: ty - 0.36, y1: ty + 0.36, z0: z0 - 0.1, z1: z0 + 0.06, kind: "diffuser", layer: 5, k });
    }
  }
  // A riser and the rooftop air handling unit.
  add({ x0: 7.7, x1: 8.1, y0: 2.45, y1: 2.85, z0: T + 0.3, z1: 2 * H + T, kind: "duct", layer: 5, k: 1 });
  add({ x0: 6.0, x1: 8.4, y0: 0.9, y1: 2.2, z0: 2 * H + T, z1: 2 * H + T + 1.15, kind: "unit", layer: 5, k: 2 });

  return boxes;
}

const SCENE = buildScene();

type Tone = { t: string; l: string; r: string; a: number };
/** Top, left (+y) and right (+x) face colours, and an opacity. */
const TONES: Record<Kind, Tone> = {
  slab: { t: "#f2f7fd", l: "#cddef0", r: "#b3c9e4", a: 1 },
  wall: { t: "#ffffff", l: "#e7eff8", r: "#cedcee", a: 1 },
  column: { t: "#fbe3c4", l: "#efc08c", r: "#dca66f", a: 1 },
  door: { t: "#ecc9a0", l: "#d6a672", r: "#c0905c", a: 1 },
  glass: { t: "#c4e3fb", l: "#93c7ef", r: "#78b6e8", a: 0.62 },
  duct: { t: "#f8dbb0", l: "#e8b97f", r: "#d39f66", a: 1 },
  diffuser: { t: "#ffffff", l: "#eef3f9", r: "#d9e3ef", a: 1 },
  unit: { t: "#6d9fd6", l: "#4377b3", r: "#2f5f97", a: 1 },
};

const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);

export default function HeroBuilding() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const PHI = (30 * Math.PI) / 180;
    const sinP = Math.sin(PHI);
    const cosP = Math.cos(PHI);
    const BASE = (38 * Math.PI) / 180;

    let cw = 0;
    let ch = 0;
    let scale = 1;
    let ox = 0;
    let oy = 0;
    const start = performance.now();
    let raf = 0;
    let visible = true;
    const pointer = { x: 0, y: 0, sx: 0 };

    function project(x: number, y: number, z: number, th: number): [number, number] {
      const dx = x - CX;
      const dy = y - CY;
      const c = Math.cos(th);
      const s = Math.sin(th);
      const u = dx * c - dy * s;
      const v = dx * s + dy * c;
      return [u * scale + ox, (v * sinP - z * cosP) * scale + oy];
    }

    function fit() {
      const rect = wrap!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.max(1, rect.width);
      ch = Math.max(1, rect.height);
      canvas!.width = Math.round(cw * dpr);
      canvas!.height = Math.round(ch * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      scale = 1;
      ox = 0;
      oy = 0;
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      for (const th of [BASE - 0.1, BASE + 0.1]) {
        for (const x of [-2, W + 2.6]) {
          for (const y of [-2, D + 2]) {
            for (const z of [-0.5, 2 * H + T + 1.3 + 2 * (SEP + 0.3)]) {
              const [px, py] = project(x, y, z, th);
              minX = Math.min(minX, px);
              maxX = Math.max(maxX, px);
              minY = Math.min(minY, py);
              maxY = Math.max(maxY, py);
            }
          }
        }
      }
      scale = Math.min((cw * 0.96) / (maxX - minX), (ch * 0.96) / (maxY - minY));
      ox = cw / 2 - ((minX + maxX) / 2) * scale;
      oy = ch / 2 - ((minY + maxY) / 2) * scale;
    }

    function poly(pts: [number, number][], fill: string, stroke: string, lw: number) {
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
      const P = (x: number, y: number, z: number) => project(x, y, z, th);

      // A soft contact shadow under the ground slab.
      const g = P(CX, CY, -0.4);
      const shadowA = easeOut((t - STARTS[1]) / 1.2);
      if (shadowA > 0) {
        ctx!.save();
        ctx!.translate(g[0], g[1]);
        ctx!.scale(1, 0.42);
        const r = (W + D) * 0.62 * scale;
        const grad = ctx!.createRadialGradient(0, 0, 0, 0, 0, r);
        grad.addColorStop(0, `rgba(3,12,28,${0.5 * shadowA})`);
        grad.addColorStop(1, "rgba(3,12,28,0)");
        ctx!.fillStyle = grad;
        ctx!.beginPath();
        ctx!.arc(0, 0, r, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.restore();
      }

      // Layer 0: grids on the ground.
      const gridA = easeOut((t - STARTS[0]) / 0.9);
      if (gridA > 0) {
        ctx!.save();
        ctx!.globalAlpha = gridA;
        ctx!.setLineDash([5, 6]);
        ctx!.strokeStyle = "rgba(142,193,238,0.5)";
        ctx!.lineWidth = 0.9;
        ctx!.font = "500 10px var(--font-plex-mono), monospace";
        ctx!.textAlign = "center";
        ctx!.textBaseline = "middle";
        const gx = [0.15, CX, W - 0.15];
        const gy = [0.15, D - 0.15];
        gx.forEach((x, i) => {
          const a = P(x, -1.8, -0.3);
          const b = P(x, D + 1.8, -0.3);
          ctx!.beginPath();
          ctx!.moveTo(a[0], a[1]);
          ctx!.lineTo(b[0], b[1]);
          ctx!.stroke();
          const lab = P(x, -2.4, -0.3);
          ctx!.setLineDash([]);
          ctx!.fillStyle = "rgba(206,230,249,0.95)";
          ctx!.fillText("ABC"[i], lab[0], lab[1]);
          ctx!.setLineDash([5, 6]);
        });
        gy.forEach((y, i) => {
          const a = P(-1.8, y, -0.3);
          const b = P(W + 1.8, y, -0.3);
          ctx!.beginPath();
          ctx!.moveTo(a[0], a[1]);
          ctx!.lineTo(b[0], b[1]);
          ctx!.stroke();
          const lab = P(-2.4, y, -0.3);
          ctx!.setLineDash([]);
          ctx!.fillStyle = "rgba(206,230,249,0.95)";
          ctx!.fillText(String(i + 1), lab[0], lab[1]);
          ctx!.setLineDash([5, 6]);
        });
        ctx!.restore();
      }

      // Boxes: storey by storey, slabs first, then far to near.
      const live: { b: Box; v: number; e: number }[] = [];
      for (const b of SCENE) {
        const local = (t - STARTS[b.layer] - (b.order % 9) * 0.045) / 0.8;
        if (local <= 0) continue;
        const cx = (b.x0 + b.x1) / 2 - CX;
        const cy = (b.y0 + b.y1) / 2 - CY;
        live.push({ b, v: cx * sinT + cy * cosT + (b.x1 - b.x0 + b.y1 - b.y0) * 0.001, e: easeOut(local) });
      }
      const rank = (b: Box) => (b.kind === "slab" ? 0 : 1);
      live.sort((p, q) => p.b.k - q.b.k || rank(p.b) - rank(q.b) || p.v - q.v || p.b.z0 - q.b.z0);

      // The QA/QC plane rises through the model after the last layer.
      const sweepT = (t - STARTS[QA]) / (END - STARTS[QA]);
      const sweepZ = sweepT <= 0 || sweepT >= 1 ? -9 : sweepT * (2 * H + 2.4 + 2 * sep);

      for (const { b, e } of live) {
        const tone = TONES[b.kind];
        const dz = (1 - e) * DROP + zOf(b.k);
        const z0 = b.z0 + dz;
        const z1 = b.z1 + dz;
        const hit = sweepZ > -5 && Math.abs(sweepZ - (z0 + z1) / 2) < 0.7;
        const stroke = hit ? "rgba(255,255,255,0.95)" : "rgba(13,43,78,0.5)";
        const lw = hit ? 1.4 : 0.7;
        ctx!.globalAlpha = Math.min(1, e * 1.4) * tone.a;
        // left face (+y), right face (+x), top
        poly([P(b.x0, b.y1, z0), P(b.x1, b.y1, z0), P(b.x1, b.y1, z1), P(b.x0, b.y1, z1)], tone.l, stroke, lw);
        poly([P(b.x1, b.y0, z0), P(b.x1, b.y1, z0), P(b.x1, b.y1, z1), P(b.x1, b.y0, z1)], tone.r, stroke, lw);
        poly([P(b.x0, b.y0, z1), P(b.x1, b.y0, z1), P(b.x1, b.y1, z1), P(b.x0, b.y1, z1)], tone.t, stroke, lw);
        ctx!.globalAlpha = 1;
      }

      // The sweep plane itself.
      if (sweepZ > -5) {
        const m = 0.8;
        const a = P(-m, -m, sweepZ);
        const b2 = P(W + m, -m, sweepZ);
        const c = P(W + m, D + m, sweepZ);
        const d = P(-m, D + m, sweepZ);
        const fade = Math.sin(Math.min(1, Math.max(0, sweepT)) * Math.PI);
        poly([a, b2, c, d], `rgba(206,230,249,${0.16 * fade})`, `rgba(255,255,255,${0.85 * fade})`, 1.2);
      }

      // Level markers on the right, ticked once the sweep has passed them.
      if (t > STARTS[1]) {
        ctx!.save();
        ctx!.font = "600 10px var(--font-plex-mono), monospace";
        ctx!.textBaseline = "middle";
        for (let k = 0; k < 3; k++) {
          const a = easeOut((t - STARTS[0] - 0.5 - k * 0.15) / 0.8);
          if (a <= 0) continue;
          const z = k * H + T + zOf(k);
          const p0 = P(W + 0.7, D + 0.7, z);
          const p1 = P(W + 2.2, D + 0.7, z);
          ctx!.globalAlpha = a * 0.9;
          ctx!.strokeStyle = "rgba(206,230,249,0.9)";
          ctx!.lineWidth = 1;
          ctx!.setLineDash([]);
          ctx!.beginPath();
          ctx!.moveTo(p0[0], p0[1]);
          ctx!.lineTo(p1[0], p1[1]);
          ctx!.stroke();
          ctx!.fillStyle = "rgba(220,238,252,1)";
          ctx!.textAlign = "left";
          const label = k === 2 ? "ROOF" : `L${k + 1}`;
          ctx!.fillText(label, p1[0] + 7, p1[1]);
          // QA/QC tick.
          const passed = sweepT > 0 && (sweepT >= 1 || sweepZ > z - 0.4);
          if (passed) {
            const tx = p1[0] + 7 + ctx!.measureText(label).width + 12;
            ctx!.globalAlpha = 1;
            ctx!.fillStyle = "#8ec1ee";
            ctx!.beginPath();
            ctx!.arc(tx, p1[1], 7, 0, Math.PI * 2);
            ctx!.fill();
            ctx!.strokeStyle = "#0d2b4e";
            ctx!.lineWidth = 1.8;
            ctx!.lineCap = "round";
            ctx!.beginPath();
            ctx!.moveTo(tx - 3, p1[1]);
            ctx!.lineTo(tx - 0.8, p1[1] + 2.4);
            ctx!.lineTo(tx + 3.4, p1[1] - 2.6);
            ctx!.stroke();
          }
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
      const sway = done ? Math.sin((t - END) * 0.35) * 0.07 : Math.sin(t * 0.35) * 0.03;
      const th = BASE + sway + pointer.sx * 0.07;
      const sep = done ? SEP + 0.22 * (0.5 + 0.5 * Math.sin((t - END) * 0.7 - 1.2)) : SEP;
      draw(t, th, sep);

      raf = requestAnimationFrame(frame);
    }

    function kick() {
      if (!raf && visible) raf = requestAnimationFrame(frame);
    }

    fit();
    if (reduced) {
      draw(END + 1, BASE, SEP);
    } else {
      kick();
    }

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
      <div ref={wrapRef} className="relative aspect-[6/5] w-full">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="A two storey building assembling in 3D: levels and grids, slabs, columns, walls, doors and windows and HVAC, then a QA/QC sweep that checks each level."
          className="absolute inset-0 size-full"
        />
      </div>
    </div>
  );
}
