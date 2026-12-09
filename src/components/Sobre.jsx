import React from "react";
import "../styles/Sobre.css";
import SectionHeader from "./SectionHeader";
import { getLocaleContent } from "../content/portfolioContent";
import { useLocale } from "../contexts/localeContextValue";

export default function Sobre() {
  const { locale } = useLocale();
  const content = getLocaleContent(locale).about;
  const [first, ...others] = content.paragraphs;
  const splitAt = first.indexOf(". ");
  const lead = splitAt > 0 ? first.slice(0, splitAt + 1) : first;
  const rest = splitAt > 0 ? [first.slice(splitAt + 2), ...others] : others;

  return (
    <section id="about" className="about-section">
      <div className="section-shell about-layout">
        <SectionHeader eyebrow={content.eyebrow} title={content.title} />

        <div className="about-text">
          <p className="about-text__lead">{lead}</p>
          {rest.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
