import ArrowImg from "../../assets/two_arrow_ill.svg";
import Photo2024 from "../../assets/2024.webp";
import Photo2025 from "../../assets/2025.webp";
import Photo2026 from "../../assets/2026.webp";
import "../des_projects/projects.css";
import "./ventures.css";

const photos = {
  "2024": Photo2024,
  "2025": Photo2025,
  "2026": Photo2026,
};

const timeline = [
  {
    year: "2024",
    side: "right",
    photo: "2024",
    body: "Returned to full-time study to sharpen my foundations in design and development. Spent the year deep in coursework, personal projects, and building a toolkit that would carry everything forward.",
  },
  {
    year: "2025",
    side: "left",
    logo: "zimmersoftware",
    photo: "2025",
    body: "Landed a part-time role at a local pizzeria while continuing to freelance on the side. Learned the value of showing up consistently and kept refining my craft between shifts.",
  },
  {
    year: "2026",
    side: "right",
    logo: "skyrhx",
    photo: "2026",
    body: "Took the leap and registered my own studio. Started taking on clients independently — branding, web, and digital work. Small at first, but built on a clear set of values and a strong work ethic.",
  },
  {
    year: "2027",
    side: "left",
    body: "Expanded the studio's scope, brought in collaborators, and started pitching larger projects. The groundwork laid in the previous years began paying off — more clients, more range, more room to push the work further.",
  },
];

export default function Ventures() {
  return (
    <section id="ventures" className="projects projects--ventures">
      <div className="projects__content">
        <header className="projects__header">
          <div className="projects__wordmark" aria-label="Ventures">
            <span
              className="projects__word projects__word--outline projects__word--left"
              aria-hidden="true"
            >
              CAREER
            </span>

            <span className="projects__word projects__word--solid">
              CAREER
            </span>

            <span
              className="projects__word projects__word--outline projects__word--right"
              aria-hidden="true"
            >
              CAREER
            </span>
          </div>

          <div className="projects__title-strip">
            <h2 className="projects__title text-trim">VENTURES</h2>
          </div>
        </header>

        <div className="ventures__timeline-wrap">
          <div className="ventures__timeline">
            <div className="ventures__spine" aria-hidden="true" />

            {timeline.map((entry) => (
              <div
                className={`ventures__entry ventures__entry--${entry.side}`}
                key={entry.year}
              >
                {/* Left slot — empty, paragraph, logo badge, or photo */}
                <div className="ventures__slot ventures__slot--left">
                  {entry.side === "left" && (
                    <div className="ventures__branch ventures__branch--left">
                      <div className="ventures__entry-content">
                        <img className="ventures__arrow" src={ArrowImg} alt="" aria-hidden="true" />
                        <p className="ventures__entry-body">{entry.body}</p>
                      </div>
                      <div className="ventures__connector" aria-hidden="true" />
                    </div>
                  )}
                  {entry.logo && entry.side === "right" && (
                    <div className="ventures__branch ventures__branch--left ventures__branch--logo">
                      <div className="ventures__logo-circle" aria-label={entry.logo}>
                        {/* Drop logo here */}
                      </div>
                      <div className="ventures__connector" aria-hidden="true" />
                    </div>
                  )}
                  {entry.photo && entry.side === "right" && !entry.logo && (
                    <div className="ventures__branch ventures__branch--left ventures__branch--photo">
                      <img
                        className="ventures__photo"
                        src={photos[entry.photo]}
                        alt={`${entry.year}`}
                      />
                      <div className="ventures__connector" aria-hidden="true" />
                    </div>
                  )}
                  {entry.photo && entry.side === "right" && entry.logo && (
                    <div className="ventures__branch ventures__branch--left ventures__branch--photo">
                      <img
                        className="ventures__photo ventures__photo--small ventures__photo--left"
                        src={photos[entry.photo]}
                        alt={`${entry.year}`}
                      />
                      <div className="ventures__connector" aria-hidden="true" />
                      <div className="ventures__logo-circle" aria-label={entry.logo}>
                        {/* Drop logo here */}
                      </div>
                      <div className="ventures__connector" aria-hidden="true" />
                    </div>
                  )}
                </div>

                {/* Centre circle */}
                <div className="ventures__circle">
                  <span className="ventures__year">{entry.year}</span>
                </div>

                {/* Right slot — empty, paragraph, or logo badge + optional photo */}
                <div className="ventures__slot ventures__slot--right">
                  {entry.side === "right" && (
                    <div className="ventures__branch ventures__branch--right">
                      <div className="ventures__connector" aria-hidden="true" />
                      <div className="ventures__entry-content">
                        <img className="ventures__arrow" src={ArrowImg} alt="" aria-hidden="true" />
                        <p className="ventures__entry-body">{entry.body}</p>
                      </div>
                    </div>
                  )}
                  {entry.logo && entry.side === "left" && (
                    <div className="ventures__branch ventures__branch--right ventures__branch--logo">
                      <div className="ventures__connector" aria-hidden="true" />
                      <div className="ventures__logo-circle" aria-label={entry.logo}>
                        {/* Drop logo here */}
                      </div>
                      {entry.photo && (
                        <>
                          <div className="ventures__connector" aria-hidden="true" />
                          <img
                            className="ventures__photo ventures__photo--small"
                            src={photos[entry.photo]}
                            alt={entry.year}
                          />
                        </>
                      )}
                    </div>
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
