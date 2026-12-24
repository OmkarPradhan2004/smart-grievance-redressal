import { useState } from 'react';

const mockEscalations = [
  {
    id: 301,
    title: 'Power outage in Ward 3',
    department: 'Electricity',
    status: 'IN_PROGRESS',
    overdue: 'Overdue by 8 days',
    filed: '08 Dec',
  },
  {
    id: 302,
    title: 'Water leakage near Municipal Office',
    department: 'Water',
    status: 'IN_PROGRESS',
    overdue: 'Overdue by 12 days',
    filed: '10 Dec',
  },
];

const AdminEscalations = () => {
  const [showDialog, setShowDialog] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const handleEscalate = (complaint) => {
    setSelectedComplaint(complaint);
    setShowDialog(true);
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#2B2F33' }}>Overdue complaints</h3>
        <span style={{
          fontSize: 10, padding: '2px 8px', borderRadius: 10, background: '#D7DEE6', color: '#6B7280',
        }}>
          Past SLA
        </span>
      </div>

      <p style={{ fontSize: 12, color: '#6B7280', marginBottom: 12 }}>
        Complaints past the response deadline are listed below. Escalate with a reason.
      </p>

      <table>
        <thead>
          <tr>
            <th>Complaint</th>
            <th>Department</th>
            <th>Status</th>
            <th style={{ width: '16%' }}>Filed</th>
            <th style={{ width: '20%' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {mockEscalations.map((c) => (
            <tr key={c.id}>
              <td>
                <b>{c.title}</b>
                <br />
                <span style={{ fontSize: 11, color: '#6B7280' }}>{c.overdue}</span>
              </td>
              <td>
                <span style={{
                  background: '#FBF3DC',
                  color: '#8A5A00',
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  padding: '2px 9px',
                  borderRadius: 10,
                }}>
                  {c.department}
                </span>
              </td>
              <td>
                <StatusBadge status={c.status} />
              </td>
              <td>{c.filed}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleEscalate(c)}
                >
                  Escalate
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showDialog && selectedComplaint && (
        <div
          style={{
            marginTop: 20,
            border: '1px dashed #D7DEE6',
            borderRadius: 7,
            padding: 14,
            background: '#FDF6F6',
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 700, color: '#C0392B', marginBottom: 5 }}>
            Escalate complaint (example)
          </div>
          <div style={{ fontSize: 11, color: '#2B2F33', marginBottom: 8 }}>
            {selectedComplaint.title}
          </div>
          <div style={{ marginBottom: 10 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5, color: '#2B2F33' }}>
              Reason <span style={{ color: '#C0392B', marginLeft: 1 }}>*</span>
            </label>
            <textarea
              className="form-control"
              rows={2}
              placeholder="Why is this being escalated?"
            />
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => { setShowDialog(false); setSelectedComplaint(null); }}
            >
              Confirm
            </button>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => { setShowDialog(false); setSelectedComplaint(null); }}
            >
              Cancel
            </button>
          </div>
          <div style={{ marginTop: 8, fontSize: 11, color: '#6B7280' }}>
            Reason saved with admin name and timestamp.
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEscalations;
