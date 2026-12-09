import React from "react";
import "../styles/Skills.css";
import SectionHeader from "./SectionHeader";
import { getLocaleContent } from "../content/portfolioContent";
import { useLocale } from "../contexts/localeContextValue";

const skills = [
  {
    name: "React",
    icon: "/icons/React-Dark.svg",
  },
  {
    name: "JavaScript",
    icon: "/icons/JavaScript.svg",
  },
  {
    name: "HTML",
    icon: "/icons/HTML.svg",
  },
  {
    name: "CSS",
    icon: "/icons/CSS.svg",
  },
  {
    name: "Node.js",
    icon: "/icons/NodeJS-Dark.svg",
  },
  {
    name: "Python",
    icon: "/icons/Python-Dark.svg",
  },
  {
    name: "PostgreSQL",
    icon: "/icons/PostgreSQL-Dark.svg",
  },
  {
    name: "MySQL",
    icon: "/icons/MySQL-Dark.svg",
  },
  {
    name: "Docker",
    icon: "/icons/Docker.svg",
  },
  {
    name: "Git",
    icon: "/icons/Git.svg",
  },
  {
    name: "GitHub",
    icon: "/icons/Github-Dark.svg",
  },
  {
    name: "n8n",
    icon: "https://raw.githubusercontent.com/syvixor/skills-icons/d5b505c32ef7da9a6e27653bad4165a01348d3b0/icons/n8n.svg",
  },
];

export default function Skills() {
  const { locale } = useLocale();
  const content = getLocaleContent(locale).skills;

  return (
    <section id="skills" className="skills-section">
      <div className="section-shell">
        <SectionHeader eyebrow={content.eyebrow} title={content.title} />
        <ul className="skills-grid">
          {skills.map((skill) => (
            <li key={skill.name} className="skill-card">
              <img src={skill.icon} alt="" aria-hidden="true" loading="lazy" />
              <span>{skill.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}