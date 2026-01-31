import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiCalendar, HiLocationMarker, HiClock, HiUserGroup, HiCurrencyDollar } from 'react-icons/hi';
import { eventsAPI } from '../../services/api';
import GlassCard from '../../components/GlassCard';
import './Feed.css';

function Feed() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const res = await eventsAPI.getAll({ status: 'approved', upcoming: 'true' });
        setEvents(res.data.data.events || []);
      } catch (err) {
        console.error(err);
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  const formatTime = (d) => new Date(d).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  if (loading) {
    return (
      <div className="feed-page">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
        </div>
      </div>
    );
  }

  return (
    <div className="feed-page">
      <div className="feed-container">
        <div className="feed-header">
          <h1>Feed</h1>
          <p>Upcoming events. All data is saved—visible whenever you log in.</p>
        </div>

        <div className="feed-posts">
          {events.length === 0 ? (
            <GlassCard className="feed-post">
              <p className="post-description">No upcoming events. Coordinators can add events; they will appear here once approved.</p>
            </GlassCard>
          ) : (
            events.map((event) => (
              <GlassCard key={event.id} className="feed-post">
                <div className="post-header">
                  <div className="post-author">
                    <div className="author-avatar">{event.club?.name?.charAt(0) || '?'}</div>
                    <div className="author-info">
                      <div className="author-name">{event.club?.name || 'Club'}</div>
                      <div className="post-meta">
                        <span className="club-name">{event.club?.name}</span>
                        <span className="post-time">{formatDate(event.date)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="post-content">
                  <h3
                    className="post-title clickable"
                    onClick={() => navigate(`/student/dashboard/events/${event.id}`)}
                  >
                    {event.title}
                  </h3>
                  <p className="post-description">{event.description || 'No description'}</p>

                  <div className="event-details-card">
                    <div className="event-detail-row">
                      <HiCalendar className="event-icon" />
                      <span>{formatDate(event.date)} {formatTime(event.date)}</span>
                    </div>
                    <div className="event-detail-row">
                      <HiLocationMarker className="event-icon" />
                      <span>{event.venue}</span>
                    </div>
                    <div className="event-stats">
                      <span>{event.registration_count ?? 0} registered</span>
                      <span>•</span>
                      <span>{(event.capacity ?? 0) - (event.registration_count ?? 0)} spots left</span>
                      {event.is_paid && (
                        <>
                          <span>•</span>
                          <span><HiCurrencyDollar size={14} /> ${event.price ?? 0}</span>
                        </>
                      )}
                    </div>
                    <button
                      className="event-register-btn"
                      onClick={() => navigate(`/student/dashboard/events/${event.id}`)}
                    >
                      View Details & Register
                    </button>
                  </div>
                </div>
              </GlassCard>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Feed;
