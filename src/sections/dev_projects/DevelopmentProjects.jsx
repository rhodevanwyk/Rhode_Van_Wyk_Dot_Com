import { useEffect, useState } from "react";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../des_projects/projects.css";
import "./development-projects.css";

import LeftPatternImg from "../../assets/graphic_2.png";
import RightPatternImg from "../../assets/graphic_2.png";

const repositories = [
  {
    name: "PHP_REST_API",
    displayName: "PHP REST API",
    href: "https://github.com/rhodevanwyk/PHP_REST_API",
  },
  {
    name: "Full_Stack_Authentication_System",
    displayName: "Full Stack Authentication System",
    href: "https://github.com/rhodevanwyk/Full_Stack_Authentication_System",
  },
  {
    name: "A_Simple_Calendar_App",
    displayName: "A Simple Calendar App",
    href: "https://github.com/rhodevanwyk/A_Simple_Calendar_App",
  },
  {
    name: "An_Unofficial_Pokemon_Archive",
    displayName: "An Unofficial Pokemon Archive",
    href: "https://github.com/rhodevanwyk/An_Unofficial_Pokemon_Archive",
  },
];

const repositoryCachePrefix = "github-repository:";

export default function DevelopmentProjects() {
  const [repositoryResults, setRepositoryResults] = useState({});

  useEffect(() => {
    let active = true;

    Promise.all(
      repositories.map(async (repository) => [
        repository.name,
        await fetchRepository(repository),
      ]),
    ).then((results) => {
      if (active) {
        setRepositoryResults(Object.fromEntries(results));
      }
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="dev_projects" className="projects projects--development">
      <div className="projects__content">
        <header className="projects__header">
          <div className="projects__wordmark" aria-label="Work">
            <span
              className="projects__word projects__word--outline projects__word--left"
              aria-hidden="true"
            >
              WORK
            </span>

            <span className="projects__word projects__word--solid">WORK</span>

            <span
              className="projects__word projects__word--outline projects__word--right"
              aria-hidden="true"
            >
              WORK
            </span>
          </div>

          <div className="projects__title-strip">
            <h2 className="projects__title text-trim">DEVELOPMENT PROJECTS</h2>
          </div>

          <div
            className="projects__pattern projects__pattern--left"
            aria-hidden="true"
          >
            <img src={LeftPatternImg} alt="" />
          </div>

          <div
            className="projects__pattern projects__pattern--right"
            aria-hidden="true"
          >
            <img src={RightPatternImg} alt="" />
          </div>
        </header>

        <div className="projects__gallery">
          <div className="projects__row projects__row--two">
            {repositories.slice(0, 2).map((repository) => (
              <RepositoryCard
                key={repository.name}
                repository={repository}
                result={repositoryResults[repository.name]}
              />
            ))}

            <a
              className="projects__more-button projects__more-button--github"
              href="https://github.com/rhodevanwyk"
              target="_blank"
              rel="noreferrer"
              aria-label="View more development projects on GitHub"
            >
              <span className="projects__more-label">
                <span>VIEW</span>
                <span>MORE</span>
              </span>
              <span className="projects__github-icon" aria-hidden="true">
                <FontAwesomeIcon icon={faGithub} />
              </span>
            </a>

            {repositories.slice(2).map((repository) => (
              <RepositoryCard
                key={repository.name}
                repository={repository}
                result={repositoryResults[repository.name]}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function RepositoryCard({ repository, result }) {
  const metadata = result?.data;
  const repositoryUrl = metadata?.htmlUrl || repository.href;
  const title = metadata?.name || repository.displayName;
  const description =
    result?.status === "error"
      ? "Repository details are unavailable."
      : result?.status === "success"
        ? metadata.description || "No description provided."
        : "Loading repository details...";

  return (
    <article className="projects__card projects__repository-card">
      <div className="projects__repository-header">
        <FontAwesomeIcon
          className="projects__repository-github-icon"
          icon={faGithub}
          aria-hidden="true"
        />
        <a
          className="projects__repository-title"
          href={repositoryUrl}
          target="_blank"
          rel="noreferrer"
        >
          {title}
        </a>
        <span className="projects__repository-visibility">Public</span>
      </div>

      <p className="projects__repository-description">{description}</p>

      <div className="projects__repository-footer">
        <div className="projects__repository-stats">
          {metadata?.language && (
            <span className="projects__repository-language">
              <span
                className="projects__repository-language-dot"
                style={{
                  "--repo-language-color": getLanguageColor(metadata.language),
                }}
              />
              {metadata.language}
            </span>
          )}
          {metadata && (
            <>
              <span>★ {metadata.stars.toLocaleString()}</span>
              <span>Forks {metadata.forks.toLocaleString()}</span>
            </>
          )}
        </div>

        <div className="projects__repository-links">
          <a href={repositoryUrl} target="_blank" rel="noreferrer">
            Repository
          </a>
          {metadata?.homepage && (
            <a href={metadata.homepage} target="_blank" rel="noreferrer">
              Live
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

async function fetchRepository(repository) {
  const cachedMetadata = readCachedRepository(repository);
  if (cachedMetadata) {
    return { status: "success", data: cachedMetadata };
  }

  try {
    const response = await fetch(
      `https://api.github.com/repos/rhodevanwyk/${encodeURIComponent(repository.name)}`,
      { headers: { Accept: "application/vnd.github+json" } },
    );

    if (!response.ok) {
      throw new Error(`GitHub API returned ${response.status}`);
    }

    const responseData = await response.json();
    const htmlUrl = safeHttpUrl(responseData.html_url);
    if (!htmlUrl || typeof responseData.name !== "string") {
      throw new Error("GitHub API returned invalid repository data");
    }

    const metadata = {
      name: responseData.name,
      htmlUrl,
      description:
        typeof responseData.description === "string"
          ? responseData.description
          : "",
      language:
        typeof responseData.language === "string"
          ? responseData.language
          : null,
      stars: Number.isFinite(responseData.stargazers_count)
        ? responseData.stargazers_count
        : 0,
      forks: Number.isFinite(responseData.forks_count)
        ? responseData.forks_count
        : 0,
      homepage: safeHttpUrl(responseData.homepage),
    };

    writeCachedRepository(repository, metadata);
    return { status: "success", data: metadata };
  } catch (error) {
    console.error(`Unable to load GitHub repository ${repository.name}.`, error);
    return { status: "error", error };
  }
}

function readCachedRepository(repository) {
  try {
    const cachedValue = sessionStorage.getItem(
      `${repositoryCachePrefix}${repository.name}`,
    );
    if (!cachedValue) return null;

    const cachedMetadata = JSON.parse(cachedValue);
    if (
      typeof cachedMetadata.name === "string" &&
      safeHttpUrl(cachedMetadata.htmlUrl) &&
      Number.isFinite(cachedMetadata.stars) &&
      Number.isFinite(cachedMetadata.forks)
    ) {
      return cachedMetadata;
    }

    sessionStorage.removeItem(`${repositoryCachePrefix}${repository.name}`);
  } catch (error) {
    console.warn(`Unable to read cached repository ${repository.name}.`, error);
  }

  return null;
}

function writeCachedRepository(repository, metadata) {
  try {
    sessionStorage.setItem(
      `${repositoryCachePrefix}${repository.name}`,
      JSON.stringify(metadata),
    );
  } catch (error) {
    console.warn(`Unable to cache repository ${repository.name}.`, error);
  }
}

function safeHttpUrl(value) {
  if (typeof value !== "string") return null;

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function getLanguageColor(language) {
  const languageColors = {
    CSS: "#563d7c",
    HTML: "#e34c26",
    JavaScript: "#f1e05a",
    PHP: "#4F5D95",
    Python: "#3572A5",
    TypeScript: "#3178c6",
  };

  return languageColors[language] || "#ffffff";
}
