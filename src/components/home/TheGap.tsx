import {
  Database,
  FileText,
  ListChecks,
  Cube,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";

import Reveal from "../Reveal";
import { gap } from "@/lib/home";

/** Phosphor duotone icons, one per block. */
const icons: Record<string, Icon> = {
  documentation: FileText,
  cad: Cube,
  data: Database,
  checking: ListChecks,
};

const LOOP = "4.8s";

/** Card 1: lines of a scope being written, then stamped as agreed. */
function ScopeVisual() {
  const widths = ["w-[88%]", "w-[72%]", "w-[80%]", "w-[54%]"];
  return (
    <div className="relative rounded-xl border border-black/[0.06] bg-mist/70 p-3">
      <div className="grid gap-2">
        {widths.map((w, i) => (
          <span key={w + i} className={`block h-1.5 ${w} overflow-hidden rounded-full bg-black/[0.05]`}>
            <span
              className="gap-anim block h-full origin-left rounded-full bg-ink/25"
              style={{ animation: `gap-write ${LOOP} ${i * 0.25}s cubic-bezier(0.22,1,0.36,1) infinite` }}
            />
          </span>
        ))}
      </div>
      <span
        className="gap-anim absolute right-3 top-1/2 -translate-y-1/2 rounded-md border-2 border-coral/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-coral"
        style={{ animation: `gap-stamp ${LOOP} ease-out infinite` }}
      >
        Agreed
      </span>
    </div>
  );
}

/** Card 2: the layers of a product lighting up from screen to database. */
function StackVisual() {
  const layers = ["Screens", "API", "Database"];
  return (
    <div className="grid gap-1.5">
      {layers.map((l, i) => (
        <span
          key={l}
          className="gap-anim flex items-center justify-between rounded-lg border px-3 py-1.5 text-[11px] font-medium"
          style={{
            animation: `gap-layer ${LOOP} ${i * 0.6}s ease-in-out infinite`,
            marginInline: `${i * 6}px`,
          }}
        >
          {l}
          <span className="size-1.5 rounded-full bg-current opacity-60" />
        </span>
      ))}
    </div>
  );
}

/** Card 3: a record travelling between two systems on its own. */
function FlowVisual() {
  return (
    <div className="flex items-center gap-3">
      <span className="shrink-0 rounded-lg border border-black/[0.08] bg-white px-2.5 py-1.5 text-[11px] font-medium text-ink/70">
        CRM
      </span>
      <div className="relative h-px flex-1 bg-[repeating-linear-gradient(90deg,rgb(0_0_0/0.18)_0_4px,transparent_4px_8px)]">
        {[0, 1.6, 3.2].map((d) => (
          <span
            key={d}
            className="gap-anim absolute top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_0_3px_rgb(24_128_216/0.15)]"
            style={{ animation: `gap-travel ${LOOP} ${d}s cubic-bezier(0.45,0,0.55,1) infinite` }}
          />
        ))}
      </div>
      <span
        className="gap-anim shrink-0 rounded-lg border border-black/[0.08] bg-white px-2.5 py-1.5 text-[11px] font-medium text-ink/70"
        style={{ animation: `gap-ping 1.6s ease-out infinite` }}
      >
        Excel
      </span>
    </div>
  );
}

/** Card 4: checks passing one after another. */
function TestsVisual() {
  return (
    <div className="flex items-center gap-2">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className="gap-anim grid size-6 place-items-center rounded-full text-white"
          style={{ animation: `gap-check ${LOOP} ${i * 0.35}s ease-out infinite` }}
        >
          <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M3.5 8.5l3 3 6-7" />
          </svg>
        </span>
      ))}
      <span className="ml-auto text-[11px] font-medium text-ink/55">All passing</span>
    </div>
  );
}

const visuals = [ScopeVisual, StackVisual, FlowVisual, TestsVisual];

/** The side panel: a project checklist ticking itself off, on a loop. */
function ProjectPanel() {
  return (
    <div className="reveal-item relative mt-10 overflow-hidden rounded-[20px] bg-ink p-6 text-white" style={{ "--i": 1 } as React.CSSProperties}>
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-[radial-gradient(circle,rgb(24_168_232/0.35),transparent_70%)]"
      />
      <div className="relative flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-[0.18em] text-white/55">
          Project check
        </span>
        <span className="flex items-center gap-1.5 text-[11px] text-sky">
          <span className="size-1.5 animate-pulse rounded-full bg-sky" />
          Live
        </span>
      </div>
      <ul className="relative mt-5 grid gap-3">
        {gap.blocks.map((b, i) => (
          <li
            key={b.title}
            className="gap-anim flex items-center gap-3 text-[13px]"
            style={{ animation: `gap-row ${LOOP} ${i * 0.8}s ease-out infinite` }}
          >
            <span
              className="gap-anim grid size-5 shrink-0 place-items-center rounded-full"
              style={{ animation: `gap-check ${LOOP} ${i * 0.8}s ease-out infinite` }}
            >
              <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M3.5 8.5l3 3 6-7" />
              </svg>
            </span>
            {b.title}
          </li>
        ))}
      </ul>
      <div className="relative mt-6 h-1 overflow-hidden rounded-full bg-white/10">
        <span
          className="gap-anim block h-full origin-left rounded-full bg-gradient-to-r from-deep via-accent to-sky"
          style={{ animation: `gap-progress ${LOOP} cubic-bezier(0.22,1,0.36,1) infinite` }}
        />
      </div>
    </div>
  );
}

/**
 * The four things planned from the first day. Each card carries a small,
 * looping illustration of its point, and the section reveals itself in turn
 * as it scrolls into view. Motion is paused until the section is visible and
 * collapses to a still frame for visitors who prefer reduced motion.
 */
export default function TheGap() {
  return (
    <section className="px-4 pb-20 sm:px-6 sm:pb-24">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-mist px-6 py-14 sm:px-12 sm:py-16">
        {/* A faint grid and a soft glow give the panel some depth. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(0_0_0/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(0_0_0/0.035)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -right-40 size-[28rem] rounded-full bg-[radial-gradient(circle,rgb(24_128_216/0.12),transparent_65%)]"
        />

        <div className="relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="reveal-item text-[11px] uppercase tracking-[0.2em] text-ink/60">
              ( How we build )
            </p>
            <h2 className="reveal-item mt-4 max-w-md text-[clamp(1.75rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-ink">
              {gap.heading.lead}{" "}
              <span className="bg-gradient-to-r from-deep to-sky bg-clip-text text-transparent">
                {gap.heading.accent}
              </span>
            </h2>
            <p className="reveal-item mt-5 max-w-sm text-sm leading-relaxed text-ink/65">
              {gap.line}
            </p>
            <ProjectPanel />
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {gap.blocks.map((b, i) => {
              const I = icons[b.icon];
              const Visual = visuals[i];
              return (
                <li
                  key={b.title}
                  className="reveal-item group relative flex flex-col overflow-hidden rounded-[20px] border border-black/[0.06] bg-white p-6 shadow-[0_1px_0_rgb(0_0_0/0.02)] transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-accent/30 hover:shadow-[0_24px_48px_-24px_rgb(15_91_181/0.35)]"
                  style={{ "--i": i + 2 } as React.CSSProperties}
                >
                  {/* Accent line that sweeps in on hover */}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-deep via-accent to-sky transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-xl bg-coral/10 text-coral transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <I weight="duotone" className="size-6" aria-hidden />
                    </span>
                    <span className="font-mono text-[12px] text-ink/30 transition-colors duration-500 group-hover:text-accent-ink">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-medium tracking-[-0.02em] text-ink">
                    {b.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink/65">
                    {b.body}
                  </p>
                  <div aria-hidden className="mt-auto pt-6">
                    <Visual />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
