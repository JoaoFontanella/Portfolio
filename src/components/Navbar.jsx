import React, { useEffect, useState } from "react";
import "../styles/Navbar.css";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { getLocaleContent } from "../content/portfolioContent";
import { useLocale } from "../contexts/localeContextValue";
import { HOME_SECTIONS } from "../content/navigation";

const LOCALES = [
  { value: "pt-BR", short: "PT" },
  { value: "en-US", short: "EN" },
];

function useActiveSection(enabled) {
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    if (!enabled) return undefined;

    const elements = HOME_SECTIONS.map(({ id }) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [enabled]);

  return activeId;
}

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { locale, setLocale } = useLocale();
  const navContent = getLocaleContent(locale).navbar;
  const isHome = location.pathname === "/";
  const activeSection = useActiveSection(isHome);

  // Close the mobile menu whenever the route, hash or language changes.
  const navKey = `${location.pathname}${location.hash}|${locale}`;
  const [lastNavKey, setLastNavKey] = useState(navKey);
  if (navKey !== lastNavKey) {
    setLastNavKey(navKey);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  const currentProps = (isCurrent) => (isCurrent ? { "aria-current": "location" } : {});

  return (
    <nav className={`site-nav ${menuOpen ? "site-nav--open" : ""}`} aria-label={navContent.ariaLabel}>
      <div className="site-nav__inner">
        <Link to="/#hero" className="site-nav__brand">
          João Fontanella
        </Link>

        <div id="site-nav-links" className={`nav-links ${menuOpen ? "active" : ""}`}>
          {HOME_SECTIONS.map(({ id, key }) => (
            <Link key={id} to={`/#${id}`} {...currentProps(isHome && activeSection === id)}>
              {navContent.links[key]}
            </Link>
          ))}
          <span className="nav-links__divider" aria-hidden="true" />
          <Link to="/experiencia" {...(location.pathname === "/experiencia" ? { "aria-current": "page" } : {})}>
            {navContent.links.experience}
          </Link>
        </div>

        <div className="site-nav__actions">
          <div className="locale-switch" role="group" aria-label={navContent.languageLabel}>
            {LOCALES.map(({ value, short }) => (
              <button
                key={value}
                type="button"
                aria-pressed={locale === value}
                title={value === "pt-BR" ? navContent.languageOptions.ptBR : navContent.languageOptions.enUS}
                onClick={() => setLocale(value)}
              >
                {short}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="nav-icon-button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? navContent.themeToggle.light : navContent.themeToggle.dark}
            title={theme === "dark" ? navContent.themeToggle.lightTitle : navContent.themeToggle.darkTitle}
          >
            {theme === "dark" ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="nav-icon-button menu-toggle"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="site-nav-links"
            aria-label={navContent.menuLabel}
          >
            {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </nav>
  );
}
