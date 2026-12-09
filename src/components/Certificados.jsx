import React from "react";
import "../styles/Certificados.css";
import SectionHeader from "./SectionHeader";
import { getLocaleContent } from "../content/portfolioContent";
import { useLocale } from "../contexts/localeContextValue";

export default function Certificados() {
  const { locale } = useLocale();
  const content = getLocaleContent(locale).experience;
  const hoursLabel = locale === "pt-BR" ? "Carga horária" : "Hours";

  return (
    <section id="certificates" className="certificados-section">
      <div className="section-shell">
        <SectionHeader
          eyebrow={content.certificatesEyebrow}
          title={content.certificatesTitle}
          description={content.certificatesDescription}
        />

        <ul className="cert-list">
          {content.certificates.map((cert) => (
            <li className="cert-entry" key={cert.title}>
              <div className="cert-entry__meta">
                <p className="cert-entry__org">{cert.institution}</p>
                <p className="cert-entry__detail">
                  {cert.year}, {hoursLabel.toLowerCase()} {cert.hours}
                </p>
              </div>

              <h3 className="cert-entry__title">{cert.title}</h3>

              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link cert-entry__link"
                aria-label={`${content.certificateLink}: ${cert.title}`}
              >
                {content.certificateLink}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
