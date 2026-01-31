import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiUserGroup, HiCalendar, HiArrowRight } from 'react-icons/hi';
import { clubsAPI } from '../../services/api';
import GlassCard from '../../components/GlassCard';
import './Clubs.css';

function Clubs() {
  const navigate = useNavigate();
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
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
    fetchClubs();
  }, []);

  const filteredClubs = clubs.filter(
    club =>
      club.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      club.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="clubs-page">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
        </div>
      </div>
    );
  }

  return (
    <div className="clubs-page">
      <div className="clubs-header">
        <div>
          <h1>Explore Clubs</h1>
          <p>Discover clubs added by coordinators. All club data is saved and visible here.</p>
        </div>
      </div>

      <div className="clubs-search" style={{ marginBottom: '1.5rem' }}>
        <input
          type="text"
          placeholder="Search clubs..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="events-search"
          style={{ maxWidth: '400px' }}
        />
      </div>

      <div className="clubs-grid">
        {filteredClubs.map(club => (
          <GlassCard key={club.id} className="club-card">
            <div className="club-header">
              <div className="club-logo">{club.name?.charAt(0) || '?'}</div>
              <div className="club-info">
                <h3 className="club-name">{club.name}</h3>
                <span className="club-category">Club</span>
              </div>
            </div>

            <p className="club-description">{club.description || 'No description'}</p>

            <div className="club-stats">
              <div className="stat-item">
                <HiCalendar className="stat-icon" />
                <span>{club.event_count ?? 0} events</span>
              </div>
              {club.lead && (
                <div className="stat-item">
                  <HiUserGroup className="stat-icon" />
                  <span>Lead: {club.lead.name}</span>
                </div>
              )}
            </div>

            <button 
              className="club-view-btn"
              onClick={() => navigate(`/student/dashboard/clubs/${club.id}`)}
            >
              View Club
              <HiArrowRight size={18} />
            </button>
          </GlassCard>
        ))}
      </div>
      {filteredClubs.length === 0 && (
        <p className="empty-events" style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem' }}>
          No clubs found. Coordinators can add clubs from their dashboard.
        </p>
      )}
    </div>
  );
}

export default Clubs;
