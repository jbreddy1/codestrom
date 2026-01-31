import { HiUser, HiMail, HiShield } from 'react-icons/hi';
import { useAuth } from '../../contexts/AuthContext';
import GlassCard from '../../components/GlassCard';
import './CoordinatorProfile.css';

function CoordinatorProfile() {
  const { user } = useAuth();

  return (
    <div className="coordinator-profile-page">
      <h1>Profile</h1>
      <GlassCard className="coordinator-profile-card">
        <div className="coordinator-profile-avatar">
          {user?.name?.charAt(0)?.toUpperCase() || 'C'}
        </div>
        <h2>{user?.name || 'Coordinator'}</h2>
        <div className="coordinator-profile-details">
          <span><HiMail size={18} /> {user?.email}</span>
          <span><HiShield size={18} /> {user?.role === 'club_lead' ? 'Club Coordinator' : user?.role}</span>
        </div>
      </GlassCard>
    </div>
  );
}

export default CoordinatorProfile;
