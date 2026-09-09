import React from "react";
import "../styles/Skills.css";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { getLocaleContent } from "../content/portfolioContent";
import { useLocale } from "../contexts/LocaleContext";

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
    name: "NodeJS",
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
    name: "Github",
    icon: "/icons/Github-Dark.svg",
  },
  {
    name: "N8N",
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
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <Reveal key={index} className="skill-card" delay={index * 0.03}>
              <img src={skill.icon} alt={skill.name} />
              <span>{skill.name}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}