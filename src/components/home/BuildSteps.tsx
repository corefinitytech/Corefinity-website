"use client";

import { useState } from "react";
import Link from "next/link";

import Check from "../Check";
import { ArrowRight } from "../icons";
import { buildSteps, type BuildStep } from "@/lib/revit";

/**
 * Small, clearly labelled examples of what each step hands over. They are
 * illustrations of the format, not a client's data, so each carries an
 * "Example" tag.
 */
function SampleFrame({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-black/[0.08] bg-white p-4 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-ink/60">
          {label}
        </span>
        <span className="rounded-full bg-mist px-2 py-0.5 text-[10px] text-ink/60">
          Example
        </span>
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function TaskSample() {
  const rows: [string, string][] = [
    ["Task", "Number every door that has an empty Mark"],
    ["Runs on", "The active model, every level"],
    ["Input", "A prefix, chosen in a dialog"],
    ["Output", "A log of every element it changed"],
    ["Must not", "Overwrite a Mark that is already filled in"],
  ];
  return (
    <SampleFrame label="Task description">
      <table className="w-full text-[12px]">
        <tbody>
          {rows.map(([k, v]) => (
            <tr
              key={k}
              className="border-t border-black/[0.06] first:border-t-0"
            >
              <td className="py-1.5 pr-3 text-ink/60">{k}</td>
              <td className="py-1.5 text-right font-medium text-ink">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </SampleFrame>
  );
}

function QuerySample() {
  const queries: [string, string, string][] = [
    ["Q1", "Plan and section show different door widths", "Open"],
    ["Q2", "Level 2 slab edge is not dimensioned", "Answered"],
    ["Q3", "Grid C is missing on the east elevation", "Answered"],
  ];
  return (
    <SampleFrame label="Query list · CAD to BIM">
      <ul className="grid gap-2">
        {queries.map(([id, text, state]) => (
          <li key={id} className="flex items-start gap-3 text-[12px]">
            <span className="font-mono text-accent-ink">{id}</span>
            <span className="flex-1 text-ink/75">{text}</span>
            <span
              className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] ${
                state === "Open" ? "bg-coral/10 text-coral" : "bg-mist text-ink/60"
              }`}
            >
              {state}
            </span>
          </li>
        ))}
      </ul>
    </SampleFrame>
  );
}

function CheckSample() {
  const rules: [string, string, string][] = [
    ["Mark is not empty", "Doors", "Fails"],
    ["Fire rating is filled in", "Walls", "Passes"],
    ["Name follows the standard", "Views", "Fails"],
  ];
  return (
    <SampleFrame label="Model check · Report">
      <ul className="grid gap-1.5">
        {rules.map(([rule, cat, result]) => (
          <li
            key={rule}
            className="flex items-center justify-between gap-3 text-[11px]"
          >
            <span className="text-ink/75">{rule}</span>
            <span className="flex items-center gap-2 text-ink/60">
              {cat}
              <span
                className={`size-1.5 rounded-full ${
                  result === "Fails" ? "bg-coral" : "bg-accent"
                }`}
              />
              {result}
            </span>
          </li>
        ))}
      </ul>
    </SampleFrame>
  );
}

const samples: Record<
  NonNullable<BuildStep["sample"]>,
  () => React.ReactElement
> = {
  task: TaskSample,
  query: QuerySample,
  check: CheckSample,
};

/**
 * The centrepiece: the six steps, what happens in each, and what the client
 * receives at the end of it. Deliverables build more trust than adjectives.
 */
export default function BuildSteps() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="how-it-works" className="px-4 pb-20 sm:px-6 sm:pb-24">
      <div className="mx-auto max-w-7xl rounded-[32px] bg-mist px-6 py-14 sm:px-12 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-ink/60">
              ( How it works )
            </p>
            <h2 className="mt-4 text-[clamp(1.75rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-ink">
              How a project{" "}
              <span className="bg-gradient-to-r from-deep to-sky bg-clip-text text-transparent">
                goes
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink/65">
            Six steps. At the end of each one you receive something you can
            open, check and keep. The examples are illustrations of the format,
            not a client&apos;s data.
          </p>
        </div>

        {/* Every panel stays in the HTML, closed ones only collapse, so search
            engines and assistants read all six steps. */}
        <ol className="mt-10 grid gap-3">
          {buildSteps.map((s, i) => {
            const Sample = s.sample ? samples[s.sample] : null;
            const isOpen = open === i;
            return (
              <li key={s.title} className="rounded-[20px] bg-white">
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`build-step-${i}`}
                    className="flex w-full items-center gap-4 p-5 text-left sm:p-6"
                  >
                    <span
                      className={`grid size-9 shrink-0 place-items-center rounded-full text-[13px] font-medium transition-colors duration-300 ${
                        isOpen ? "bg-accent text-white" : "bg-ink text-white"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-medium tracking-[-0.02em] text-ink">
                        {s.title}
                      </span>
                      {!isOpen && (
                        <span className="mt-0.5 hidden text-[13px] text-ink/60 sm:block">
                          You receive: {s.receive}
                        </span>
                      )}
                    </span>
                    <span
                      aria-hidden
                      className={`grid size-8 shrink-0 place-items-center rounded-full border border-black/10 text-ink/60 transition-transform duration-300 ease-out ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                </h3>

                <div
                  id={`build-step-${i}`}
                  role="region"
                  className="grid"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                    transition:
                      "grid-template-rows 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease",
                  }}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`grid gap-5 px-5 pb-6 sm:px-6 sm:pl-[4.75rem] ${
                        Sample ? "lg:grid-cols-[1fr_1.1fr]" : ""
                      }`}
                    >
                      <div>
                        <p className="text-[14px] leading-relaxed text-ink/70">
                          {s.happens}
                        </p>
                        <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.16em] text-ink/60">
                          You receive
                        </p>
                        <p className="mt-2 flex items-start gap-2.5 text-[14px] font-medium leading-snug text-ink">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-white">
                            <Check className="size-3" />
                          </span>
                          {s.receive}
                        </p>
                        {s.link && (
                          <Link
                            href={s.link.href}
                            className="group mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-ink"
                          >
                            {s.link.label}
                            <ArrowRight className="size-3 transition-transform duration-300 group-hover:translate-x-0.5" />
                          </Link>
                        )}
                      </div>
                      {Sample && (
                        <div>
                          <Sample />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
