import React from "react";
import "../styles/Certificados.css";
import AnimatedText from "./AnimatedText";
import Reveal from "./Reveal";
import { getLocaleContent } from "../content/portfolioContent";
import { useLocale } from "../contexts/LocaleContext";

export default function Certificados() {
  const { locale } = useLocale();
  const content = getLocaleContent(locale).experience;

  return (
    <section id="certificates" className="certificados-section">
      <div className="certificados-shell">
        <div className="certificados-intro">
          <span className="section-kicker">{content.certificatesEyebrow}</span>
          <h2>
            <AnimatedText text={content.certificatesTitle} />
          </h2>
          <p>
            <AnimatedText text={content.certificatesDescription} />
          </p>
        </div>

        <div className="certificados-grid">
          {content.certificates.map((cert, index) => (
            <Reveal className="certificado-card" key={cert.title} delay={index * 0.08}>
              <div>
                <span className="certificado-card__meta">{cert.institution} · {cert.year}</span>
                <h3>
                  <AnimatedText text={cert.title} />
                </h3>
                <p>{locale === "pt-BR" ? `Carga horária: ${cert.hours}` : `Hours: ${cert.hours}`}</p>
              </div>
              <a href={cert.link} target="_blank" rel="noopener noreferrer" className="certificado-link">
                {content.certificateLink}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
