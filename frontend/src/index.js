import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// ANCIENNES LIGNES QUI CAUSENT L'ERREUR :
// import '@fullcalendar/core/main.css';
// import '@fullcalendar/daygrid/main.css';
// import '@fullcalendar/timegrid/main.css';

// Il suffit de les supprimer.
// Les versions récentes de create-react-app avec FullCalendar
// gèrent l'import des styles de manière plus implicite
// lorsque les plugins sont chargés dans le composant Agenda.

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);