import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { HiArrowLeft, HiUser, HiMail, HiClipboardList } from 'react-icons/hi';
import { registrationsAPI, eventsAPI } from '../../services/api';
import GlassCard from '../../components/GlassCard';
import './CoordinatorEventRegistrationsDetail.css';

function CoordinatorEventRegistrationsDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await eventsAPI.getById(id);
        setEvent(res.data.data.event);
      } catch (err) {
        setError('Event not found');
        setEvent(null);
      }
    };
    fetchEvent();
  }, [id]);

  useEffect(() => {
    if (!id) return;
    const fetchRegistrations = async () => {
      try {
        setLoading(true);
        const res = await registrationsAPI.getEventRegistrations(id);
        setRegistrations(res.data.data.registrations || []);
      } catch (err) {
        setRegistrations([]);
      } finally {
        setLoading(false);
      }
    };
    fetchRegistrations();
  }, [id]);

  const registered = registrations.filter(r => r.status === 'registered');

  if (error) {
    return (
      <div className="coordinator-reg-detail-page">
        <p className="coordinator-error">{error}</p>
        <button className="coordinator-btn secondary" onClick={() => navigate('/coordinator/dashboard/registrations')}>
          Back to list
        </button>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="coordinator-reg-detail-page">
        <div className="coordinator-loading">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
        </div>
      </div>
    );
  }

  return (
    <div className="coordinator-reg-detail-page">
      <button className="coordinator-back-btn" onClick={() => navigate('/coordinator/dashboard/registrations')}>
        <HiArrowLeft size={20} /> Back to events
      </button>

      <div className="coordinator-reg-detail-header">
        <h1>{event.title}</h1>
        <p>{event.club?.name} · {new Date(event.date).toLocaleString()}</p>
        <p className="coordinator-reg-detail-venue">{event.venue}</p>
      </div>

      <div className="coordinator-reg-detail-stats">
        <span>{registered.length} registered</span>
        <span>{event.capacity - registered.length} spots left</span>
      </div>

      <h2 className="coordinator-reg-detail-list-title">
        <HiClipboardList size={22} /> Registered students
      </h2>

      {loading ? (
        <div className="coordinator-loading">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
        </div>
      ) : registered.length === 0 ? (
        <p className="coordinator-empty">No registrations yet.</p>
      ) : (
        <div className="coordinator-reg-list">
          {registered.map((reg) => (
            <GlassCard key={reg.id} className="coordinator-reg-item">
              <HiUser size={20} className="reg-item-icon" />
              <div className="coordinator-reg-item-info">
                <span className="reg-item-name">{reg.user?.name || 'Unknown'}</span>
                <span className="reg-item-email"><HiMail size={14} /> {reg.user?.email || ''}</span>
              </div>
              <span className="reg-item-status">{reg.status}</span>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}

export default CoordinatorEventRegistrationsDetail;
