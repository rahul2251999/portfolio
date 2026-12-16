"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useRef } from "react";
import styles from "./heroText.module.css";

export default function Overlay() {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress, scrollY } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Follow the same three beats as the existing portrait sequence.
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { stiffness: 800, damping: 100 });
  const skewY = useTransform(smooth, [-3000, 3000], [-1.5, 1.5]);
  const intro = useTransform(scrollYProgress, [0, .22, .3], [1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, .3], [0, -95]);
  const payments = useTransform(scrollYProgress, [.26, .35, .5, .59], [0, 1, 1, 0]);
  const left = useTransform(scrollYProgress, [.26, .38, .5, .59], [-62, 0, 0, -32]);
  const onCall = useTransform(scrollYProgress, [.56, .65, .85, .95], [0, 1, 1, 0]);
  const right = useTransform(scrollYProgress, [.56, .68, .85, .95], [62, 0, 0, 32]);

  return (
    <div ref={containerRef} className={styles.sequence}>
      <div className={styles.screen}>
        <motion.div className={styles.opening} style={{ opacity: intro }}>
          <motion.div className={styles.identity} style={reduced ? undefined : { y, skewY }}>
            <h1 aria-label="Rahul Podugu">
              <span className={styles.mask}><span>Rahul</span></span>
              <span className={styles.mask}><span>Podugu<b>.</b></span></span>
            </h1>
            <p>Software Engineer at Amazon</p>
          </motion.div>
          <div className={styles.footnotes}>
            <div className={styles.city}>
              Boston, MA <span>42.3601° N &nbsp; 71.0589° W</span>
            </div>
            <span className={styles.hint}>Scroll <ArrowDown size={16} aria-hidden="true" /></span>
          </div>
        </motion.div>

        <motion.div className={styles.payments} style={{ opacity: payments }}>
          <motion.div className={styles.caption} style={reduced ? undefined : { x: left, skewY }}>
            <h2>Did I just<br /> pay twice?</h2>
            <p>At Aztra, I wrote the checks that kept a payment retry from turning into a second charge.</p>
          </motion.div>
        </motion.div>

        <motion.div className={styles.onCall} style={{ opacity: onCall }}>
          <motion.div className={styles.caption} style={reduced ? undefined : { x: right, skewY }}>
            <h2>Can it wait<br /> until morning?</h2>
            <p>At Amazon, I built an AI agent that reads logs and metrics to help the engineer on call tell a routine restart from a real failure.</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
