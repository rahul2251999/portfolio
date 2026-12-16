"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal, Rule } from "./PortfolioSection";
import styles from "./portfolio.module.css";

const skills = [
  { name: "Languages", items: ["Python", "Java", "TypeScript", "C++", "SQL", "Go"] },
  { name: "Backend", items: ["Spring Boot", "FastAPI", "Node.js", "Kafka", "SQS", "gRPC"] },
  { name: "AI & inference", items: ["LangGraph", "LangChain", "RAG", "LLM evaluation", "TensorRT"] },
  { name: "Data & search", items: ["PostgreSQL", "Redis", "DynamoDB", "pgvector", "OpenSearch"] },
  { name: "Infrastructure", items: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions"] },
  { name: "Observability", items: ["OpenTelemetry", "Prometheus", "Grafana", "CloudWatch"] },
];


function Group({ name, items }: typeof skills[number]) {
  const group = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: group, offset: ["start end", "start 62%"] });
  const x = useTransform(scrollYProgress, [0, 1], [48, 0]);

  return (
    <div ref={group} className={styles.group}>
      <Rule />
      <h3>{name}</h3>
      <motion.p style={reduced ? undefined : { x }}>{items.join(", ")}</motion.p>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className={styles.section}>
      <Rule />
      <div className={styles.skills}>
        <h2 className={styles.heading} id="skills-heading"><Reveal>Tools I use</Reveal></h2>
        <div>
          {skills.map(skill => <Group key={skill.name} {...skill} />)}
        </div>
      </div>
    </section>
  );
}
