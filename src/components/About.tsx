"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowDownRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal, resumeUrl } from "./PortfolioSection";
import styles from "./portfolio.module.css";

function BostonTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York", hour: "numeric", minute: "2-digit", second: "2-digit",
    });
    const update = () => setTime(clock.format(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);
  const [hours, minutes, seconds] = time.split(/\D+/).map(Number);
  return (
    <div className={styles.location}>
      <span aria-hidden="true" className={styles.clock}>
        {time && <>
          <i style={{ transform: `rotate(${hours * 30 + minutes / 2}deg)` }} />
          <i style={{ transform: `rotate(${minutes * 6}deg)` }} />
          <i style={{ transform: `rotate(${seconds * 6}deg)` }} />
        </>}
      </span>
      <div>Boston, MA<time>{time.replace(/:\d\d(?=\s)/, "")}</time></div>
    </div>
  );
}

export function About() {
  const title = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: title, offset: ["start end", "end start"] });
  const left = useTransform(scrollYProgress, [0, .4, .75, 1], ["-38%", "0%", "0%", "-22%"]);
  const right = useTransform(scrollYProgress, [0, .4, .75, 1], ["42%", "0%", "0%", "20%"]);
  const pathLength = useTransform(scrollYProgress, [.28, .64], [0, 1]);

  return (
    <section id="about" aria-labelledby="about-heading" className={styles.introduction}>
      <div className={styles.greeting}>
        <h2 className={styles.intro} id="about-heading" ref={title}>
          <motion.span style={reduced ? undefined : { x: left }}>Hi, I’m</motion.span>{" "}
          <motion.span style={reduced ? undefined : { x: right }}>
            Rahul.
            <svg className={styles.underline} viewBox="0 0 392 46" aria-hidden="true" fill="none">
              <motion.path d="M4 37C82 12 252 2 380 7C394 8 382 11 371 12C311 17 203 27 158 42"
                stroke="currentColor" strokeWidth="4" strokeLinecap="round"
                style={reduced ? undefined : { pathLength }} />
            </svg>
          </motion.span>
        </h2>
      </div>
      <div className={styles.introBottom}>
        <BostonTime />
        <div className={styles.bio}>
          <p><Reveal>I work on backend systems and AI agents at Amazon. I also write C++ for computer vision on edge devices.</Reveal></p>
          <p><Reveal>I live in Boston. Before Amazon, I worked on payment processing and healthcare software and earned my master’s in computer science at UMBC.</Reveal></p>
        </div>
        <div className={styles.actions}>
          <a href={resumeUrl} download="Rahul_Podugu_Resume.pdf" className={styles.link}>
            Download résumé <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a href="#contact" className={styles.link}>
            Get in touch <ArrowDownRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
