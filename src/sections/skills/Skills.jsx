import {
  faCss3Alt,
  faFigma,
  faGithub,
  faGitlab,
  faHtml5,
  faJs,
  faLinux,
  faMicrosoft,
  faNotion,
  faPhp,
  faReact,
  faWindows,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  siDavinciresolve,
  siGimp,
  siInkscape,
  siMysql,
} from "simple-icons";
import "../des_projects/projects.css";
import "./skills.css";

const skills = [
  { name: "Figma", icon: faFigma },
  { name: "GIMP", simpleIcon: siGimp },
  { name: "VS Code", customIcon: "vscode" },
  { name: "PHP", icon: faPhp },
  { name: "React", icon: faReact },
  { name: "CSS", icon: faCss3Alt },
  { name: "HTML", icon: faHtml5 },
  { name: "GitHub", icon: faGithub },
  { name: "GitLab", icon: faGitlab },
  { name: "JavaScript", icon: faJs },
  { name: "MySQL", simpleIcon: siMysql },
  { name: "Notion", icon: faNotion },
  { name: "Inkscape", simpleIcon: siInkscape },
  { name: "DaVinci Resolve", simpleIcon: siDavinciresolve },
  { name: "Microsoft Office", icon: faMicrosoft },
  { name: "Linux", icon: faLinux },
  { name: "Windows", icon: faWindows },
  { name: "CLI", customIcon: "terminal" },
];

const skillRows = Array.from({ length: 3 }, (_, row) =>
  skills.slice(row * 6, row * 6 + 6),
);

export default function Skills() {
  return (
    <section id="skills" className="projects projects--skills">
      <div className="projects__content">
        <header className="projects__header">
          <div className="projects__wordmark" aria-label="Skills">
            <span
              className="projects__word projects__word--outline projects__word--left"
              aria-hidden="true"
            >
              SKILLS
            </span>

            <span className="projects__word projects__word--solid">SKILLS</span>

            <span
              className="projects__word projects__word--outline projects__word--right"
              aria-hidden="true"
            >
              SKILLS
            </span>
          </div>

          <div className="projects__title-strip">
            <h2 className="projects__title text-trim">
              STACK, SOFTWARE &amp; EVERYTHING
            </h2>
          </div>
        </header>

        <div className="projects__gallery skills__gallery">
          <div className="skills__rows">
            {skillRows.map((row, index) => (
              <div className="skills__row" key={index}>
                <div className="skills__grid">
                  {row.map((skill) => (
                    <div className="skills__circle" key={skill.name}>
                      <SkillLogo skill={skill} />
                      <span className="skills__label">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillLogo({ skill }) {
  if (skill.icon) {
    return (
      <FontAwesomeIcon
        className="skills__logo"
        icon={skill.icon}
        role="img"
        aria-label={skill.name}
      />
    );
  }

  if (skill.simpleIcon) {
    return (
      <svg
        className="skills__logo"
        viewBox="0 0 24 24"
        role="img"
        aria-label={skill.name}
      >
        <path d={skill.simpleIcon.path} />
      </svg>
    );
  }

  if (skill.customIcon === "vscode") {
    return (
      <span
        className="skills__logo skills__logo--vscode"
        role="img"
        aria-label={skill.name}
      />
    );
  }

  return (
    <svg
      className="skills__logo skills__logo--terminal"
      viewBox="0 0 24 24"
      role="img"
      aria-label={skill.name}
    >
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m7 9 3 3-3 3m6 0h4" />
    </svg>
  );
}
