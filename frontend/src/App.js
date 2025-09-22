// frontend/src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar'; // Notre nouvelle barre de navigation
import AgendaPage from './pages/AgendaPage'; 
import PatientsPage from './pages/PatientsPage';
import FacturePage from './pages/FacturePage';
import OrdonnancePage from './pages/OrdonnancePage'; 
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar />
        <div className="content">
          <Routes>
            {/* Si l'URL est "/", on affiche la page Agenda */}
            <Route path="/" element={<AgendaPage />} />            
            <Route path="/patients" element={<PatientsPage />} />
            <Route path="/facture/:factureId" element={<FacturePage />} />
            <Route path="/patient/:patientId/rendezvous/:rdvId/ordonnance" element={<OrdonnancePage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;