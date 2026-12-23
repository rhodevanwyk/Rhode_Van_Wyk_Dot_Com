import illustration from "../../assets/ill.webp";
import manSleeping from "../../assets/man_sleepin.png";
import "./illustration-divider.css";

const illustrations = {
  default: illustration,
  manSleeping: manSleeping,
};

export default function IllustrationDivider({ variant = "default" }) {
  const isWhite = variant === "manSleeping";
  return (
    <div
      className={`illustration-divider illustration-divider--${variant}`}
      aria-hidden="true"
    >
      <img src={illustrations[variant] ?? illustrations.default} alt="" />
    </div>
  );
}
