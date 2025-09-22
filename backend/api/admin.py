from django.contrib import admin
from .models import Patient, RendezVous, Facture, Ordonnance # Importe notre modèle

admin.site.register(Patient)
admin.site.register(RendezVous)
admin.site.register(Facture) 
admin.site.register(Ordonnance) 
