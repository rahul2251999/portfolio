"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [atFooter, setAtFooter] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight);
      // On narrower screens dock the button in the footer after the hero.
      setAtFooter(window.innerWidth <= 1120 && (hero?.getBoundingClientRect().bottom ?? 0) <= 0);
    };
    onScroll();
    window.addEventListener("resize", onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="back-to-top"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className={`${atFooter ? "absolute bottom-7 right-6" : "fixed bottom-8 right-8"} z-[99995] flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/80 text-white/60 backdrop-blur-sm transition-colors duration-200 hover:border-white/50 hover:text-white`}
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
