import { useMemo, useState } from "react";
import { EtudiantContext } from "./EtudiantContext.jsx";

export function EtudiantProvider({ children }) {
  const [etudiants, setEtudiants] = useState([]);

  const addEtudiant = (etudiant) => {
    setEtudiants((prev) => [...prev, etudiant]);
  };

  const value = useMemo(() => ({ etudiants, addEtudiant }), [etudiants]);

  return (
    <EtudiantContext.Provider value={value}>
      {children}
    </EtudiantContext.Provider>
  );
}
