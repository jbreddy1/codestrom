import { useState, useEffect } from 'react';
import { HiUserGroup, HiPencil, HiPlus, HiX } from 'react-icons/hi';
import { useAuth } from '../../contexts/AuthContext';
import { clubsAPI } from '../../services/api';
import GlassCard from '../../components/GlassCard';
import './CoordinatorClubs.css';

function CoordinatorClubs() {
  const { user } = useAuth();
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isClubLead = user?.role === 'club_lead';
  const myClubs = isClubLead ? clubs.filter(c => c.lead_id === user?.id) : clubs;

  useEffect(() => {
    fetchClubs();
  }, []);

  const fetchClubs = async () => {
    try {
      setLoading(true);
      const res = await clubsAPI.getAll();
      setClubs(res.data.data.clubs || []);
    } catch (err) {
      console.error(err);
      setClubs([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (editingId) {
        await clubsAPI.update(editingId, formData);
        setEditingId(null);
      } else {
        await clubsAPI.create(formData);
      }
      setFormData({ name: '', description: '' });
      setShowForm(false);
      fetchClubs();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save club');
    } finally {
      setSubmitting(false);
    }
  };

  const startEdit = (club) => {
    setEditingId(club.id);
    setFormData({ name: club.name, description: club.description || '' });
    setShowForm(true);
  };

  const cancelForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ name: '', description: '' });
    setError('');
  };

  if (loading) {
    return (
      <div className="coordinator-clubs-page">
        <div className="coordinator-loading">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
        </div>
      </div>
    );
  }

  return (
    <div className="coordinator-clubs-page">
      <div className="coordinator-page-header">
        <div>
          <h1>Manage Clubs</h1>
          <p>Create and edit clubs. Students see all clubs here.</p>
        </div>
        {!editingId && (
          <button className="coordinator-btn primary" onClick={() => { setShowForm(true); setEditingId(null); setFormData({ name: '', description: '' }); }}>
            <HiPlus size={20} /> Add Club
          </button>
        )}
      </div>

      {showForm && (
        <GlassCard className="coordinator-form-card">
          <h3>{editingId ? 'Edit Club' : 'New Club'}</h3>
          <form onSubmit={handleSubmit}>
            {error && <div className="coordinator-error">{error}</div>}
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Club name"
                required
                minLength={2}
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Short description"
                rows={3}
              />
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

      <div className="coordinator-clubs-grid">
        {myClubs.map((club) => (
          <GlassCard key={club.id} className="coordinator-club-card">
            <div className="coordinator-club-header">
              <HiUserGroup size={24} className="club-icon" />
              <h3>{club.name}</h3>
            </div>
            <p className="coordinator-club-desc">{club.description || 'No description'}</p>
            <div className="coordinator-club-meta">
              <span>Events: {club.event_count ?? 0}</span>
              {club.lead && <span>Lead: {club.lead.name}</span>}
            </div>
            <button className="coordinator-btn small" onClick={() => startEdit(club)}>
              <HiPencil size={16} /> Edit
            </button>
          </GlassCard>
        ))}
      </div>
      {myClubs.length === 0 && !showForm && (
        <p className="coordinator-empty">No clubs yet. Add a club to get started.</p>
      )}
    </div>
  );
}

export default CoordinatorClubs;
