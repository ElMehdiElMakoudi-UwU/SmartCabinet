import React, { useState, useEffect } from 'react';

// ON CORRIGE ICI : On accepte { onEdit, ...props } pour déstructurer les props
function PatientList({ onEdit, ...props }) {
  const [patients, setPatients] = useState([]);

  const fetchPatients = () => {
    fetch('http://localhost:8000/api/patients/')
      .then(response => response.json())
      .then(data => setPatients(data))
      .catch(error => console.error('Erreur lors de la récupération des patients:', error));
  };

  useEffect(() => {
    fetchPatients();
  }, [props.key]); // props.key est correct ici

  const handleDelete = (patientId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce patient ?')) {
      fetch(`http://localhost:8000/api/patients/${patientId}/delete/`, {
        method: 'DELETE',
      })
      .then(response => {
        if (response.ok) {
          setPatients(patients.filter(patient => patient.id !== patientId));
        } else {
          alert('La suppression a échoué.');
        }
      });
    }
  };

  return (
    <div>
      <h2>Liste des Patients</h2>
      {patients.length === 0 ? (
        <p>Aucun patient trouvé.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {patients.map(patient => (
            <li key={patient.id} className="patient-list-item">
              <span>
                {patient.prenom} {patient.nom} - ({patient.telephone})
              </span>
              <div>
                {/* Le onClick appelle maintenant onEdit(patient) qui est bien défini */}
                <button onClick={() => onEdit(patient)} style={{ marginRight: '10px' }}>
                  Modifier
                </button>
                <button onClick={() => handleDelete(patient.id)} style={{ background: '#e74c3c', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}>
                  Supprimer
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default PatientList;