import React from "react";
import "../styles/Contato.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import SectionHeader from "./SectionHeader";
import { getLocaleContent } from "../content/portfolioContent";
import { useLocale } from "../contexts/localeContextValue";

export default function Contato() {
  const { locale } = useLocale();
  const content = getLocaleContent(locale).contact;

  const channels = [
    {
      label: "E-mail",
      value: content.email,
      href: `mailto:${content.email}`,
      icon: <FaEnvelope aria-hidden="true" />,
    },
    {
      label: "WhatsApp",
      value: content.whatsapp,
      href: content.whatsappUrl,
      icon: <FaWhatsapp aria-hidden="true" />,
      external: true,
    },
    {
      label: "GitHub",
      value: "JoaoFontanella",
      href: "https://github.com/JoaoFontanella",
      icon: <FaGithub aria-hidden="true" />,
      external: true,
    },
    {
      label: "LinkedIn",
      value: "João Victor Macan Fontanella",
      href: "https://www.linkedin.com/in/jo%C3%A3o-victor-macan-fontanella",
      icon: <FaLinkedin aria-hidden="true" />,
      external: true,
    },
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="section-shell contact-layout">
        <SectionHeader eyebrow={content.eyebrow} title={content.title} description={content.description} />

        <ul className="contact-list">
          {channels.map(({ label, value, href, icon, external }) => (
            <li key={label}>
              <a
                className="contact-row"
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="contact-row__label">
                  {icon}
                  {label}
                </span>
                <span className="contact-row__value">{value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
