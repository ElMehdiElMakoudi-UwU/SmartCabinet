from rest_framework import serializers
from .models import Patient, RendezVous,Facture, Ordonnance # Ajoute RendezVous

class PatientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Patient
        fields = '__all__'

class RendezVousSerializer(serializers.ModelSerializer):
    patient_nom = serializers.CharField(source='patient.__str__', read_only=True)

    class Meta:
        model = RendezVous
        fields = ['id', 'patient', 'patient_nom', 'date_heure_debut', 'date_heure_fin', 'motif', 'notes', 'statut']

class FactureSerializer(serializers.ModelSerializer):
    patient_nom = serializers.CharField(source='rendezvous.patient.__str__', read_only=True)
    date_rdv = serializers.DateTimeField(source='rendezvous.date_heure_debut', read_only=True)

    class Meta:
        model = Facture
        fields = '__all__'

class OrdonnanceSerializer(serializers.ModelSerializer):
    patient_nom = serializers.CharField(source='patient.__str__', read_only=True)

    class Meta:
        model = Ordonnance
        fields = '__all__'