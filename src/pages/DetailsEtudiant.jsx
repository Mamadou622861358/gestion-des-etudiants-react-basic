import { useParams } from "react-router-dom";
import { useContext } from "react";
import { EtudiantContext } from "../context/EtudiantContext";

export default function DetailsEtudiant() {
  const { id } = useParams();
  const { etudiants } = useContext(EtudiantContext);

  // Recherche de l’étudiant par ID
  const etudiant = etudiants.find((e) => e.id.toString() === id);

  if (!etudiant) {
    return <p className="message">⚠️ Étudiant introuvable</p>;
  }

  return (
    <div className="container">
      <h2>🧑‍🎓 Détails de l'étudiant</h2>
      <p>
        <strong>ID :</strong> {etudiant.id}
      </p>
      <p>
        <strong>Nom :</strong> {etudiant.nom}
      </p>
      <p>
        <strong>Prénom :</strong> {etudiant.prenom}
      </p>
      <p>
        <strong>Matricule :</strong> {etudiant.matricule}
      </p>
    </div>
  );
}
