import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { getChipClass, isComplaintOverdue } from '../utils/formatters';

const AdminEscalations = () => {
  const { user } = useAuth();
  const { complaints, getDepartmentById, escalateComplaint } = useData();
  const { showToast } = useToast();

  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [reason, setReason] = useState('');
  const [error, setError] = useState(null);

  const overdueRows = useMemo(() => {
    return complaints.filter((c) => {
      const dept = getDepartmentById(c.departmentId);
      return isComplaintOverdue(c, dept);
    });
  }, [complaints, getDepartmentById]);

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!reason.trim()) {
      setError('Enter a reason before escalating.');
      return;
    }
    escalateComplaint(selectedComplaint.id, reason, user.name);
    showToast(`Complaint #${selectedComplaint.id} escalated.`, 'success');
    setSelectedComplaint(null);
    setReason('');
    setError(null);
  };

  const columns = [
    {
      key: 'title',
      label: 'Complaint',
      sortable: true,
      render: (row) => {
        const dept = getDepartmentById(row.departmentId);
        const daysOver = row.daysOpen - (dept?.slaDays ?? 7);
        return (
          <>
            <strong>{row.title}</strong>
            <span className="table-sub overdue">
              #{row.id} &middot; {daysOver} days past SLA ({row.daysOpen} days open)
            </span>
          </>
        );
      },
    },
    {
      key: 'department',
      label: 'Department',
      sortable: true,
      sortValue: (row) => getDepartmentById(row.departmentId)?.name || '',
      render: (row) => {
        const dept = getDepartmentById(row.departmentId);
        return <span className={getChipClass(dept?.code)}>{dept?.shortName || 'General'}</span>;
      },
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'daysOpen',
      label: 'Days open',
      sortable: true,
    },
    {
      key: 'action',
      label: 'Action',
      render: (row) => (
        <div className="action-row">
          {row.status !== 'ESCALATED' ? (
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => {
                setSelectedComplaint(row);
                setReason('');
                setError(null);
              }}
            >
              Escalate
            </button>
          ) : (
            <span className="tag">Escalated</span>
          )}
          <Link to={`/admin/complaints/${row.id}`} className="link">
            Open
          </Link>
        </div>
      ),
    },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">SLA Escalations</h1>
          <p className="page-subtitle">Unresolved complaints that exceeded their department response deadline</p>
        </div>
        <span className="tag">{overdueRows.length} past SLA</span>
      </div>

      <DataTable
        columns={columns}
        rows={overdueRows}
        initialSort={{ key: 'daysOpen', direction: 'desc' }}
        emptyTitle="No overdue complaints"
        emptyMessage="All active complaints are within their department SLA."
      />

      {selectedComplaint && (
        <div className="section-block">
          <div className="panel panel-danger">
            <h3 className="panel-title danger">Escalate complaint #{selectedComplaint.id}</h3>
            <p className="detail-description">{selectedComplaint.title}</p>
            <form onSubmit={handleConfirm} noValidate>
              <div className="form-row">
                <label htmlFor="escalation-reason">
                  Reason <span className="req">*</span>
                </label>
                <textarea
                  id="escalation-reason"
                  className="form-control"
                  rows={3}
                  placeholder="Document why this complaint is being escalated"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
                {error && <div className="error">{error}</div>}
              </div>
              <div className="action-row">
                <button type="submit" className="btn btn-danger btn-sm">
                  Confirm escalation
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    setSelectedComplaint(null);
                    setReason('');
                    setError(null);
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
            <div className="hint">Recorded with administrator name and current date.</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEscalations;
