import "../des_projects/projects.css";
import "./services.css";

const services = [
  { title: "WEB DESIGN",       bg: "white"  },
  { title: "WEB DEVELOPMENT",  bg: "yellow" },
  { title: "APP DESIGN",       bg: "white"  },
  { title: "GRAPHIC DESIGN",   bg: "yellow" },
  { title: "ILLUSTRATION",     bg: "white"  },
];

export default function Services() {
  return (
    <section id="services" className="projects projects--services">
      <div className="projects__content">
        <header className="projects__header">
          <div className="projects__wordmark" aria-label="Services I Provide">
            <span
              className="projects__word projects__word--outline projects__word--left"
              aria-hidden="true"
            >
              SERVICES
            </span>

            <span className="projects__word projects__word--solid">SERVICES</span>

            <span
              className="projects__word projects__word--outline projects__word--right"
              aria-hidden="true"
            >
              SERVICES
            </span>
          </div>

          <div className="projects__title-strip">
            <h2 className="projects__title text-trim">SERVICES I PROVIDE</h2>
          </div>
        </header>

        <div className="services__blocks">
          {services.map((service) => (
            <div
              className={`services__block services__block--${service.bg}`}
              key={service.title}
            >
              <span className="services__title">{service.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
