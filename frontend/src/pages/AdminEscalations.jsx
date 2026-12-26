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
    <div className="page">
      <div className="sec-head">
        <h3>Overdue complaints</h3>
        <span className="tag">Past SLA</span>
      </div>

      <p style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 12 }}>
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
                <span style={{ fontSize: 11, color: 'var(--muted)' }}>{c.overdue}</span>
              </td>
              <td>
                <span className="chip-inline" style={{ background: '#FBF3DC', color: '#8A5A00' }}>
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
        <div className="panel" style={{ marginTop: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--danger)', marginBottom: 5 }}>
            Escalate complaint (example)
          </div>
          <div style={{ fontSize: 11, color: 'var(--text)', marginBottom: 8 }}>
            {selectedComplaint.title}
          </div>
          <div style={{ marginBottom: 10 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5, color: 'var(--text)' }}>
              Reason <span className="req">*</span>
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
          <div style={{ marginTop: 8, fontSize: 11, color: 'var(--muted)' }}>
            Reason saved with admin name and timestamp.
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEscalations;
