import React, { useState, useEffect } from 'react';

// Le formulaire accepte maintenant 'patientToEdit' et 'onSuccess'
function PatientForm({ patientToEdit, onSuccess }) {
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [telephone, setTelephone] = useState('');

  const isEditMode = patientToEdit !== null;

  // useEffect se déclenche quand 'patientToEdit' change
  useEffect(() => {
    if (isEditMode) {
      // Si on est en mode édition, on remplit le formulaire avec les données du patient
      setNom(patientToEdit.nom);
      setPrenom(patientToEdit.prenom);
      setTelephone(patientToEdit.telephone);
    } else {
      // Si on n'est pas en mode édition, on vide le formulaire
      setNom('');
      setPrenom('');
      setTelephone('');
    }
  }, [patientToEdit, isEditMode]);


  const handleSubmit = (event) => {
    event.preventDefault();

    const patientData = {
      nom,
      prenom,
      telephone,
      sexe: isEditMode ? patientToEdit.sexe : 'H', // On garde les anciennes valeurs si elles existent
      date_naissance: isEditMode ? patientToEdit.date_naissance : '1990-01-01',
    };

    // On choisit l'URL et la méthode en fonction du mode (Création ou Modification)
    const url = isEditMode
      ? `http://localhost:8000/api/patients/${patientToEdit.id}/`
      : 'http://localhost:8000/api/patients/create/';
    const method = isEditMode ? 'PUT' : 'POST'; // PUT pour la mise à jour complète

    fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patientData),
    })
      .then(response => response.json())
      .then(() => {
        onSuccess(); // On appelle la fonction de succès pour rafraîchir et fermer
      })
      .catch(error => console.error('Erreur:', error));
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Le titre du formulaire change en fonction du mode */}
      <h3>{isEditMode ? 'Modifier le Patient' : 'Ajouter un Nouveau Patient'}</h3>
      <input type="text" placeholder="Prénom" value={prenom} onChange={e => setPrenom(e.target.value)} required />
      <input type="text" placeholder="Nom" value={nom} onChange={e => setNom(e.target.value)} required />
      <input type="text" placeholder="Téléphone" value={telephone} onChange={e => setTelephone(e.target.value)} required />
      {/* Le texte du bouton change en fonction du mode */}
      <button type="submit">{isEditMode ? 'Enregistrer les Modifications' : 'Ajouter Patient'}</button>
    </form>
  );
}

export default PatientForm;