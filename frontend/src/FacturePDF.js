// frontend/src/FacturePDF.js
import React from 'react';
import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';

// Enregistrement de la police Poppins (optionnel, mais recommandé pour un look pro)
// Note : Cela peut ne pas fonctionner avec toutes les configurations. Une alternative est d'utiliser les polices de base.
// Font.register({
//   family: 'Poppins',
//   fonts: [
//     { src: 'https://fonts.gstatic.com/s/poppins/v20/pxiByp8kv8JHgFVrLGT9Z1xlFQ.woff' }, // normal
//     { src: 'https://fonts.gstatic.com/s/poppins/v20/pxiEyp8kv8JHgFVrJJfecg.woff', fontWeight: 600 }, // bold
//   ]
// });

// On définit les styles en utilisant une syntaxe similaire au CSS
const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontFamily: 'Helvetica', // Police de base sûre
    fontSize: 11,
    color: '#333',
  },
  header: {
    fontSize: 20,
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 15,
  },
  flexRow: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textBold: {
    fontWeight: 'bold',
    fontFamily: 'Helvetica-Bold',
  },
  table: {
    display: 'table',
    width: 'auto',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#bfbfbf',
    marginBottom: 20,
  },
  tableRow: {
    flexDirection: 'row',
  },
  tableColHeader: {
    width: '70%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#bfbfbf',
    backgroundColor: '#f2f2f2',
    padding: 5,
    fontWeight: 'bold',
    fontFamily: 'Helvetica-Bold',
  },
  tableColHeaderAmount: {
    width: '30%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#bfbfbf',
    backgroundColor: '#f2f2f2',
    padding: 5,
    fontWeight: 'bold',
    fontFamily: 'Helvetica-Bold',
  },
  tableCol: {
    width: '70%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#bfbfbf',
    padding: 5,
  },
  tableColAmount: {
    width: '30%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#bfbfbf',
    padding: 5,
    textAlign: 'right',
  },
  totalSection: {
    textAlign: 'right',
    marginTop: 20,
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 30,
    right: 30,
    textAlign: 'center',
    fontSize: 9,
    color: 'grey',
  },
});

// C'est notre composant Document
function FacturePDF({ facture }) {
  if (!facture) return null;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.header}>Facture #{facture.id}</Text>

        <View style={styles.section}>
          <Text style={styles.textBold}>Dr. [Votre Nom]</Text>
          <Text>[Votre Spécialité]</Text>
          <Text>[Votre Adresse]</Text>
          <Text>[Votre Téléphone]</Text>
        </View>

        <View style={styles.section}>
          <Text style={{ textAlign: 'right' }}>
            Date : {new Date(facture.date_creation).toLocaleDateString('fr-FR')}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.textBold}>Facturé à :</Text>
          <Text>{facture.patient_nom}</Text>
        </View>

        <View style={styles.table}>
          <View style={styles.tableRow}>
            <Text style={styles.tableColHeader}>Description</Text>
            <Text style={styles.tableColHeaderAmount}>Montant (DH)</Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={styles.tableCol}>Consultation du {new Date(facture.date_rdv).toLocaleDateString('fr-FR')}</Text>
            <Text style={styles.tableColAmount}>{facture.montant}</Text>
          </View>
        </View>

        <View style={styles.totalSection}>
          <Text style={styles.textBold}>Total : {facture.montant} DH</Text>
          <Text>Statut : {facture.statut_paiement}</Text>
        </View>

        <Text style={styles.footer}>
          Merci de votre confiance.
        </Text>
      </Page>
    </Document>
  );
}

export default FacturePDF;