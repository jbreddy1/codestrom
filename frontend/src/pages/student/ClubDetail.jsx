import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { HiArrowLeft, HiUserGroup, HiCalendar, HiMail, HiAcademicCap } from 'react-icons/hi';
import { clubsAPI } from '../../services/api';
import GlassCard from '../../components/GlassCard';
import './ClubDetail.css';

function ClubDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [club, setClub] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchClub = async () => {
      try {
        setLoading(true);
        const res = await clubsAPI.getById(id);
        setClub(res.data.data.club);
      } catch (err) {
        setError('Club not found');
        setClub(null);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchClub();
  }, [id]);

  if (loading) {
    return (
      <div className="club-detail-page">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
        </div>
      </div>
    );
  }

  if (error || !club) {
    return (
      <div className="club-detail-page">
        <div className="error-state">
          <p>{error || 'Club not found'}</p>
          <button onClick={() => navigate('/student/dashboard/clubs')}>Back to Clubs</button>
        </div>
      </div>
    );
  }

  const events = club.events || [];
  const upcomingEvents = events.filter(e => new Date(e.date) >= new Date() && e.status === 'approved');
  const pastEventsList = events.filter(e => new Date(e.date) < new Date());

  return (
    <div className="club-detail-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <HiArrowLeft size={20} />
        Back
      </button>

      <div className="club-header-section">
        <div className="club-logo-hero">{club.name?.charAt(0) || '?'}</div>
        <div className="club-header-info">
          <h1>{club.name}</h1>
          <p className="club-description-main">{club.description || 'No description'}</p>
          <div className="club-stats-header">
            <div className="stat">
              <HiCalendar className="stat-icon" />
              <span>{events.length} Events</span>
            </div>
            {club.lead && (
              <div className="stat">
                <HiUserGroup className="stat-icon" />
                <span>Lead: {club.lead.name}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="club-content">
        <div className="club-main">
          {club.lead && (
            <GlassCard className="leadership-card main-lead">
              <h2>Club Lead</h2>
              <div className="leader-item">
                <div className="leader-avatar">
                  <HiAcademicCap size={20} />
                </div>
                <div className="leader-info">
                  <div className="leader-name">{club.lead.name}</div>
                  <div className="leader-email">
                    <HiMail size={14} />
                    {club.lead.email}
                  </div>
                </div>
              </div>
            </GlassCard>
          )}

          {upcomingEvents.length > 0 && (
            <GlassCard className="past-events-card">
              <h2>Upcoming Events</h2>
              <div className="past-events-list">
                {upcomingEvents.map((event) => (
                  <div
                    key={event.id}
                    className="past-event-item clickable"
                    onClick={() => navigate(`/student/dashboard/events/${event.id}`)}
                  >
                    <div className="event-date-small">
                      <HiCalendar className="date-icon" />
                      <span>{new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                    </div>
                    <div className="event-info">
                      <div className="event-title-small">{event.title}</div>
                      <div className="event-participants">{event.venue}</div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          )}

          {pastEventsList.length > 0 && (
            <GlassCard className="past-events-card">
              <h2>Past Events</h2>
              <div className="past-events-list">
                {pastEventsList.map((event) => (
                  <div
                    key={event.id}
                    className="past-event-item clickable"
                    onClick={() => navigate(`/student/dashboard/past-events/${event.id}`)}
                  >
                    <div className="event-date-small">
                      <HiCalendar className="date-icon" />
                      <span>{new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                    </div>
                    <div className="event-info">
                      <div className="event-title-small">{event.title}</div>
                      <div className="event-participants">{event.venue}</div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          )}

          {events.length === 0 && (
            <GlassCard>
              <p className="history-text">No events yet. Check back later.</p>
            </GlassCard>
          )}
        </div>

        <div className="club-sidebar">
          <GlassCard className="join-club-card">
            <h3>View Events</h3>
            <p>See all events by this club and register from the Events page.</p>
            <button className="join-btn" onClick={() => navigate('/student/dashboard/events')}>
              Browse Events
            </button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

export default ClubDetail;
