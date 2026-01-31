import { useState, useEffect } from 'react';
import { HiCalendar, HiPencil, HiPlus, HiLocationMarker, HiUserGroup, HiCurrencyDollar } from 'react-icons/hi';
import { useAuth } from '../../contexts/AuthContext';
import { eventsAPI, clubsAPI } from '../../services/api';
import GlassCard from '../../components/GlassCard';
import './CoordinatorEvents.css';

function CoordinatorEvents() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    venue: '',
    capacity: 50,
    club_id: '',
    is_paid: false,
    price: 0
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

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

  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  const formatTime = (d) => new Date(d).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        date: new Date(formData.date).toISOString(),
        venue: formData.venue,
        capacity: Number(formData.capacity),
        club_id: formData.club_id,
        is_paid: formData.is_paid,
        price: Number(formData.price) || 0
      };
      if (editingId) {
        await eventsAPI.update(editingId, payload);
        setEditingId(null);
      } else {
        await eventsAPI.create(payload);
      }
      resetForm();
      setShowForm(false);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.errors?.[0] || 'Failed to save event');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      date: '',
      venue: '',
      capacity: 50,
      club_id: myClubs[0]?.id || '',
      is_paid: false,
      price: 0
    });
    setError('');
  };

  const startEdit = (event) => {
    setEditingId(event.id);
    const d = new Date(event.date);
    const dateStr = d.toISOString().slice(0, 16);
    setFormData({
      title: event.title,
      description: event.description || '',
      date: dateStr,
      venue: event.venue,
      capacity: event.capacity,
      club_id: event.club_id,
      is_paid: event.is_paid ?? false,
      price: event.price ?? 0
    });
    setShowForm(true);
  };

  const cancelForm = () => {
    setShowForm(false);
    setEditingId(null);
    resetForm();
  };

  if (loading) {
    return (
      <div className="coordinator-events-page">
        <div className="coordinator-loading">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
        </div>
      </div>
    );
  }

  return (
    <div className="coordinator-events-page">
      <div className="coordinator-page-header">
        <div>
          <h1>Manage Events</h1>
          <p>Add and edit events for your clubs. Students see approved events.</p>
        </div>
        {!editingId && myClubs.length > 0 && (
          <button className="coordinator-btn primary" onClick={() => { setShowForm(true); setEditingId(null); setFormData({ ...formData, club_id: myClubs[0]?.id || '' }); }}>
            <HiPlus size={20} /> Add Event
          </button>
        )}
      </div>

      {showForm && (
        <GlassCard className="coordinator-form-card coordinator-event-form">
          <h3>{editingId ? 'Edit Event' : 'New Event'}</h3>
          <form onSubmit={handleSubmit}>
            {error && <div className="coordinator-error">{error}</div>}
            <div className="form-row">
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Event title"
                  required
                  minLength={2}
                />
              </div>
              <div className="form-group">
                <label>Club</label>
                <select
                  value={formData.club_id}
                  onChange={(e) => setFormData({ ...formData, club_id: e.target.value })}
                  required
                  disabled={!!editingId}
                >
                  <option value="">Select club</option>
                  {myClubs.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Event description"
                rows={3}
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Date & Time</label>
                <input
                  type="datetime-local"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Venue</label>
                <input
                  type="text"
                  value={formData.venue}
                  onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                  placeholder="Venue"
                  required
                />
              </div>
              <div className="form-group">
                <label>Capacity</label>
                <input
                  type="number"
                  min={1}
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                />
              </div>
            </div>
            <div className="form-row paid-row">
              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    checked={formData.is_paid}
                    onChange={(e) => setFormData({ ...formData, is_paid: e.target.checked })}
                  />
                  Paid event
                </label>
              </div>
              {formData.is_paid && (
                <div className="form-group">
                  <label>Price</label>
                  <input
                    type="number"
                    min={0}
                    step={0.01}
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  />
                </div>
              )}
            </div>
            <div className="form-actions">
              <button type="button" className="coordinator-btn secondary" onClick={cancelForm}>
                Cancel
              </button>
              <button type="submit" className="coordinator-btn primary" disabled={submitting}>
                {submitting ? 'Saving...' : (editingId ? 'Update' : 'Create')}
              </button>
            </div>
          </form>
        </GlassCard>
      )}

      <div className="coordinator-events-grid">
        {myEvents.map((event) => (
          <GlassCard key={event.id} className="coordinator-event-card">
            <div className="coordinator-event-header">
              <span className={`event-status ${event.status}`}>{event.status}</span>
              <span className="event-paid-badge">{event.is_paid ? `Paid · $${event.price}` : 'Free'}</span>
            </div>
            <h3 className="coordinator-event-title">{event.title}</h3>
            <p className="coordinator-event-desc">{event.description || 'No description'}</p>
            <div className="coordinator-event-details">
              <span><HiCalendar size={14} /> {formatDate(event.date)} {formatTime(event.date)}</span>
              <span><HiLocationMarker size={14} /> {event.venue}</span>
              <span><HiUserGroup size={14} /> {event.registration_count ?? 0}/{event.capacity}</span>
            </div>
            <p className="coordinator-event-club">{event.club?.name || 'Club'}</p>
            <button className="coordinator-btn small" onClick={() => startEdit(event)}>
              <HiPencil size={16} /> Edit
            </button>
          </GlassCard>
        ))}
      </div>
      {myEvents.length === 0 && !showForm && (
        <p className="coordinator-empty">No events yet. Create a club first, then add events.</p>
      )}
    </div>
  );
}

export default CoordinatorEvents;
