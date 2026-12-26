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
    { num: 12, label: 'Total complaints', color: 'var(--primary)' },
    { num: 4, label: 'Pending / review', color: 'var(--warning)' },
    { num: 6, label: 'Resolved', color: 'var(--success)' },
    { num: 2, label: 'Escalated', color: 'var(--danger)' },
  ];

  return (
    <div className="page">
      <div className="sec-head">
        <h3>{user?.name}</h3>
        <span className="tag">Dashboard</span>
      </div>

      <div className="stat-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat">
            <div className="num" style={{ color: stat.color }}>{stat.num}</div>
            <div className="lbl"><b>{stat.label}</b></div>
          </div>
        ))}
      </div>

      <div className="sec-head" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h3>Recent complaints</h3>
        <Link to="#" className="link btn-ghost btn-sm">View all</Link>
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
