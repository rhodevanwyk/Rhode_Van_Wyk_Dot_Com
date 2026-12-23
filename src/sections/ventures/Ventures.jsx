import ArrowImg from "../../assets/two_arrow_ill.svg";
import "../des_projects/projects.css";
import "./ventures.css";

const ventureOverview = [
  "My ventures began in 2024 with a simple goal: turn ideas into useful, expressive work. I started exploring what I enjoy creating, building my skills through hands-on projects, and learning how to shape ideas into things people can experience.",
  "In 2025, I began connecting different interests and trying new ways to bring them together. Each project gave me room to experiment, solve problems, and build a clearer direction for the ventures I want to grow.",
  "From 2026 onward, I’m focused on developing those ideas with intention, exploring opportunities, and making room for bigger goals. The next chapter is still taking shape, with 2027 and beyond offering space to keep building.",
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

        <div className="projects__gallery ventures__overview">
          {ventureOverview.map((paragraph, index) => (
            <article className="ventures__item" key={index}>
              <img className="ventures__arrows" src={ArrowImg} alt="" />
              <p>{paragraph}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
