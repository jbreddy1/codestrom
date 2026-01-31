import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  HiCalendar,
  HiClock,
  HiLocationMarker,
  HiUserGroup,
  HiArrowLeft,
  HiCheckCircle,
  HiCurrencyDollar
} from 'react-icons/hi';
import { useAuth } from '../../contexts/AuthContext';
import { eventsAPI, registrationsAPI } from '../../services/api';
import GlassCard from '../../components/GlassCard';
import './EventDetail.css';

function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isRegistered, setIsRegistered] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);
        const res = await eventsAPI.getById(id);
        const ev = res.data.data.event;
        setEvent(ev);
        const myReg = (ev.registrations || []).find(r => r.user?.id === user?.id);
        setIsRegistered(myReg?.status === 'registered');
      } catch (err) {
        setEvent(null);
      } finally {
        setLoading(false);
      }
    };
    if (id && user) fetchEvent();
  }, [id, user?.id]);

  const handleRegister = async () => {
    if (!event || isRegistered) return;
    setActionLoading(true);
    setError('');
    try {
      await registrationsAPI.register(event.id);
      setIsRegistered(true);
      const res = await eventsAPI.getById(id);
      setEvent(res.data.data.event);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCancel = async () => {
    if (!event || !isRegistered) return;
    setActionLoading(true);
    setError('');
    try {
      await registrationsAPI.cancel(event.id);
      setIsRegistered(false);
      const res = await eventsAPI.getById(id);
      setEvent(res.data.data.event);
    } catch (err) {
      setError(err.response?.data?.message || 'Cancel failed');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="event-detail-page">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="event-detail-page">
        <div className="error-state">
          <p>Event not found</p>
          <button onClick={() => navigate('/student/dashboard/feed')}>Back to Feed</button>
        </div>
      </div>
    );
  }

  const registrationCount = event.registration_count ?? event.registrations?.length ?? 0;
  const capacity = event.capacity ?? 0;
  const availableSpots = capacity - registrationCount;
  const isEventPast = new Date(event.date) < new Date();
  const isEventFull = availableSpots <= 0;
  const isPaid = event.is_paid && (event.price ?? 0) > 0;
  const price = event.price ?? 0;

  return (
    <div className="event-detail-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <HiArrowLeft size={20} />
        Back
      </button>

      <div className="event-detail-container">
        <div className="event-main">
          <div className="event-header">
            <div className="event-club-info">
              <span className="club-badge">{event.club?.name || 'Club'}</span>
              {isPaid ? (
                <span className="event-type paid-badge"><HiCurrencyDollar size={14} /> Paid · ${price}</span>
              ) : (
                <span className="event-type">Free</span>
              )}
            </div>
            <h1 className="event-title">{event.title}</h1>
            <p className="event-description">{event.description || 'No description'}</p>
          </div>

          <GlassCard className="event-details-card">
            <h3>Event Details</h3>
            <div className="details-grid">
              <div className="detail-item">
                <HiCalendar className="detail-icon" />
                <div>
                  <div className="detail-label">Date</div>
                  <div className="detail-value">
                    {new Date(event.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </div>
                </div>
              </div>
              <div className="detail-item">
                <HiClock className="detail-icon" />
                <div>
                  <div className="detail-label">Time</div>
                  <div className="detail-value">
                    {new Date(event.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
              <div className="detail-item">
                <HiLocationMarker className="detail-icon" />
                <div>
                  <div className="detail-label">Venue</div>
                  <div className="detail-value">{event.venue}</div>
                </div>
              </div>
              <div className="detail-item">
                <HiUserGroup className="detail-icon" />
                <div>
                  <div className="detail-label">Capacity</div>
                  <div className="detail-value">
                    {registrationCount} / {capacity} registered
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="event-sidebar">
          <GlassCard className="registration-card">
            {isRegistered ? (
              <div className="success-state">
                <HiCheckCircle className="success-icon" />
                <h3>You're Registered</h3>
                <p>You have registered for this event.</p>
                <button
                  className="view-registrations-btn"
                  onClick={() => navigate('/student/dashboard/registrations')}
                >
                  View My Registrations
                </button>
                {!isEventPast && (
                  <button
                    className="cancel-reg-btn"
                    onClick={handleCancel}
                    disabled={actionLoading}
                  >
                    {actionLoading ? 'Cancelling...' : 'Cancel registration'}
                  </button>
                )}
              </div>
            ) : (
              <>
                <h3>Registration</h3>
                {error && <div className="event-detail-error">{error}</div>}
                {isPaid && (
                  <div className="fee-info">
                    <span className="fee-label">Fee:</span>
                    <span className="fee-amount">${price}</span>
                  </div>
                )}
                {!isPaid && (
                  <div className="fee-info free">
                    <span>Free Event</span>
                  </div>
                )}
                <div className="registration-status">
                  <div className="status-item">
                    <span>Registered:</span>
                    <span>{registrationCount}</span>
                  </div>
                  <div className="status-item">
                    <span>Available:</span>
                    <span>{availableSpots}</span>
                  </div>
                </div>
                {isEventPast ? (
                  <button className="register-btn" disabled>Event Ended</button>
                ) : isEventFull ? (
                  <button className="register-btn" disabled>Event Full</button>
                ) : (
                  <button
                    className="register-btn primary"
                    onClick={handleRegister}
                    disabled={actionLoading}
                  >
                    {actionLoading ? 'Registering...' : (isPaid ? `Register · $${price}` : 'Register Now')}
                  </button>
                )}
              </>
            )}
          </GlassCard>

          {event.club && (
            <GlassCard className="club-info-card">
              <h3>Organized by</h3>
              <div className="club-details">
                <div className="club-logo-large">{event.club.name?.charAt(0) || '?'}</div>
                <div className="club-name">{event.club.name}</div>
                <p className="club-description">{event.club.description || ''}</p>
                <button
                  className="view-club-btn"
                  onClick={() => navigate(`/student/dashboard/clubs/${event.club.id}`)}
                >
                  View Club
                </button>
              </div>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
}

export default EventDetail;
