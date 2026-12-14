import React, { useEffect } from "react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import "../styles/Experiencia.css";
import SectionHeader from "../components/SectionHeader";
import { getLocaleContent } from "../content/portfolioContent";
import { useLocale } from "../contexts/localeContextValue";

function DurationMeter({ meter }) {
  const reduceMotion = useReducedMotion();
  const segments = Array.from({ length: meter.total }, (_, index) => {
    if (index < meter.done) return "done";
    if (index < meter.done + meter.current) return "current";
    return "todo";
  });

  return (
    <div className="exp-meter">
      <Motion.div
        className="exp-meter__track"
        role="img"
        aria-label={meter.label}
        initial="empty"
        whileInView="filled"
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ staggerChildren: reduceMotion ? 0 : 0.09, delayChildren: 0.15 }}
      >
        {segments.map((state, index) => (
          <Motion.span
            key={index}
            className={`exp-meter__segment exp-meter__segment--${state}`}
            variants={
              reduceMotion || state === "todo"
                ? undefined
                : {
                    empty: { scaleX: 0 },
                    filled: { scaleX: 1, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
                  }
            }
          />
        ))}
      </Motion.div>
      <span className="exp-meter__label" aria-hidden="true">
        {meter.label}
      </span>
    </div>
  );
}

export default function Experiencia() {
  const { locale } = useLocale();
  const content = getLocaleContent(locale).experience;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="experiencia">
      <div className="container">
        <SectionHeader eyebrow={content.eyebrow} title={content.title} description={content.description} />

        {content.groups.map((group) => (
          <div className="exp-group" key={group.id} role="group" aria-labelledby={`exp-${group.id}`}>
            <h2 className="exp-group__title" id={`exp-${group.id}`}>
              {group.title}
            </h2>

            <ol className="exp-list">
              {group.items.map((item) => (
                <li className="exp-entry" key={item.title}>
                  <div className="exp-entry__meta">
                    <p className="exp-entry__org">{item.org}</p>
                    {item.status && <p className="exp-entry__status">{item.status}</p>}
                    {item.meter && <DurationMeter meter={item.meter} />}
                  </div>

                  <div className="exp-entry__body">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
