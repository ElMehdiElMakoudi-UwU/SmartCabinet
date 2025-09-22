// frontend/src/pages/PatientsPage.js
import React, { useState } from 'react';
import PatientList from '../PatientList';
import PatientForm from '../PatientForm';

function PatientsPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [patientToEdit, setPatientToEdit] = useState(null);

  const handleSuccess = () => {
    setRefreshKey(oldKey => oldKey + 1);
    setPatientToEdit(null);
  };

  return (
    <div className="page-container">
      <div className="card">
        <PatientForm patientToEdit={patientToEdit} onSuccess={handleSuccess} />
      </div>
      <div className="card">
        <PatientList key={refreshKey} onEdit={setPatientToEdit} />
      </div>
    </div>
  );
}

export default PatientsPage;