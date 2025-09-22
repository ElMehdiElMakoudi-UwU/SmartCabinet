// frontend/src/SalleAttente.js
import React from 'react';

// Ce composant reçoit la liste de TOUS les événements de la journée/semaine
function SalleAttente({ events }) {
  // On filtre la liste pour ne garder que les RDV dont le statut est 'Arrivé'
  const patientsEnAttente = events.filter(event => event.extendedProps.statut === 'Arrivé');

  return (
    <div className="card">
      <h3>Salle d'Attente</h3>
      {patientsEnAttente.length === 0 ? (
        <p>La salle d'attente est vide.</p>
      ) : (
        <ul className="waiting-list">
          {patientsEnAttente.map(event => (
            <li key={event.id} className="waiting-list-item">
              {event.extendedProps.patient_nom}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SalleAttente;