from django.db import models

# C'est la représentation en code Python de notre table "Patients" en base de données.
class Patient(models.Model):
    # Champ texte avec une longueur maximale de 100 caractères.
    nom = models.CharField(max_length=100)
    prenom = models.CharField(max_length=100)
    
    # Champ avec des choix prédéfinis.
    SEXE_CHOICES = [
        ('H', 'Homme'),
        ('F', 'Femme'),
    ]
    sexe = models.CharField(max_length=1, choices=SEXE_CHOICES)
    
    # Champ de type date.
    date_naissance = models.DateField()
    
    # null=True et blank=True signifient que ce champ est optionnel.
    cin = models.CharField(max_length=20, null=True, blank=True)
    
    # Le champ téléphone est obligatoire et doit être unique.
    telephone = models.CharField(max_length=20, unique=True)
    email = models.EmailField(null=True, blank=True)
    adresse = models.TextField(null=True, blank=True)
    organisme_social = models.CharField(max_length=100, null=True, blank=True)
    
    # Champs pour les notes et le contact d'urgence, optionnels.
    notes_administratives = models.TextField(null=True, blank=True)
    contact_urgence_nom = models.CharField(max_length=100, null=True, blank=True)
    contact_urgence_telephone = models.CharField(max_length=20, null=True, blank=True)

    # Cette fonction permet d'afficher quelque chose de lisible dans l'interface d'admin.
    def __str__(self):
        return f"{self.prenom} {self.nom}"
    

# NOUVEAU MODÈLE POUR LES RENDEZ-VOUS
class RendezVous(models.Model):
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE)

    # DateTimeField stocke à la fois la date et l'heure.
    date_heure_debut = models.DateTimeField()
    date_heure_fin = models.DateTimeField()

    motif = models.CharField(max_length=255)
    notes = models.TextField(null=True, blank=True)

    STATUT_CHOICES = [
        ('Planifié', 'Planifié'),
        ('Confirmé', 'Confirmé'),
        ('Arrivé', 'Arrivé (en salle d\'attente)'),
        ('Annulé', 'Annulé'),
        ('Terminé', 'Terminé'),
        ('Absent', 'Absent'),
    ]
    statut = models.CharField(max_length=10, choices=STATUT_CHOICES, default='Planifié')

    def __str__(self):
        # On utilise .strftime pour formater la date et l'heure de manière lisible
        return f"RDV pour {self.patient.prenom} {self.patient.nom} le {self.date_heure_debut.strftime('%d/%m/%Y à %H:%M')}"
    
    from django.db import models

class Facture(models.Model):
    rendezvous = models.OneToOneField(RendezVous, on_delete=models.CASCADE)
    montant = models.DecimalField(max_digits=10, decimal_places=2)
    STATUT_CHOICES = [
        ('Non Payée', 'Non Payée'),
        ('Payée', 'Payée'),
    ]
    statut_paiement = models.CharField(max_length=20, choices=STATUT_CHOICES, default='Non Payée')
    date_creation = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Facture #{self.id} pour RDV #{self.rendezvous.id} - {self.montant} DH"
    

class Ordonnance(models.Model):
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE, related_name='ordonnances')
    # Une ordonnance est souvent liée à un RDV, mais pas toujours, donc on le rend optionnel.
    rendezvous = models.ForeignKey(RendezVous, on_delete=models.SET_NULL, null=True, blank=True)
    
    date_creation = models.DateField(auto_now_add=True)
    
    # Le champ principal qui contiendra le texte de l'ordonnance.
    contenu = models.TextField()

    def __str__(self):
        return f"Ordonnance pour {self.patient} du {self.date_creation}"