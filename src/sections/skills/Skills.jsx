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
  faDocker,
  faBootstrap,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  siDavinciresolve,
  siGimp,
  siInkscape,
  siMysql,
  siPostman,
  siLaravel,
  siWebflow,
  siNetlify,
  siCloudflare,
  siVercel,
  siTailwindcss,
  siGoogle,
  siZoho,
} from "simple-icons";
import "../des_projects/projects.css";
import "./skills.css";

// Row 1 — 6 circles
const row1 = [
  { name: "Figma",            icon: faFigma },
  { name: "GIMP",             simpleIcon: siGimp },
  { name: "VS Code",          customIcon: "vscode" },
  { name: "Inkscape",         simpleIcon: siInkscape },
  { name: "DaVinci Resolve",  simpleIcon: siDavinciresolve },
  { name: "Webflow",          simpleIcon: siWebflow },
];

// Row 2 — 9 circles
const row2 = [
  { name: "PHP",        icon: faPhp },
  { name: "React",      icon: faReact },
  { name: "CSS",        icon: faCss3Alt },
  { name: "HTML",       icon: faHtml5 },
  { name: "JavaScript", icon: faJs },
  { name: "MySQL",      simpleIcon: siMysql },
  { name: "Laravel",    simpleIcon: siLaravel },
  { name: "Tailwind",   simpleIcon: siTailwindcss },
  { name: "Bootstrap",  icon: faBootstrap },
];

// Row 3 — 6 circles
const row3 = [
  { name: "GitHub",    icon: faGithub },
  { name: "GitLab",    icon: faGitlab },
  { name: "Postman",   simpleIcon: siPostman },
  { name: "Docker",    icon: faDocker },
  { name: "Netlify",   simpleIcon: siNetlify },
  { name: "Vercel",    simpleIcon: siVercel },
];

// Row 4 — 9 circles (fill empties with null)
const row4 = [
  { name: "Cloudflare",       simpleIcon: siCloudflare },
  { name: "Notion",           icon: faNotion },
  { name: "Microsoft Office", icon: faMicrosoft },
  { name: "Linux",            icon: faLinux },
  { name: "Windows",          icon: faWindows },
  { name: "CLI",              customIcon: "terminal" },
  { name: "Zurb Foundation",  customIcon: "foundation" },
  { name: "Google Workspace", simpleIcon: siGoogle },
  { name: "Zoho",             simpleIcon: siZoho },
];

const skillRows = [
  { cols: 6,  skills: row1 },
  { cols: 9,  skills: row2 },
  { cols: 6,  skills: row3 },
  { cols: 9,  skills: row4 },
];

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
            {skillRows.map(({ cols, skills }, rowIndex) => (
              <div
                className="skills__row"
                key={rowIndex}
                style={{ "--skills-cols": cols }}
              >
                <div className="skills__grid">
                  {skills.map((skill, i) =>
                    skill ? (
                      <SkillCircle skill={skill} key={skill.name} />
                    ) : (
                      <div className="skills__circle skills__circle--empty" key={`empty-${rowIndex}-${i}`} aria-hidden="true" />
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillCircle({ skill }) {
  const isMicrosoft = skill.name === "Microsoft Office";
  return (
    <div className="skills__circle">
      <SkillLogo skill={skill} />
      <span className={`skills__label${isMicrosoft ? " skills__label--microsoft" : ""}`}>
        {skill.name}
      </span>
    </div>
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
    const isGoogle = skill.name === "Google Workspace";
    return (
      <svg
        className={`skills__logo${isGoogle ? " skills__logo--google" : ""}`}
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

  if (skill.customIcon === "foundation") {
    return (
      <span className="skills__logo skills__logo--foundation" aria-label={skill.name} role="img">
        F
      </span>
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
