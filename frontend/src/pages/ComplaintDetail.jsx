import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';
import StatusTimeline from '../components/StatusTimeline';

const ComplaintDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const complaint = {
    id: id || '4472',
    title: 'Pothole on Main Road near bus stop, Sector 4',
    category: 'Roads & Infrastructure',
    status: 'UNDER_REVIEW',
    location: 'Sector 4, Main Road',
    filed: '12 Dec 2026',
    description: 'Large pothole near the bus stop. Vehicles swerve to avoid it. Needs repair before rains.',
    documents: [
      { name: 'pothole.jpg', type: 'JPG', size: '840 KB' },
    ],
  };

  const history = [
    { id: 1, status: 'SUBMITTED', date: '12 Dec', body: 'Filed and sent to Roads & Infrastructure.' },
    { id: 2, status: 'UNDER_REVIEW', date: 'Pending', body: 'Officer is checking the complaint.' },
    { id: 3, status: 'IN_PROGRESS', date: 'Pending', body: 'Work has started on the issue.' },
    { id: 4, status: 'RESOLVED', date: 'Pending', body: 'Issue marked resolved.' },
  ];

  return (
    <div className="two-col">
      <div>
        <div className="card compact">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
            <div>
              <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 3, color: 'var(--text)' }}>
                {complaint.title}
              </h4>
              <div className="meta">Category: {complaint.category}</div>
              <div className="meta">Location: {complaint.location}</div>
              <div className="meta">Filed: {complaint.filed}</div>
            </div>
            <StatusBadge status={complaint.status} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 12, color: 'var(--text)', marginBottom: 8 }}>
              {complaint.description}
            </p>
            <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, marginBottom: 8 }}>
              Attached files:
            </div>
            <div style={{
              border: '1px dashed var(--border)',
              borderRadius: 6,
              padding: 8,
              background: '#FAFBFC',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <span style={{ fontSize: 22, color: 'var(--muted)' }}>&#8593;</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 12 }}>{complaint.documents[0].name}</div>
                  <div style={{ fontSize: 10, color: 'var(--muted)' }}>
                    {complaint.documents[0].type} &bull; {complaint.documents[0].size}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div style={{ marginBottom: 12 }}>
          <div className="sec-head">
            <h3>Status history</h3>
            <span className="tag">Timeline</span>
          </div>
        </div>
        <StatusTimeline history={history} />
      </div>
    </div>
  );
};

export default ComplaintDetail;
