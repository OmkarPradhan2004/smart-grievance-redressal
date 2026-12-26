import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';
import StatusTimeline from '../components/StatusTimeline';

const UpdateComplaint = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const complaint = {
    id: id || '4472',
    title: 'Pothole on Main Road near bus stop, Sector 4',
    category: 'Roads & Infrastructure',
    status: 'UNDER_REVIEW',
    citizen: 'Ramesh Kumar',
    location: 'Sector 4, Main Road',
    filed: '12 Dec 2026',
    description: 'Citizen reports a large pothole near the bus stop causing vehicles to swerve.',
    documents: [
      { name: 'pothole.jpg', type: 'JPG', size: '840 KB' },
    ],
  };

  const history = [
    { id: 1, status: 'SUBMITTED', date: '12 Dec', body: 'Filed and routed to Roads & Infrastructure.' },
    { id: 2, status: 'UNDER_REVIEW', date: '13 Dec', body: "Reviewing citizen's complaint.", remarks: 'Note: inspection planned for tomorrow.' },
  ];

  const [newStatus, setNewStatus] = useState('UNDER_REVIEW');
  const [remarks, setRemarks] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    navigate('/officer/queue');
  };

  return (
    <div className="two-col">
      <div>
        <div className="card compact">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
            <div>
              <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 3, color: 'var(--text)' }}>
                {complaint.title}
              </h4>
              <div className="meta">Citizen: {complaint.citizen} &nbsp; &middot; &nbsp; {complaint.category}</div>
              <div className="meta">Location: {complaint.location} &nbsp; &middot; &nbsp; Filed: {complaint.filed}</div>
            </div>
            <StatusBadge status={complaint.status} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 12, color: 'var(--text)', marginBottom: 8 }}>
              {complaint.description}
            </p>
            <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, marginBottom: 8 }}>
              Citizen's files:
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
        <div className="panel">
          <h4 style={{
            fontSize: 13, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.3,
            color: 'var(--primary)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 7,
          }}>
            Change status
          </h4>
          <form onSubmit={handleSave} noValidate>
            <div className="form-row">
              <label>New status <span className="req">*</span></label>
              <select
                className="form-control"
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
              >
                <option value="UNDER_REVIEW">Under review</option>
                <option value="IN_PROGRESS">In progress</option>
                <option value="RESOLVED">Resolved</option>
                <option value="REJECTED">Rejected</option>
              </select>
            </div>
            <div className="form-row" style={{ gridColumn: '1 / -1' }}>
              <label>Remarks</label>
              <textarea
                className="form-control"
                rows={3}
                placeholder="Add your note..."
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <button type="submit" className="btn btn-primary btn-sm">
                Save
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => navigate('/officer/queue')}>
                Cancel
              </button>
            </div>
          </form>
        </div>

        <div className="ab-section" style={{ marginTop: 18 }}>
          <div className="sec-head">
            <h3>History</h3>
            <span className="tag">Timeline</span>
          </div>
          <StatusTimeline history={history} />
        </div>
      </div>
    </div>
  );
};

export default UpdateComplaint;
