import "./projects.css";

import LeftPatternImg from "../../assets/graphic.png";
import RightPatternImg from "../../assets/graphic.png";

const projects = [
  {
    id: 1,
    title: "Project One",
    image: null,
  },
  {
    id: 2,
    title: "Project Two",
    image: null,
  },
  {
    id: 3,
    title: "Project Three",
    image: null,
  },
  {
    id: 4,
    title: "Project Four",
    image: null,
  },
  {
    id: 5,
    title: "Project Five",
    image: null,
  },
  {
    id: 6,
    title: "Project Six",
    image: null,
  },
  {
    id: 7,
    title: "Project Seven",
    image: null,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="projects__content">
        {/* =====================================================
            HEADER
            ===================================================== */}
        <header className="projects__header">
          <div className="projects__wordmark" aria-label="Work">
            <span
              className="projects__word projects__word--outline projects__word--left"
              aria-hidden="true"
            >
              WORK
            </span>

            <span className="projects__word projects__word--solid">
              WORK
            </span>

            <span
              className="projects__word projects__word--outline projects__word--right"
              aria-hidden="true"
            >
              WORK
            </span>
          </div>

          <div className="projects__title-strip">
            <h2 className="projects__title text-trim">PROJECTS</h2>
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

        {/* =====================================================
            PROJECT GRID
            ===================================================== */}
        <div className="projects__gallery">
          <div className="projects__row projects__row--one">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <div className="projects__row projects__row--two">
            <ProjectCard project={projects[3]} />
            <ProjectCard project={projects[4]} />

            <a
              className="projects__more-button"
              href="https://www.behance.net/your-behance-username"
              target="_blank"
              rel="noreferrer"
              aria-label="View more work on Behance"
            >
              <span>VIEW</span>
              <span>MORE</span>
            </a>

            <ProjectCard project={projects[5]} />
            <ProjectCard project={projects[6]} />
          </div>

          <div className="projects__row projects__row--three">
            <ProjectCard project={projects[0]} />
            <ProjectCard project={projects[1]} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="projects__card">
      {project?.image ? (
        <img
          className="projects__image"
          src={project.image}
          alt={project.title}
        />
      ) : (
        <div
          className="projects__placeholder"
          role="img"
          aria-label={`${project?.title || "Project"} placeholder`}
        />
      )}
    </article>
  );
}