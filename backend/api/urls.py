from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PatientListView, PatientCreateView, PatientDeleteView, PatientDetailView, RendezVousViewSet, FactureViewSet, OrdonnanceViewSet # Ajoute RendezVousViewSet

# On crée un router
router = DefaultRouter()
router.register(r'rendezvous', RendezVousViewSet, basename='rendezvous')
router.register(r'factures', FactureViewSet, basename='facture')
router.register(r'ordonnances', OrdonnanceViewSet, basename='ordonnance')



# Nos URLs pour les patients restent les mêmes pour l'instant
patient_urls = [
    path('patients/', PatientListView.as_view(), name='patient-list'),
    path('patients/create/', PatientCreateView.as_view(), name='patient-create'),
    path('patients/<int:pk>/delete/', PatientDeleteView.as_view(), name='patient-delete'),
    path('patients/<int:pk>/', PatientDetailView.as_view(), name='patient-detail'),
]

urlpatterns = [
    path('', include(router.urls)), # On inclut les URLs générées par le router
    path('', include(patient_urls)),
]