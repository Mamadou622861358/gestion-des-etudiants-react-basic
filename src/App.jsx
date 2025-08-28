import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Accueil from "./pages/Accueil.jsx";
import ListeEtudiants from "./pages/ListeEtudiants.jsx";
import DetailsEtudiant from "./pages/DetailsEtudiant.jsx";
import { EtudiantProvider } from "./context/EtudiantProvider.jsx";

function App() {
  return (
    <EtudiantProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/etudiants" element={<ListeEtudiants />} />
          <Route path="/etudiants/:id" element={<DetailsEtudiant />} />
        </Routes>
      </Router>
    </EtudiantProvider>
  );
}

export default App;
