"use client";

import { useEffect, useRef } from "react";

/** Latest place in the stagger, so a large group never keeps anyone waiting. */
const MAX_STAGGER = 7;

/**
 * Wraps a section and plays the entrance of every `data-reveal` element inside
 * it, each one as it scrolls into view. Elements that arrive together are
 * numbered in `--i` and follow one another; one that arrives alone, as on a
 * phone, does not wait. The kinds of entrance live in globals.css.
 *
 * It writes to the DOM rather than to state, so the sections stay server
 * components and nothing re-renders on scroll. Do not nest one in another.
 */
export default function Reveal({
  as: Tag = "div",
  children,
  ...rest
}: {
  as?: "div" | "section" | "ul";
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        let i = 0;
        for (const entry of entries) {
          // Anything already scrolled past counts as seen, so jumping down the
          // page and back up never meets a blank section.
          const passed = entry.boundingClientRect.bottom < 0;
          if (!entry.isIntersecting && !passed) continue;
          const el = entry.target as HTMLElement;
          el.style.setProperty("--i", String(passed ? 0 : Math.min(i++, MAX_STAGGER)));
          el.dataset.seen = "";
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    root.querySelectorAll("[data-reveal]:not([data-seen])").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref as React.Ref<never>} {...rest}>
      {children}
    </Tag>
  );
}
