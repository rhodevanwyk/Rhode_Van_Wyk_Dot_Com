import illustration from "../../assets/ill.webp";
import "./illustration-divider.css";

export default function IllustrationDivider() {
  return (
    <div className="illustration-divider" aria-hidden="true">
      <img src={illustration} alt="" />
    </div>
  );
}
