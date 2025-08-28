import { useState } from "react";

export default function EtudiantForm({ addEtudiant }) {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [matricule, setMatricule] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (nom && prenom) {
      // Si pas de matricule saisi, on génère automatiquement
      const matriculeGenere = matricule || `ETU-${Date.now()}`;

      addEtudiant({ id: Date.now(), nom, prenom, matricule: matriculeGenere });
      setNom("");
      setPrenom("");
      setMatricule("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nom"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
      />
      <input
        type="text"
        placeholder="Prénom"
        value={prenom}
        onChange={(e) => setPrenom(e.target.value)}
      />
      <input
        type="text"
        placeholder="Matricule (optionnel)"
        value={matricule}
        onChange={(e) => setMatricule(e.target.value)}
      />
      <button type="submit">Ajouter</button>
    </form>
  );
}
