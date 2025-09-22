// frontend/src/OrdonnancePDF.js
import React from 'react';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';

// On définit les styles de notre document
const styles = StyleSheet.create({
  page: {
    paddingTop: 35,
    paddingBottom: 65,
    paddingHorizontal: 35,
    fontFamily: 'Helvetica',
    fontSize: 12,
  },
  header: {
    fontSize: 18,
    marginBottom: 10,
    textAlign: 'center',
    fontWeight: 'bold',
    fontFamily: 'Helvetica-Bold',
  },
  doctorInfo: {
    textAlign: 'center',
    marginBottom: 40,
    fontSize: 12,
    color: 'grey',
  },
  patientInfo: {
    marginBottom: 30,
    textAlign: 'right',
  },
  sectionTitle: {
    fontSize: 14,
    marginBottom: 10,
    fontWeight: 'bold',
    fontFamily: 'Helvetica-Bold',
    textDecoration: 'underline',
  },
  content: {
    fontSize: 12,
    lineHeight: 1.5,
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 35,
    right: 35,
    textAlign: 'center',
    fontSize: 10,
    color: 'grey',
  },
});

// C'est notre composant Document
function OrdonnancePDF({ ordonnance, patient }) {
  if (!ordonnance || !patient) return null;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View>
          <Text style={styles.header}>Dr. [Votre Nom]</Text>
          <Text style={styles.doctorInfo}>
            [Votre Spécialité] - [Votre Adresse] - [Votre Téléphone]
          </Text>
        </View>

        <View style={styles.patientInfo}>
          <Text>Fait le : {new Date().toLocaleDateString('fr-FR')}</Text>
          <Text style={{ marginTop: 10, fontWeight: 'bold', fontFamily: 'Helvetica-Bold' }}>
            Patient : {patient.prenom} {patient.nom}
          </Text>
        </View>

        <View>
          <Text style={styles.sectionTitle}>Ordonnance Médicale</Text>
          <Text style={styles.content}>
            {ordonnance.contenu}
          </Text>
        </View>

        <Text style={styles.footer}>
          Signature et Cachet du Médecin
        </Text>
      </Page>
    </Document>
  );
}

export default OrdonnancePDF;