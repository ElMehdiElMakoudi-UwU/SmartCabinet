from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import generics 
from rest_framework import viewsets, status
from rest_framework.decorators import action # Ajoute action
from .models import Patient, Ordonnance, RendezVous, Facture 
from .serializers import PatientSerializer, FactureSerializer, OrdonnanceSerializer, RendezVousSerializer

class TestView(APIView):
    def get(self, request, *args, **kwargs):
        data = { 'message': 'Bonjour depuis Django !', 'status': 'success' }
        return Response(data)

class PatientListView(generics.ListAPIView):
    queryset = Patient.objects.all()
    serializer_class = PatientSerializer

class PatientCreateView(generics.CreateAPIView):
    queryset = Patient.objects.all()
    serializer_class = PatientSerializer    

class PatientDeleteView(generics.DestroyAPIView):
    queryset = Patient.objects.all()
    serializer_class = PatientSerializer

class PatientDetailView(generics.RetrieveUpdateAPIView):
    queryset = Patient.objects.all()
    serializer_class = PatientSerializer

class RendezVousViewSet(viewsets.ModelViewSet):
    queryset = RendezVous.objects.all()
    serializer_class = RendezVousSerializer
    @action(detail=True, methods=['post'])
    def creer_facture(self, request, pk=None):
        rendezvous = self.get_object()
        if hasattr(rendezvous, 'facture'):
            serializer = FactureSerializer(rendezvous.facture)
            return Response(serializer.data, status=status.HTTP_200_OK)

        montant_consultation = 300.00
        facture = Facture.objects.create(
            rendezvous=rendezvous,
            montant=montant_consultation
        )

        serializer = FactureSerializer(facture)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    
class FactureViewSet(viewsets.ModelViewSet):
    queryset = Facture.objects.all()
    serializer_class = FactureSerializer


class OrdonnanceViewSet(viewsets.ModelViewSet):
    queryset = Ordonnance.objects.all()
    serializer_class = OrdonnanceSerializer
    def get_queryset(self):
        queryset = super().get_queryset()
        patient_id = self.request.query_params.get('patient_id')
        if patient_id:
            queryset = queryset.filter(patient_id=patient_id)
        return queryset