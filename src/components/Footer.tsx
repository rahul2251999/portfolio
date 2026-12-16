import { ArrowUpRight } from "lucide-react";
import { githubUrl } from "./PortfolioSection";
import styles from "./portfolio.module.css";

const socialLinks = [
  ["GitHub", githubUrl],
  ["LinkedIn", "https://www.linkedin.com/in/rahulpodugu/"],
  ["LeetCode", "https://leetcode.com/u/rahulpodugu2/"],
  ["Instagram", "https://www.instagram.com/rahul_podugu/"],
  ["X", "https://x.com/rahulku67492929"],
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} Rahul Podugu</p>
      <nav aria-label="Social profiles">
        {socialLinks.map(([name, url]) => (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer">
            {name} <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        ))}
      </nav>
    </footer>
  );
}
