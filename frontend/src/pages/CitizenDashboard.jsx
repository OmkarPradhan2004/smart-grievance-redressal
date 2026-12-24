import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ComplaintCard from '../components/ComplaintCard';
import StatusBadge from '../components/StatusBadge';

const mockComplaints = [
  {
    id: 1,
    title: 'Pothole on Main Road near bus stop, Sector 4',
    category: 'Roads & Infrastructure',
    status: 'UNDER_REVIEW',
    filed: '2 days ago',
  },
  {
    id: 2,
    title: 'Water leakage near Municipal Office',
    category: 'Water Supply',
    status: 'RESOLVED',
    filed: '5 days ago',
  },
  {
    id: 3,
    title: 'Street light not working on Park Lane',
    category: 'Street Lighting',
    status: 'SUBMITTED',
    filed: '1 day ago',
  },
];

const CitizenDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const stats = [
    { num: 12, label: 'Total complaints' },
    { num: 4, label: 'Pending / review', color: '#D98E04' },
    { num: 6, label: 'Resolved', color: '#2E8B57' },
    { num: 2, label: 'Escalated', color: '#C0392B' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#2B2F33' }}>{user?.name}</h3>
        <span style={{
          fontSize: 10, padding: '2px 8px', borderRadius: 10, background: '#E3E9F0', color: '#1B4D89', fontWeight: 700,
        }}>
          Dashboard
        </span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 12,
          marginBottom: 18,
        }}
      >
        {stats.map((stat, i) => (
          <div
            key={i}
            style={{
              background: '#fff',
              border: '1px solid #D7DEE6',
              borderRadius: 7,
              padding: 16,
            }}
          >
            <div
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: stat.color || '#1B4D89',
                lineHeight: 1.1,
              }}
            >
              {stat.num}
            </div>
            <div style={{ fontSize: 12, color: '#6B7280', marginTop: 3 }}>
              <b>{stat.label}</b>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#2B2F33' }}>Recent complaints</h3>
        <Link to="#" className="link">
          View all
        </Link>
      </div>

      {mockComplaints.map((c) => (
        <div key={c.id}>
          <ComplaintCard complaint={c} />
        </div>
      ))}

      <div style={{ marginTop: 8 }}>
        <Link to="/citizen/complaints/new" className="btn btn-primary btn-sm">
          File new complaint
        </Link>
      </div>
    </div>
  );
};

export default CitizenDashboard;
