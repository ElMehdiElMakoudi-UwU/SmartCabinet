import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PDFDownloadLink } from '@react-pdf/renderer';
import FacturePDF from '../FacturePDF';

function FacturePage() {
  const [facture, setFacture] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const { factureId } = useParams();

  React.useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:8000/api/factures/${factureId}/`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Facture non trouvée');
        }
        return response.json();
      })
      .then(data => {
        setFacture(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Erreur de chargement de la facture:", error);
        setLoading(false);
      });
  }, [factureId]);

  const handleUpdateStatus = () => {
    fetch(`http://localhost:8000/api/factures/${factureId}/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ statut_paiement: 'Payée' }),
    })
    .then(response => response.json())
    .then(updatedFacture => {
      setFacture(updatedFacture);
    })
    .catch(error => console.error("Erreur lors de la mise à jour:", error));
  };

  if (loading) {
    return <div className="page-container">Chargement de la facture...</div>;
  }

  if (!facture) {
    return <div className="page-container">Impossible de trouver la facture demandée.</div>;
  }

  return (
    <div className="page-container">
      <div className="card">
        <h2>Facture #{facture.id}</h2>
        <p><strong>Patient :</strong> {facture.patient_nom}</p>
        <p><strong>Date de la consultation :</strong> {new Date(facture.date_rdv).toLocaleString('fr-FR')}</p>
        <hr />
        <h3>Total : {facture.montant} DH</h3>
        <p><strong>Statut :</strong>
          <span style={{ color: facture.statut_paiement === 'Payée' ? '#27ae60' : '#e74c3c', fontWeight: 'bold' }}>
            {facture.statut_paiement}
          </span>
        </p>
      </div>

      <div className="action-buttons" style={{ marginTop: '20px', textAlign: 'center', display: 'flex', justifyContent: 'center', gap: '10px' }}>
        {facture.statut_paiement === 'Non Payée' && (
          <button onClick={handleUpdateStatus}>Marquer comme Payée</button>
        )}

        <PDFDownloadLink
          document={<FacturePDF facture={facture} />}
          fileName={`facture-${facture.id}-${facture.patient_nom.replace(' ', '_')}.pdf`}
        >
          {({ loading }) =>
            loading ? (
              <button disabled>Génération du PDF...</button>
            ) : (
              <button>Télécharger en PDF</button>
            )
          }
        </PDFDownloadLink>

        <Link to="/" className="button-link" style={{ textDecoration: 'none', color: 'inherit', display: 'inline-block', padding: '12px 20px', backgroundColor: '#e0e0e0', borderRadius: '6px' }}>
          Retour à l'agenda
        </Link>
      </div>
    </div>
  );
}

export default FacturePage;