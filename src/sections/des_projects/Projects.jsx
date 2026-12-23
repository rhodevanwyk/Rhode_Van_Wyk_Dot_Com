import { faBehance } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./projects.css";

import LeftPatternImg from "../../assets/graphic.png";
import RightPatternImg from "../../assets/graphic.png";

const projects = [
  {
    id: "260155933",
    title: "Behance project 260155933",
    src: "https://www.behance.net/embed/project/260155933?ilo0=1",
  },
  {
    id: "255882911",
    title: "Behance project 255882911",
    src: "https://www.behance.net/embed/project/255882911?ilo0=1",
  },
  {
    id: "259685687",
    title: "Behance project 259685687",
    src: "https://www.behance.net/embed/project/259685687?ilo0=1",
  },
  {
    id: "259697523",
    title: "Behance project 259697523",
    src: "https://www.behance.net/embed/project/259697523?ilo0=1",
  },
  {
    id: "259689175",
    title: "Behance project 259689175",
    src: "https://www.behance.net/embed/project/259689175?ilo0=1",
  },
  {
    id: "259688593",
    title: "Behance project 259688593",
    src: "https://www.behance.net/embed/project/259688593?ilo0=1",
  },
  {
    id: "255882415",
    title: "Behance project 255882415",
    src: "https://www.behance.net/embed/project/255882415?ilo0=1",
  },
];

export default function Projects() {
  return (
    <section id="des_projects" className="projects projects--design">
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
            <h2 className="projects__title text-trim">DESIGN PROJECTS</h2>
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
              className="projects__more-button projects__more-button--behance"
              href="https://www.behance.net/rhodevanwyk"
              target="_blank"
              rel="noreferrer"
              aria-label="View more work on Behance"
            >
              <span className="projects__more-label">
                <span>VIEW</span>
                <span>MORE</span>
              </span>
              <span className="projects__behance-icon" aria-hidden="true">
                <FontAwesomeIcon icon={faBehance} />
              </span>
            </a>

            <ProjectCard project={projects[5]} />
            <ProjectCard project={projects[6]} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="projects__card">
      {project?.src ? (
        <iframe
          className="projects__embed"
          src={project.src}
          title={project.title}
          allowFullScreen
          loading="lazy"
          allow="clipboard-write"
          referrerPolicy="strict-origin-when-cross-origin"
          scrolling="no"
        />
      ) : project?.image ? (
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