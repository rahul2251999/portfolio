"use client";

import { useEffect, useState } from "react";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { NavBarDemo } from "@/components/NavBarDemo";
import { Logo } from "@/components/Logo";
import { LoadingBreadcrumb } from "@/components/ui/animated-loading-svg-text-shimmer";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource-variable/manrope";
import styles from "@/components/portfolio.module.css";

export default function Home() {
  const [bootLoading, setBootLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setBootLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative min-h-screen bg-pure-black">
      {/* Boot loading overlay - always visible for at least 2 seconds */}
      {bootLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-pure-black">
          <LoadingBreadcrumb text="Cooking" />
        </div>
      )}

      <Logo />
      <NavBarDemo />
      
      {/* Sticky Hero Section (500vh) */}
      <div className="relative" id="hero">
        <ScrollyCanvas />
        <Overlay />
      </div>

      <div className={styles.portfolio}>
        <div className={styles.navShade} aria-hidden="true" />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <div className={styles.closing}>
          <Contact />
          <Footer />
        </div>
      </div>
      <BackToTop />
    </main>
  );
}
