import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Importe le hook pour la navigation
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import RendezVousForm from '../RendezVousForm';
import SalleAttente from '../SalleAttente';

function AgendaPage() {
  const [events, setEvents] = useState([]);
  const [modalInfo, setModalInfo] = useState({
    isOpen: false,
    start: null,
    end: null,
    eventToEdit: null,
  });
  const navigate = useNavigate(); // Initialise le hook de navigation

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
            patient_id: rdv.patient,
            statut: rdv.statut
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

  const handleCreateInvoice = (eventId) => {
    if (window.confirm('Voulez-vous vraiment créer une facture pour ce rendez-vous ?')) {
      fetch(`http://localhost:8000/api/rendezvous/${eventId}/creer_facture/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      })
      .then(response => {
        if (!response.ok) {
          return response.json().then(err => { throw new Error(err.error || 'Erreur inconnue') });
        }
        return response.json();
      })
      .then(data => {
        if (data.id) {
          // Si la création réussit, on navigue vers la page de la facture
          navigate(`/facture/${data.id}`);
        } else if (data.error) {
          alert(`Erreur: ${data.error}`);
        }
      })
      .catch(error => {
        console.error('Erreur lors de la création de la facture:', error);
        alert(`Erreur : ${error.message}`);
      });
    }
  };

  const renderEventContent = (eventInfo) => {
    return (
      <div className="event-content-wrapper">
        <div className="event-text">
          <b>{eventInfo.timeText}</b>
          <br />
          <i>{eventInfo.event.title}</i>
          <br/>
          <span>{eventInfo.event.extendedProps.patient_nom}</span>
        </div>
        {eventInfo.event.extendedProps.statut === 'Terminé' && (
          <button
            className="invoice-button"
            onClick={(e) => {
              e.stopPropagation();
              handleCreateInvoice(eventInfo.event.id);
            }}
          >
            Facturer
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="page-container agenda-layout">
      <div className="agenda-main">
        <div className="card">
          <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            initialView="timeGridWeek"
            headerToolbar={{
              left: 'prev,next today',
              center: 'title',
              right: 'dayGridMonth,timeGridWeek,timeGridDay'
            }}
            events={events}
            editable={true}
            selectable={true}
            locale="fr"
            buttonText={{
                today:    "Aujourd'hui",
                month:    'Mois',
                week:     'Semaine',
                day:      'Jour',
            }}
            select={handleDateSelect}
            eventClick={handleEventClick}
            eventContent={renderEventContent}
          />
        </div>
      </div>
      <div className="agenda-sidebar">
        <SalleAttente events={events} />
      </div>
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

export default AgendaPage;