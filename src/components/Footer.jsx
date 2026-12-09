import React from "react";
import "../styles/Footer.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
import { getLocaleContent } from "../content/portfolioContent";
import { HOME_SECTIONS } from "../content/navigation";
import { useLocale } from "../contexts/localeContextValue";

export default function Footer() {
  const { locale } = useLocale();
  const content = getLocaleContent(locale);
  const footer = content.footer;
  const links = content.navbar.links;
  const contact = content.contact;

  const channels = [
    { label: footer.emailLabel, href: `mailto:${contact.email}`, icon: <FaEnvelope aria-hidden="true" /> },
    { label: "WhatsApp", href: contact.whatsappUrl, icon: <FaWhatsapp aria-hidden="true" />, external: true },
    { label: "GitHub", href: "https://github.com/JoaoFontanella", icon: <FaGithub aria-hidden="true" />, external: true },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jo%C3%A3o-victor-macan-fontanella",
      icon: <FaLinkedin aria-hidden="true" />,
      external: true,
    },
  ];

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <p className="site-footer__name">João Fontanella</p>
          <p>{footer.brandDescription}</p>
        </div>

        <nav className="site-footer__column" aria-labelledby="footer-nav-title">
          <h2 id="footer-nav-title">{footer.mapLabel}</h2>
          <ul>
            {HOME_SECTIONS.map(({ id, key }) => (
              <li key={id}>
                <Link to={`/#${id}`}>{links[key]}</Link>
              </li>
            ))}
            <li>
              <Link to="/experiencia">{links.experience}</Link>
            </li>
          </ul>
        </nav>

        <div className="site-footer__column">
          <h2>{footer.contactLabel}</h2>
          <ul>
            {channels.map(({ label, href, icon, external }) => (
              <li key={label}>
                <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {icon}
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="site-footer__bottom">
        <span>{footer.bottomRights}</span>
        <span>{footer.bottomStack}</span>
        <button type="button" className="text-link site-footer__top" onClick={scrollToTop}>
          {footer.backToTop}
        </button>
      </div>
    </footer>
  );
}
