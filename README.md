# 🩺 SmartCabinet - Logiciel de Gestion pour Cabinets Médicaux

SmartCabinet est une application web moderne et complète, conçue pour simplifier la gestion quotidienne des cabinets médicaux et dentaires. Elle vise à optimiser le temps du personnel médical, à réduire les rendez-vous non honorés et à améliorer l'expérience globale du patient.

Ce projet a été développé en tant que solution full-stack, avec un backend robuste gérant la logique métier et une interface utilisateur réactive et intuitive.

-----

## ✨ Fonctionnalités Principales

  * **Gestion Complète des Patients** : Un dossier patient numérique centralisé avec un historique complet des consultations, des documents et des factures.
  * **Agenda Interactif** : Un calendrier intelligent pour une planification simple des rendez-vous, avec des vues par jour, semaine et mois.
  * **Gestion du Parcours Patient** : Suivi en temps réel du statut d'un patient (Planifié, Confirmé, Arrivé, Terminé) avec une salle d'attente virtuelle.
  * **Module de Facturation** : Génération de factures en un clic à la fin d'une consultation, avec suivi des paiements.
  * **Module de Prescription** : Interface dédiée pour la rédaction et la sauvegarde d'ordonnances médicales.
  * **Génération de PDF** : Créez des factures et des ordonnances au format PDF, propres et professionnelles, prêtes à être imprimées ou envoyées.

-----

## 🛠️ Stack Technique

Ce projet est construit sur une architecture moderne séparant le frontend du backend pour une meilleure évolutivité et maintenance.

### **Backend**

  * **Framework** : **Python / Django**
  * **API** : **Django REST Framework** pour la création d'API RESTful robustes.
  * **Base de Données** : **PostgreSQL** pour sa fiabilité et sa performance.
  * **Automatisation** : Prévu pour s'intégrer avec **n8n** pour les workflows de rappels automatiques.

### **Frontend**

  * **Framework** : **React.js**
  * **Navigation** : **React Router** pour la gestion des pages et de la navigation.
  * **Calendrier** : **FullCalendar** pour un agenda interactif et complet.
  * **Génération de PDF** : **`@react-pdf/renderer`** pour la création de documents côté client.

-----

## 🚀 Guide d'Installation

Pour lancer ce projet en environnement de développement local, suivez ces étapes :

### **Prérequis**

  * Python 3.x
  * Node.js & npm
  * Git

### **1. Cloner le Dépôt**

```bash
git clone https://github.com/VOTRE_NOM_UTILISATEUR/smartcabinet-app.git
cd smartcabinet-app
```

### **2. Configurer le Backend**

```bash
# Se placer dans le dossier backend
cd backend

# Créer et activer l'environnement virtuel
python -m venv venv
source venv/bin/activate  # Sur Mac/Linux
# .\venv\Scripts\activate   # Sur Windows

# Installer les dépendances
pip install -r requirements.txt  # (Note : créez ce fichier avec `pip freeze > requirements.txt`)

# Appliquer les migrations
python manage.py migrate

# Créer un superutilisateur pour l'accès admin
python manage.py createsuperuser
```

### **3. Configurer le Frontend**

```bash
# Depuis la racine, se placer dans le dossier frontend
cd frontend

# Installer les dépendances
npm install
```

### **4. Lancer les Serveurs**

Vous devez lancer les deux serveurs dans deux terminaux séparés.

  * **Terminal 1 (Backend)** :

    ```bash
    cd backend
    source venv/bin/activate
    python manage.py runserver
    # Le backend sera accessible sur http://localhost:8000
    ```

  * **Terminal 2 (Frontend)** :

    ```bash
    cd frontend
    npm start
    # L'application sera accessible sur http://localhost:3000
    ```

-----

## 🤝 Contribution

Ce projet est en cours de développement. Les contributions sont les bienvenues. N'hésitez pas à ouvrir une *issue* pour signaler un bug ou proposer une nouvelle fonctionnalité.