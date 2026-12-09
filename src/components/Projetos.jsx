import React, { useCallback, useEffect, useRef, useState } from "react";
import "../styles/Projetos.css";
import SectionHeader from "./SectionHeader";
import {
  GitHubIcon,
  VercelIcon,
  ReactIcon,
  NodeIcon,
  SupabaseIcon,
  RenderIcon,
  PostgreSQLIcon,
  PythonIcon,
  PHPIcon,
  FigmaIcon,
  GitIcon,
  N8nIcon,
  DockerIcon,
  OpenAIIcon,
  LinuxIcon,
  HostingerIcon,
  CloudflareIcon,
  OracleIcon,
} from "./icons";
import { getLocaleContent } from "../content/portfolioContent";
import { useLocale } from "../contexts/localeContextValue";

function renderTechIcon(techName) {
  switch (techName) {
    case "React":
      return <ReactIcon key={techName} />;
    case "Node.js":
      return <NodeIcon key={techName} />;
    case "Supabase":
      return <SupabaseIcon key={techName} />;
    case "Render":
      return <RenderIcon key={techName} />;
    case "PostgreSQL":
      return <PostgreSQLIcon key={techName} />;
    case "Python":
      return <PythonIcon key={techName} />;
    case "PHP":
      return <PHPIcon key={techName} />;
    case "Figma":
      return <FigmaIcon key={techName} />;
    case "Git":
      return <GitIcon key={techName} />;
    case "Vercel":
      return <VercelIcon key={techName} />;
    case "n8n":
      return <N8nIcon key={techName} />;
    case "Docker":
      return <DockerIcon key={techName} />;
    case "OpenAI":
      return <OpenAIIcon key={techName} />;
    case "Linux":
      return <LinuxIcon key={techName} />;
    case "Hostinger":
      return <HostingerIcon key={techName} />;
    case "Cloudflare":
      return <CloudflareIcon key={techName} />;
    case "Oracle Cloud":
      return <OracleIcon key={techName} />;
    default:
      return null;
  }
}

function ProjectModal({ project, closeLabel, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeRef.current?.focus();

    const handleKey = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("keydown", handleKey);
      previousFocus?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="project-modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="project-modal__close"
          aria-label={closeLabel}
          onClick={onClose}
        >
          ×
        </button>
        <h3 id="project-modal-title">{project.name}</h3>
        <p>{project.fullDesc}</p>
        <ul className="project-tech project-tech--modal" >
          {project.tech.map((techName) => (
            <li key={techName}>
              <span aria-hidden="true">{renderTechIcon(techName)}</span>
              {techName}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Projetos() {
  const { locale } = useLocale();
  const content = getLocaleContent(locale).projects;
  const [selectedProject, setSelectedProject] = useState(null);
  const techLabel = locale === "pt-BR" ? "Tecnologias" : "Technologies";
  const closeModal = useCallback(() => setSelectedProject(null), []);

  return (
    <section id="projects" className="projects-section">
      <div className="section-shell">
        <SectionHeader eyebrow={content.eyebrow} title={content.title} />

        <ul className="projects-list">
          {content.items.map((p) => (
            <li key={p.name} className="project-row">
              <div className="project-row__meta">
                <p className={p.team ? "project-row__team" : undefined}>{p.team ? content.team : content.solo}</p>
                <p>{p.category || (p.repoPrivate ? content.privateRepo : content.publicRepo)}</p>
              </div>

              <div className="project-row__body">
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                {p.fullDesc && (
                  <button
                    type="button"
                    className="text-link project-row__more"
                    onClick={() => setSelectedProject(p)}
                  >
                    {content.moreInfo}
                  </button>
                )}
                <ul className="project-tech" aria-label={techLabel}>
                  {p.tech.map((techName) => (
                    <li key={techName}>
                      <span aria-hidden="true">{renderTechIcon(techName)}</span>
                      {techName}
                    </li>
                  ))}
                </ul>
              </div>

              {(!p.repoPrivate || p.deploy) && (
                <div className="project-row__links">
                  {!p.repoPrivate && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-code">
                      <GitHubIcon />
                      {content.code}
                    </a>
                  )}
                  {p.deploy && (
                    <a href={p.deploy} target="_blank" rel="noopener noreferrer" className="btn-deploy">
                      {!p.hideDeployIcon && <VercelIcon />}
                      {p.deployLabel || content.deploy}
                    </a>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>

        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            closeLabel={content.close}
            onClose={closeModal}
          />
        )}
      </div>
    </section>
  );
}
