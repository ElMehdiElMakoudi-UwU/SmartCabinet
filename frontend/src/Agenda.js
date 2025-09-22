import React, { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
// CORRECTION : On ajoute les imports manquants ici
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import RendezVousForm from './RendezVousForm';

function Agenda() {
  const [events, setEvents] = useState([]);
  const [modalInfo, setModalInfo] = useState({
    isOpen: false,
    start: null,
    end: null,
    eventToEdit: null,
  });

  const fetchEvents = () => {
    fetch('http://localhost:8000/api/rendezvous/')
      .then(response => response.json())
      .then(data => {
        const formattedEvents = data.map(rdv => ({
          id: rdv.id,
          title: rdv.motif,
          start: rdv.date_heure_debut,
          end: rdv.date_heure_fin,
          extendedProps: { 
            patient_nom: rdv.patient_nom, 
            notes: rdv.notes,
            // On ajoute l'ID du patient ici, ce sera utile
            patient_id: rdv.patient 
          }
        }));
        setEvents(formattedEvents);
      })
      .catch(error => console.error('Erreur lors de la récupération des RDV:', error));
  };
  
  useEffect(() => {
    fetchEvents();
  }, []);

  const handleDateSelect = (selectInfo) => {
    setModalInfo({
      isOpen: true,
      start: selectInfo.startStr,
      end: selectInfo.endStr,
      eventToEdit: null,
    });
  };

  const handleEventClick = (clickInfo) => {
    setModalInfo({
      isOpen: true,
      start: clickInfo.event.startStr,
      end: clickInfo.event.endStr,
      eventToEdit: clickInfo.event,
    });
  };

  const handleModalClose = () => {
    setModalInfo({ isOpen: false, start: null, end: null, eventToEdit: null });
  };

  const handleRdvSuccess = () => {
    handleModalClose();
    fetchEvents();
  };

  return (
    <div style={{ padding: '20px', color: 'black' }}>
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="timeGridWeek"
        headerToolbar={{ left: 'prev,next today', center: 'title', right: 'dayGridMonth,timeGridWeek,timeGridDay' }}
        events={events}
        editable={true}
        selectable={true}
        locale="fr"
        buttonText={{ today: "Aujourd'hui", month: 'Mois', week: 'Semaine', day: 'Jour' }}
        select={handleDateSelect}
        eventClick={handleEventClick}
      />

      <RendezVousForm
        isOpen={modalInfo.isOpen}
        onClose={handleModalClose}
        onSuccess={handleRdvSuccess}
        start={modalInfo.start}
        end={modalInfo.end}
        eventToEdit={modalInfo.eventToEdit}
      />
    </div>
  );
}

// CORRECTION : On ajoute l'export manquant ici
export default Agenda;