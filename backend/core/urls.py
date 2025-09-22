from django.contrib import admin
from django.urls import path, include # Ajoute 'include'

urlpatterns = [
    path('admin/', admin.site.urls),
    # On dit au projet principal d'inclure les URLs de notre app 'api'
    path('api/', include('api.urls')),
]