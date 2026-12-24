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
    { id: 2, status: 'UNDER_REVIEW', date: '13 Dec', body: 'Reviewing citizen\'s complaint.', remarks: 'Note: inspection planned for tomorrow.' },
  ];

  const [newStatus, setNewStatus] = useState('UNDER_REVIEW');
  const [remarks, setRemarks] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    navigate('/officer/queue');
  };

  return (
    <div style={{ display: 'flex', gap: 14 }}>
      <div style={{ flex: '0 0 540px' }}>
        <div
          style={{
            background: '#fff',
            border: '1px solid #D7DEE6',
            borderRadius: 7,
            padding: 14,
            marginBottom: 12,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 3 }}>
              {complaint.title}
            </h4>
            <div style={{ fontSize: 11, color: '#6B7280', marginBottom: 3 }}>
              Citizen: {complaint.citizen} &nbsp; &middot; &nbsp; {complaint.category}
            </div>
            <div style={{ fontSize: 11, color: '#6B7280', marginBottom: 3 }}>
              Location: {complaint.location} &nbsp; &middot; &nbsp; Filed: {complaint.filed}
            </div>
          </div>
          <StatusBadge status={complaint.status} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 12, color: '#2B2F33', marginBottom: 8 }}>
              {complaint.description}
            </p>
            <div style={{ fontSize: 11, color: '#6B7280', fontWeight: 600, marginBottom: 8 }}>
              Citizen's files:
            </div>
            <div
              style={{
                border: '1px dashed #D7DEE6',
                borderRadius: 6,
                padding: 8,
                background: '#FAFBFC',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <span style={{ fontSize: 22, color: '#6B7280' }}>&#8593;</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 12 }}>{complaint.documents[0].name}</div>
                  <div style={{ fontSize: 10, color: '#6B7280' }}>
                    {complaint.documents[0].type} &bull; {complaint.documents[0].size}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ flex: 1 }}>
        <div
          style={{
            background: '#F4F7FA',
            border: '1px solid #D7DEE6',
            borderRadius: 7,
            padding: 16,
            marginTop: 18,
          }}
        >
          <h4 style={{
            fontSize: 13, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.3,
            color: '#1B4D89', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 7,
          }}>
            Change status
          </h4>
          <form onSubmit={handleSave} noValidate>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5, color: '#2B2F33' }}>
                New status <span style={{ color: '#C0392B', marginLeft: 1 }}>*</span>
              </label>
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
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5, color: '#2B2F33' }}>
                Remarks
              </label>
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

        <div style={{ marginTop: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: '#2B2F33' }}>History</h3>
            <span style={{
              fontSize: 10, padding: '2px 8px', borderRadius: 10, background: '#D7DEE6', color: '#6B7280',
            }}>
              Timeline
            </span>
          </div>
          <StatusTimeline history={history} />
        </div>
      </div>
    </div>
  );
};

export default UpdateComplaint;
