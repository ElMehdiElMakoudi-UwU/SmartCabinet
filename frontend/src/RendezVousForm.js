import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function RendezVousForm({ isOpen, onClose, onSuccess, start, end, eventToEdit }) {
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState('');
  const [motif, setMotif] = useState('');
  const [statut, setStatut] = useState('Planifié');

  const isEditMode = eventToEdit !== null;

  useEffect(() => {
    if (isOpen) {
      fetch('http://localhost:8000/api/patients/')
        .then(response => response.json())
        .then(data => {
          setPatients(data);
          if (isEditMode) {
            setSelectedPatient(eventToEdit.extendedProps.patient_id || data[0]?.id);
            setMotif(eventToEdit.title);
            setStatut(eventToEdit.extendedProps.statut);
          } else if (data.length > 0) {
            setSelectedPatient(data[0].id);
            setStatut('Planifié');
          }
        })
        .catch(error => console.error('Erreur lors de la récupération des patients:', error));
    }
  }, [isOpen, isEditMode, eventToEdit]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const rdvData = {
      patient: selectedPatient,
      motif: motif,
      date_heure_debut: isEditMode ? eventToEdit.startStr : start,
      date_heure_fin: isEditMode ? eventToEdit.endStr : end,
      statut: statut,
    };

    const url = isEditMode ? `http://localhost:8000/api/rendezvous/${eventToEdit.id}/` : 'http://localhost:8000/api/rendezvous/';
    const method = isEditMode ? 'PATCH' : 'POST';

    fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(rdvData),
    })
    .then(response => {
      if (!response.ok) {
        return response.json().then(err => { throw err });
      }
      return response.json();
    })
    .then(() => {
      onSuccess();
    })
    .catch(error => {
      console.error('Erreur:', error);
      alert(`Une erreur est survenue. Le serveur a répondu : ${JSON.stringify(error)}`);
    });
  };

  const handleDelete = () => {
    if (isEditMode && window.confirm('Êtes-vous sûr de vouloir supprimer ce rendez-vous ?')) {
      fetch(`http://localhost:8000/api/rendezvous/${eventToEdit.id}/`, { method: 'DELETE' })
        .then(response => {
          if (response.ok) {
            onSuccess();
          } else {
            alert('La suppression a échoué.');
          }
        });
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{isEditMode ? 'Modifier le Rendez-vous' : 'Créer un nouveau Rendez-vous'}</h2>
        <form onSubmit={handleSubmit}>
          <label>Patient:</label>
          <select value={selectedPatient} onChange={e => setSelectedPatient(e.target.value)}>
            {patients.map(p => <option key={p.id} value={p.id}>{p.prenom} {p.nom}</option>)}
          </select>

          <label>Motif:</label>
          <input type="text" value={motif} onChange={e => setMotif(e.target.value)} required />

          <label>Statut:</label>
          <select value={statut} onChange={e => setStatut(e.target.value)}>
            <option value="Planifié">Planifié</option>
            <option value="Confirmé">Confirmé</option>
            <option value="Arrivé">Arrivé (en salle d'attente)</option>
            <option value="Terminé">Terminé</option>
            <option value="Annulé">Annulé</option>
            <option value="Absent">Absent</option>
          </select>
          
          <div className="modal-actions">
            {isEditMode && (
              <button 
                type="button" 
                onClick={() => navigate(`/patient/${eventToEdit.extendedProps.patient_id}/rendezvous/${eventToEdit.id}/ordonnance`)}
                style={{ backgroundColor: '#3498db', color: 'white', marginRight: 'auto' }}
              >
                Rédiger une Ordonnance
              </button>
            )}

            {isEditMode && (
              <button type="button" onClick={handleDelete} className="delete-button">Supprimer</button>
            )}
            <div style={{ flex: 1 }}></div>
            <button type="button" onClick={onClose}>Annuler</button>
            <button type="submit">Enregistrer</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RendezVousForm;