import { useContext } from "react";
import { EtudiantContext } from "../context/EtudiantContext.jsx";
import EtudiantForm from "../components/EtudiantForm.jsx";
import EtudiantList from "../components/EtudiantList.jsx";

export default function ListeEtudiants() {
  const { etudiants, addEtudiant } = useContext(EtudiantContext);

  return (
    <div className="container">
      <h2>📚 Liste des étudiants</h2>
      <EtudiantForm addEtudiant={addEtudiant} />
      <EtudiantList etudiants={etudiants} />
    </div>
  );
}
