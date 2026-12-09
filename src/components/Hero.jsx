import React, { useEffect, useState } from "react";
import "../styles/Hero.css";
import AnimatedText from "./AnimatedText";
import { Link } from "react-router-dom";
import { FaGithub } from "react-icons/fa";
import Reveal from "./Reveal";
import { getLocaleContent } from "../content/portfolioContent";
import { useLocale } from "../contexts/localeContextValue";

const GITHUB_PROFILE_URL = "https://github.com/JoaoFontanella";
const GITHUB_PROFILE_API = "https://api.github.com/users/JoaoFontanella";

function GithubProfilePreview({ locale }) {
  const [profile, setProfile] = useState(null);
  const [status, setStatus] = useState("loading");
  const [retryCount, setRetryCount] = useState(0);
  const isPortuguese = locale === "pt-BR";

  useEffect(() => {
    const controller = new AbortController();

    async function loadProfile() {
      try {
        const response = await fetch(GITHUB_PROFILE_API, {
          headers: { Accept: "application/vnd.github+json" },
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`GitHub profile request failed: ${response.status}`);
        }

        const data = await response.json();
        if (
          !data ||
          typeof data.login !== "string" ||
          data.login.toLowerCase() !== "joaofontanella" ||
          typeof data.avatar_url !== "string"
        ) {
          throw new Error("GitHub returned an invalid profile.");
        }

        const counts = [data.public_repos, data.followers, data.following];
        if (!counts.every((count) => Number.isInteger(count) && count >= 0)) {
          throw new Error("GitHub returned invalid profile statistics.");
        }

        const avatarUrl = new URL(data.avatar_url);
        if (avatarUrl.protocol !== "https:" || avatarUrl.hostname !== "avatars.githubusercontent.com") {
          throw new Error("GitHub returned an invalid avatar URL.");
        }

        setProfile({
          login: data.login,
          name: typeof data.name === "string" && data.name.trim() ? data.name.trim() : data.login,
          avatarUrl: avatarUrl.href,
          bio: typeof data.bio === "string" ? data.bio : "",
          publicRepos: data.public_repos,
          followers: data.followers,
          following: data.following,
        });
        setStatus("success");
      } catch (error) {
        if (error?.name === "AbortError") {
          return;
        }

        setProfile(null);
        setStatus("error");
      }
    }

    loadProfile();
    return () => controller.abort();
  }, [retryCount]);

  const retry = () => {
    setStatus("loading");
    setRetryCount((count) => count + 1);
  };

  const formatCount = (value) => new Intl.NumberFormat(locale).format(value);

  return (
    <aside
      className="github-preview"
      aria-label={isPortuguese ? "Perfil público do GitHub" : "Public GitHub profile"}
      aria-busy={status === "loading"}
    >
      <div className="github-preview__header">
        <span className="github-preview__brand">
          <FaGithub aria-hidden="true" />
          GitHub
        </span>
        <span className="github-preview__kind">
          {isPortuguese ? "Perfil público" : "Public profile"}
        </span>
      </div>

      {status === "loading" && (
        <div className="github-preview__message" role="status">
          {isPortuguese ? "Carregando perfil..." : "Loading profile..."}
        </div>
      )}

      {status === "error" && (
        <div className="github-preview__message github-preview__message--error" role="alert">
          <p>
            {isPortuguese
              ? "Não foi possível carregar os dados do GitHub agora."
              : "GitHub profile data could not be loaded right now."}
          </p>
          <div className="github-preview__error-actions">
            <a href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer">
              {isPortuguese ? "Abrir perfil" : "Open profile"}
            </a>
            <button type="button" onClick={retry}>
              {isPortuguese ? "Tentar novamente" : "Try again"}
            </button>
          </div>
        </div>
      )}

      {status === "success" && profile && (
        <div className="github-preview__content">
          <div className="github-preview__identity">
            <img
              className="github-preview__avatar"
              src={profile.avatarUrl}
              alt={isPortuguese ? `Foto de perfil de ${profile.name}` : `${profile.name}'s profile picture`}
            />
            <div className="github-preview__name">
              <h3>{profile.name}</h3>
              <span>@{profile.login}</span>
            </div>
          </div>

          {profile.bio && <p className="github-preview__bio">{profile.bio}</p>}

          <dl className="github-preview__stats">
            <div>
              <dt>{isPortuguese ? "Repositórios" : "Repositories"}</dt>
              <dd>{formatCount(profile.publicRepos)}</dd>
            </div>
            <div>
              <dt>{isPortuguese ? "Seguidores" : "Followers"}</dt>
              <dd>{formatCount(profile.followers)}</dd>
            </div>
            <div>
              <dt>{isPortuguese ? "Seguindo" : "Following"}</dt>
              <dd>{formatCount(profile.following)}</dd>
            </div>
          </dl>

          <a
            className="github-preview__link"
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {isPortuguese ? "Ver perfil no GitHub" : "View GitHub profile"}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      )}
    </aside>
  );
}

export default function Hero() {
  const { locale } = useLocale();
  const content = getLocaleContent(locale).hero;

  return (
    <section id="hero" className="hero-section">
      <div className="hero-container">
        <Reveal className="hero-text">
          <span className="eyebrow">{content.eyebrow}</span>
          <h1 id="h1-hero">
            <AnimatedText text={content.title} />
          </h1>
          <h2 id="h2-hero">
            <AnimatedText text={content.subtitle} />
          </h2>
          <p id="p-hero">
            <AnimatedText text={content.description} />
          </p>
          <div className="hero-buttons">
            <Link to="/#projects" className="btn-primary">
              {content.primaryAction}
            </Link>
            <Link to="/experiencia" className="btn-secondary">
              {content.secondaryAction}
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <GithubProfilePreview locale={locale} />
        </Reveal>
      </div>
    </section>
  );
}