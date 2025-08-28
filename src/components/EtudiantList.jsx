import { Link } from "react-router-dom";

export default function EtudiantList({ etudiants }) {
  if (etudiants.length === 0) {
    return <p className="message">🚨 Aucun étudiant ajouté pour le moment</p>;
  }

  return (
    <div className="students-grid">
      {etudiants.map((etudiant) => (
        <div key={etudiant.id} className="student-card">
          <h3>
            {etudiant.nom} {etudiant.prenom}
          </h3>
          <p>
            <strong>Matricule:</strong> {etudiant.matricule}
          </p>
          <p>
            <Link to={`/etudiants/${etudiant.id}`}>📘 Voir détails</Link>
          </p>
        </div>
      ))}
    </div>
  );
}
