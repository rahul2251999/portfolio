"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import styles from "./portfolio.module.css";

export const resumeUrl = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/Resume.pdf`;
export const githubUrl = "https://github.com/Rahul2251999";

// Read the actual article positions so the index works with wrapped text,
// keyboard navigation, browser zoom and direct links to an employer.
export function useReadingIndex() {
  const list = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const root = list.current;
    if (!root) return;
    const articles = Array.from(root.querySelectorAll("article"));
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = Math.min(window.innerHeight * .43, 440);
      let current = 0;
      for (const [i, article] of articles.entries()) {
        if (article.getBoundingClientRect().top > line) break;
        current = i;
      }
      setIndex(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return { list, index };
}

// The type follows the viewport directly. It stays readable if the visitor
// skips a section, reverses direction or opens the page at a fragment.
export function Reveal({ children }: { children: ReactNode }) {
  const target = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "start 82%"] });
  const y = useTransform(scrollYProgress, [0, 1], [42, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [-32, 0]);
  return (
    <motion.span ref={target} className={styles.reveal}
      style={reduced ? undefined : { y, rotateX, transformPerspective: 800 }}>
      {children}
    </motion.span>
  );
}

export function Rule() {
  const line = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: line, offset: ["start end", "start 60%"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [.02, 1]);
  return <motion.div ref={line} aria-hidden="true" className={styles.rule}
    style={reduced ? undefined : { scaleX }} />;
}
