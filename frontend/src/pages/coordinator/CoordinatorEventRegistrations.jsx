import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiClipboardList, HiUserGroup, HiArrowRight, HiCalendar } from 'react-icons/hi';
import { useAuth } from '../../contexts/AuthContext';
import { eventsAPI, clubsAPI } from '../../services/api';
import GlassCard from '../../components/GlassCard';
import './CoordinatorEventRegistrations.css';

function CoordinatorEventRegistrations() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);

  const isClubLead = user?.role === 'club_lead';
  const myClubs = isClubLead ? clubs.filter(c => c.lead_id === user?.id) : clubs;
  const myClubIds = myClubs.map(c => c.id);
  const myEvents = isClubLead ? events.filter(e => myClubIds.includes(e.club_id)) : events;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [eventsRes, clubsRes] = await Promise.all([
        eventsAPI.getAll({ upcoming: 'true' }),
        clubsAPI.getAll()
      ]);
      setEvents(eventsRes.data.data.events || []);
      setClubs(clubsRes.data.data.clubs || []);
    } catch (err) {
      console.error(err);
      setEvents([]);
      setClubs([]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

  if (loading) {
    return (
      <div className="coordinator-registrations-page">
        <div className="coordinator-loading">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
        </div>
      </div>
    );
  }

  return (
    <div className="coordinator-registrations-page">
      <div className="coordinator-page-header">
        <div>
          <h1>Event Registrations</h1>
          <p>See who registered for each event. Student registrations are visible here.</p>
        </div>
      </div>

      <div className="coordinator-reg-events-grid">
        {myEvents.map((event) => (
          <GlassCard key={event.id} className="coordinator-reg-event-card">
            <div className="coordinator-reg-event-header">
              <HiCalendar size={20} />
              <h3>{event.title}</h3>
            </div>
            <p className="coordinator-reg-event-meta">
              {event.club?.name} · {formatDate(event.date)}
            </p>
            <div className="coordinator-reg-event-stats">
              <span><HiUserGroup size={16} /> {event.registration_count ?? 0} registered</span>
              <span>{event.registration_count ?? 0}/{event.capacity} spots</span>
            </div>
            <button
              className="coordinator-btn primary view-reg-btn"
              onClick={() => navigate(`/coordinator/dashboard/events/${event.id}/registrations`)}
            >
              View registrations
              <HiArrowRight size={18} />
            </button>
          </GlassCard>
        ))}
      </div>
      {myEvents.length === 0 && (
        <p className="coordinator-empty">No events yet. Create clubs and events first.</p>
      )}
    </div>
  );
}

export default CoordinatorEventRegistrations;
