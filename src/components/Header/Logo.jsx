import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link to="/" aria-label="PrimalMC home" className="vel-logo">
      <img src="/primalmc-logo.webp" alt="PrimalMC" className="vel-logo-image" />
    </Link>
  );
}
