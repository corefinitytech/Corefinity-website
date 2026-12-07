"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Adds `is-visible` to its element the first time it scrolls into view. The
 * CSS in globals.css does the rest: children marked `reveal-item` fade up in
 * turn, and looping `gap-anim` animations only run once the section is seen.
 */
export default function Reveal({
  as: Tag = "div",
  className = "",
  children,
}: {
  as?: "div" | "section" | "ul";
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={`${className} ${visible ? "is-visible" : ""}`}
    >
      {children}
    </Tag>
  );
}
