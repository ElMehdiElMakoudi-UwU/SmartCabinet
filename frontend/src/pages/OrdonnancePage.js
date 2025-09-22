// frontend/src/pages/OrdonnancePage.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PDFDownloadLink } from '@react-pdf/renderer';
import OrdonnancePDF from '../OrdonnancePDF';

function OrdonnancePage() {
  const [contenu, setContenu] = useState('');
  const [patient, setPatient] = useState(null);
  // NOUVEL ÉTAT pour stocker l'ordonnance sauvegardée
  const [savedOrdonnance, setSavedOrdonnance] = useState(null);
  const { patientId, rdvId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:8000/api/patients/${patientId}/`)
      .then(res => res.json())
      .then(data => setPatient(data))
      .catch(error => console.error("Erreur chargement patient:", error));
  }, [patientId]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const ordonnanceData = {
      patient: patientId,
      rendezvous: rdvId,
      contenu: contenu,
    };

    fetch('http://localhost:8000/api/ordonnances/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ordonnanceData),
    })
    .then(res => res.json())
    .then(data => {
      alert('Ordonnance sauvegardée avec succès !');
      // On stocke l'ordonnance créée pour activer le lien de téléchargement
      setSavedOrdonnance(data);
    })
    .catch(error => console.error("Erreur sauvegarde ordonnance:", error));
  };

  if (!patient) return <div>Chargement...</div>;

  return (
    <div className="page-container">
      <div className="card">
        <h2>Nouvelle Ordonnance</h2>
        <p><strong>Patient :</strong> {patient.prenom} {patient.nom}</p>
        
        {/* On affiche le formulaire seulement si l'ordonnance n'a pas encore été sauvegardée */}
        {!savedOrdonnance && (
          <form onSubmit={handleSubmit} className="ordonnance-form">
            <label htmlFor="contenu" style={{ fontWeight: '600', marginBottom: '10px', display: 'block' }}>
              Contenu de l'ordonnance :
            </label>
            <textarea
              id="contenu"
              rows="15"
              value={contenu}
              onChange={(e) => setContenu(e.target.value)}
              style={{ width: '100%', fontFamily: 'inherit', fontSize: '1rem', padding: '10px' }}
              required
            ></textarea>
            <div className="action-buttons" style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button type="button" onClick={() => navigate('/')} style={{backgroundColor: '#e0e0e0'}}>Annuler</button>
              <button type="submit">Sauvegarder l'Ordonnance</button>
            </div>
          </form>
        )}
        
        {/* Une fois sauvegardée, on affiche les options de téléchargement et de navigation */}
        {savedOrdonnance && (
          <div style={{marginTop: '20px', padding: '20px', backgroundColor: '#F4F7F9', borderRadius: '6px', textAlign:'center'}}>
            <h3>Ordonnance Créée !</h3>
            <PDFDownloadLink
              document={<OrdonnancePDF ordonnance={savedOrdonnance} patient={patient} />}
              fileName={`ordonnance-${patient.nom}-${new Date().toLocaleDateString()}.pdf`}
            >
              {({ loading }) =>
                loading ? (
                  <button disabled>Génération du PDF...</button>
                ) : (
                  <button>Télécharger le PDF</button>
                )
              }
            </PDFDownloadLink>
            <button onClick={() => navigate('/')} style={{marginLeft: '10px', backgroundColor: '#e0e0e0'}}>
              Retour à l'agenda
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrdonnancePage;