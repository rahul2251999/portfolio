"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { githubUrl, Rule, Reveal, useReadingIndex } from "./PortfolioSection";
import styles from "./portfolio.module.css";

const projects = [
  {
    name: "FinSight AI",
    category: "Financial AI",
    repo: "FinSight-AI",
    description: "A prototype that answers payment compliance questions using regulatory documents and explains how it scores merchant risk.",
    tools: ["FastAPI", "OpenSearch", "SageMaker"],
  },
  {
    name: "Secure P2P File System",
    category: "Distributed storage",
    repo: "Peer-to-Peer-Secured-File-System",
    description: "An encrypted file system that stores copies across peers. When a copy goes missing, a healthy peer restores it automatically.",
    tools: ["Java", "MongoDB", "RSA / AES"],
  },
  {
    name: "Distributed Cache",
    category: "Infrastructure",
    repo: "Distributed-Cache-System",
    description: "A Redis cluster that uses consistent hashing to distribute data. Replicas take over when a node fails.",
    tools: ["Spring Boot", "Redis", "CloudWatch"],
  },
  {
    name: "AI Support Chatbot",
    category: "Conversational AI",
    repo: "AI-Powered-Customer-Support-Chatbot",
    description: "A shopping assistant that tracks orders, answers return questions and hands the conversation to a person when it needs help.",
    tools: ["Python", "Flask", "Azure AI"],
  },
];

function Project({ index }: { index: number }) {
  const { name, category, description, tools, repo } = projects[index];
  const paper = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: paper, offset: ["start end", "start start"] });
  const rotate = useTransform(scrollYProgress, [0, .78], [index % 2 ? 2.8 : -2.8, 0]);
  const y = useTransform(scrollYProgress, [0, .74], [52, 0]);
  const scale = useTransform(scrollYProgress, [0, .7], [.915, 1]);
  return (
    <article ref={paper} className={styles.project}>
      <motion.a href={`${githubUrl}/${repo}`} target="_blank" rel="noopener noreferrer"
        style={reduced ? undefined : { y, rotate, scale }}
        aria-label={`View ${name} on GitHub`}>
        <div className={styles.coverTop}>
          <span>{category}</span>
          <span className={styles.openProject}>GitHub <ArrowUpRight strokeWidth={1.6} size={21} aria-hidden="true" /></span>
        </div>
        <h3>{name}</h3>
        <div className={styles.coverBottom}>
          <p>{description}</p>
          <ul className={styles.tools}>
            {tools.map(tool => <li key={tool}>{tool}</li>)}
          </ul>
        </div>
      </motion.a>
    </article>
  );
}

export default function Projects() {
  const { list, index } = useReadingIndex();
  const reduced = useReducedMotion();

  return (
    <section id="projects" aria-labelledby="projects-heading" className={styles.section}>
      <Rule />
      <div className={styles.gallery}>
        <header className={styles.galleryIntro}>
          <h2 className={styles.heading} id="projects-heading"><Reveal>Selected projects</Reveal></h2>
          <a href={githubUrl + "?tab=repositories"} className={styles.link} target="_blank" rel="noopener noreferrer">
            All repositories <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <div aria-hidden="true" className={styles.counter}>
            <div className={styles.roll}>
              <motion.div initial={false} animate={{ y: `-${index * 100 / projects.length}%` }}
                transition={{ duration: reduced ? 0 : .52, ease: [.25, .9, .22, 1] }}>
                {projects.map(({ repo }, i) => <span key={repo}>0{i + 1}</span>)}
              </motion.div>
            </div>
            <span> / 0{projects.length}</span>
          </div>
        </header>
        <div className={styles.stack} ref={list}>
          {projects.map(({ repo }, i) => <Project key={repo} index={i} />)}
        </div>
      </div>
    </section>
  );
}
