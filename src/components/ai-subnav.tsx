"use client";

import { useEffect, useState } from "react";
import styles from "@/app/ai/ai.module.css";

const sections = [
  { id: "play", label: "Beat the AI" },
  { id: "letters", label: "Letters" },
  { id: "mistakes", label: "Every miss" },
  { id: "spelling", label: "Spelling" },
  { id: "how", label: "How it works" },
];

/** The page's sections, under the site header. Sticks to the top and marks the section in view. */
export function AiSubnav() {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    // The current section is the last one whose top has passed 40% of the way down the screen.
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let found: string | null = null;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) found = s.id;
      }
      const last = document.getElementById(sections[sections.length - 1].id);
      if (last && last.getBoundingClientRect().bottom < line) found = null;
      setCurrent(found);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav className={styles.subnav} aria-label="On this page">
      <span className={styles.subnavTitle}>Can AI spell Korean?</span>
      <div>
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} aria-current={current === s.id ? "location" : undefined}>{s.label}</a>
        ))}
      </div>
    </nav>
  );
}
