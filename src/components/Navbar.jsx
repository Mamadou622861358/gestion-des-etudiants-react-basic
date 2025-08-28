import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <Link to="/">Accueil</Link> |{" "}
      <Link to="/etudiants">Liste des étudiants</Link>
    </nav>
  );
}
