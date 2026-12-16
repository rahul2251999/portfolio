"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { resumeUrl, Reveal, Rule, useReadingIndex } from "./PortfolioSection";
import styles from "./portfolio.module.css";

const roles = [
  {
    id: "amazon", employer: "Amazon", role: "Software Development Engineer",
    dates: "Aug 2026 – Present",
    story: "When a service restarts, the engineer on call has to decide whether to investigate. I built an agent that checks the logs and CloudWatch metrics, then flags failures that need a closer look.",
    detail: "I also worked on the computer vision service running on edge devices. It can now pick up new calibration settings between frames, without restarting.",
    tools: ["Python", "Amazon SQS", "AWS CDK", "C++"],
  },
  {
    id: "zyter", employer: "Zyter", role: "Software Engineer",
    dates: "May – Jul 2026",
    story: "I built the APIs that check a patient’s eligibility and validate their provider before a prior authorization request goes through.",
    detail: "Some of those checks take a while. I moved the slow steps to background workers so people could submit a request even when an upstream service was down.",
    tools: ["FastAPI", "LangGraph", "PostgreSQL", "Redis"],
  },
  {
    id: "aztra", employer: "Aztra", role: "Software Engineer via Softtechers",
    dates: "Aug 2024 – Apr 2026",
    story: "I led backend design for a payments platform handling over 100,000 authorizations a day. Moving settlement out of the checkout path cut transaction time from 2.5 to 1.5 seconds.",
    detail: "For the on-call team, I built a search tool that looks through runbooks and past incidents. It helped cut recovery time by 35%.",
    tools: ["Java", "Spring Boot", "Kafka", "pgvector"],
  },
  {
    id: "umbc", employer: "UMBC", role: "Graduate Assistant, Software Engineering",
    dates: "Sep 2022 – May 2024",
    story: "While earning my master’s in computer science at the University of Maryland, Baltimore County, I built an analytics platform for researchers.",
    detail: "It served more than 500 researchers at once, returning results in under 200 milliseconds.",
    tools: ["Angular", "Node.js", "GraphQL", "Kubernetes"],
  },
  {
    id: "ust", employer: "UST", role: "Software Developer I",
    dates: "Sep 2021 – Jun 2022",
    story: "I worked on services that coordinated more than 10,000 payments a day. I changed how inventory, payments and fulfillment communicated so they no longer had to wait on each other.",
    detail: "That change let us process 30% more transactions in the same amount of time.",
    tools: ["Java", "Spring Boot", "Kafka", "Jenkins"],
  },
  {
    id: "fidelity", employer: "Fidelity National Financial", role: "Software Engineer Intern",
    dates: "Apr – Aug 2021",
    story: "As an intern, I worked on a migration from Oracle to Amazon Redshift. I wrote the Java pipelines and fixed over 200 inconsistencies in the data.",
    detail: "Tracking down a set of memory leaks in Hibernate cut production crashes by 40%.",
    tools: ["Java", "Hibernate", "Oracle", "Redshift"],
  },
];

export function Experience() {
  const { list, index } = useReadingIndex();
  const reduced = useReducedMotion();

  return (
    <section id="experience" aria-labelledby="experience-heading" className={styles.section}>
      <Rule />
      <div className={styles.history}>
        <header className={styles.careerIndex}>
          <h2 className={styles.heading} id="experience-heading"><Reveal>Experience</Reveal></h2>
          <nav className={styles.employers} aria-label="Jump to employer">
            {roles.map(({ id, employer }, i) => (
              <a key={id} href={`#${id}`} aria-current={i === index ? "location" : undefined}>
                {i === index && <motion.span aria-hidden="true" className={styles.marker}
                  layoutId={reduced ? undefined : "active-employer"}
                  transition={{ duration: .38, ease: [.2, .75, .25, 1] }} />}
                {employer}
              </a>
            ))}
          </nav>
          <a className={styles.link} href={resumeUrl} target="_blank" rel="noopener noreferrer">
            Full résumé <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </header>
        <div className={styles.entries} ref={list}>
          {roles.map(({ id, employer, role, dates, story, detail, tools }, i) => (
            <article key={id} id={id} className={styles.job} data-active={i === index}>
              {i > 0 && <Rule />}
              <div className={styles.byline}>
                <span>{employer}</span>
                <div className={styles.jump}>
                  <select aria-label={`Jump to employer from ${employer}`} value={id}
                    onChange={event => document.getElementById(event.target.value)?.scrollIntoView({
                      behavior: reduced ? "instant" : "smooth",
                    })}>
                    {roles.map(item => <option key={item.id} value={item.id}>{item.employer}</option>)}
                  </select>
                  <ChevronDown size={16} aria-hidden="true" />
                </div>
                <span>{dates}</span>
              </div>
              <div className={styles.jobContent}>
                <h3>{role}</h3>
                <p>{story}</p>
                <p>{detail}</p>
                <ul className={styles.tools}>
                  {tools.map(tool => <li key={tool}>{tool}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
