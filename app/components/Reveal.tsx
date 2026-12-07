"use client";

import { useEffect } from "react";

/** Fades sections in as they scroll into view. Content stays visible if JS is off. */
export default function Reveal() {
  useEffect(() => {
    // Never hide content globally; animate only elements as they enter view.
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => { io.disconnect(); els.forEach(el => el.classList.add("in")); };
  }, []);
  return null;
}
