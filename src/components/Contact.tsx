"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import styles from "./portfolio.module.css";

const email = "rahulpodugu2@gmail.com";

export function Contact() {
  const [message, setMessage] = useState("");
  const title = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: title, offset: ["start end", "start 50%"] });
  const x = useTransform(scrollYProgress, [0, 1], ["20%", "0%"]);
  const pathLength = useTransform(scrollYProgress, [.25, 1], [0, 1]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied");
    } catch {
      setMessage("Select the email address to copy it.");
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className={styles.contact}>
      <h2 id="contact-heading" ref={title}>
        Say <motion.span style={reduced ? undefined : { x }}>hello.</motion.span>
        <svg viewBox="0 0 180 142" fill="none" aria-hidden="true">
          <motion.path d="M11 17C80 -9 121 13 99 49C78 81 36 64 59 40C102 -3 176 36 166 77C157 113 102 125 43 120M67 102L42 120L72 137"
            stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4"
            style={reduced ? undefined : { pathLength }} />
        </svg>
      </h2>
      <div className={styles.contactLinks}>
        <div className={styles.email}>
          <a href={`mailto:${email}`}>{email}</a>
          <button type="button" aria-label="Copy email address" onClick={copyEmail}
            onBlur={() => setMessage("")} onMouseLeave={() => setMessage("")}>
            {message === "Email copied" ? <Check aria-hidden="true" size={19} /> : <Copy aria-hidden="true" size={19} />}
          </button>
          <span role="status">{message}</span>
        </div>
        <a href="https://calendly.com/rahulpodugu2/30min" className={styles.link}
          target="_blank" rel="noopener noreferrer">
          Book a call <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
