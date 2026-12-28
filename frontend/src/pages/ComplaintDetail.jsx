import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import StatusBadge from '../components/StatusBadge';
import StatusTimeline from '../components/StatusTimeline';
import EmptyState from '../components/EmptyState';
import { AlertIcon, ArrowLeftIcon, FileIcon } from '../components/Icons';
import { getChipClass, isComplaintOverdue } from '../utils/formatters';

const OFFICER_STATUS_OPTIONS = [
  { value: 'UNDER_REVIEW', label: 'Under review' },
  { value: 'IN_PROGRESS', label: 'In progress' },
  { value: 'RESOLVED', label: 'Resolved' },
  { value: 'REJECTED', label: 'Rejected' },
];

const ComplaintDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const {
    complaints,
    getDepartmentById,
    getCategoryById,
    updateComplaintStatus,
    escalateComplaint,
  } = useData();
  const { showToast } = useToast();

  const complaint = complaints.find((c) => String(c.id) === String(id));
  const department = complaint ? getDepartmentById(complaint.departmentId) : null;
  const category = complaint ? getCategoryById(complaint.categoryId) : null;

  const [newStatus, setNewStatus] = useState(
    complaint && OFFICER_STATUS_OPTIONS.some((o) => o.value === complaint.status)
      ? complaint.status
      : 'UNDER_REVIEW',
  );
  const [remarks, setRemarks] = useState('');
  const [escalationReason, setEscalationReason] = useState('');
  const [formError, setFormError] = useState(null);

  const backPath =
    user?.role === 'OFFICER' ? '/officer/queue'
    : user?.role === 'ADMIN' ? '/admin/complaints'
    : '/citizen/complaints';

  if (!complaint) {
    return (
      <div className="page">
        <div className="panel">
          <EmptyState
            title="Complaint not found"
            message={`No complaint exists with ID #${id}.`}
            action={
              <Link to={backPath} className="btn btn-primary btn-sm">
                Return to list
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  const citizenBlocked = user?.role === 'CITIZEN' && complaint.citizenId !== user.id;
  const officerBlocked = user?.role === 'OFFICER' && complaint.departmentId !== user.departmentId;

  if (citizenBlocked || officerBlocked) {
    return (
      <div className="page">
        <div className="panel">
          <EmptyState
            title="Access restricted"
            message={
              citizenBlocked
                ? 'You can only view complaints filed from your own account.'
                : 'You can only view complaints assigned to your department.'
            }
            action={
              <Link to={backPath} className="btn btn-primary btn-sm">
                Return to list
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  const overdue = isComplaintOverdue(complaint, department);
  const displayDescription =
    user?.role === 'OFFICER' && complaint.officerSummary
      ? complaint.officerSummary
      : complaint.description;

  const handleStatusSave = (e) => {
    e.preventDefault();
    if ((newStatus === 'REJECTED' || newStatus === 'RESOLVED') && !remarks.trim()) {
      setFormError('Add a short remark when marking a complaint resolved or rejected.');
      return;
    }
    setFormError(null);
    updateComplaintStatus(complaint.id, newStatus, remarks, user.name);
    setRemarks('');
    showToast(`Complaint #${complaint.id} updated.`, 'success');
  };

  const handleEscalate = (e) => {
    e.preventDefault();
    if (!escalationReason.trim()) {
      setFormError('Provide a reason for escalating this complaint.');
      return;
    }
    setFormError(null);
    escalateComplaint(complaint.id, escalationReason, user.name);
    setEscalationReason('');
    showToast(`Complaint #${complaint.id} escalated.`, 'success');
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            {user?.role === 'OFFICER' ? 'Update Complaint Status' : `Complaint #${complaint.id}`}
          </h1>
          <p className="page-subtitle">
            {department?.name || 'Unassigned'} &middot; {category?.name || 'General'}
          </p>
        </div>
        <Link to={backPath} className="btn btn-ghost btn-sm">
          <ArrowLeftIcon />
          Back to list
        </Link>
      </div>

      {overdue && complaint.status !== 'ESCALATED' && (
        <div className="notice notice-warning">
          <AlertIcon />
          <span>
            This complaint has been open for {complaint.daysOpen} days, exceeding the{' '}
            {department?.slaDays ?? 7}-day SLA for {department?.name}.
          </span>
        </div>
      )}

      {complaint.escalation && (
        <div className="notice notice-danger">
          <AlertIcon />
          <span>
            Escalated by <strong>{complaint.escalation.escalatedBy}</strong> on{' '}
            {complaint.escalation.escalatedAt}: {complaint.escalation.reason}
          </span>
        </div>
      )}

      <div className="two-col">
        <div className="panel">
          <div className="detail-header">
            <h2 className="detail-title">{complaint.title}</h2>
            <StatusBadge status={complaint.status} />
          </div>

          <div className="detail-meta-grid">
            <div className="detail-meta-item">
              Category
              <strong>{category?.name || 'Uncategorized'}</strong>
            </div>
            <div className="detail-meta-item">
              Department
              <strong>
                <span className={getChipClass(department?.code)}>
                  {department?.name || 'Unassigned'}
                </span>
              </strong>
            </div>
            <div className="detail-meta-item">
              Location
              <strong>{complaint.location}</strong>
            </div>
            <div className="detail-meta-item">
              Filed date
              <strong>{complaint.history?.[0]?.date || complaint.filedDate}</strong>
            </div>
            {user?.role !== 'CITIZEN' && (
              <div className="detail-meta-item">
                Filed by
                <strong>{complaint.citizenName}</strong>
              </div>
            )}
            <div className="detail-meta-item">
              Days open
              <strong>{complaint.daysOpen}</strong>
            </div>
          </div>

          <div className="detail-section-label">
            {user?.role === 'OFFICER' ? 'Complaint summary' : 'Details'}
          </div>
          <p className="detail-description">{displayDescription}</p>

          <div className="detail-section-label">
            {user?.role === 'OFFICER' ? 'Citizen attachments' : 'Attached files'}
          </div>
          <div className="stack-sm">
            {complaint.documents.length === 0 ? (
              <div className="hint">No files attached.</div>
            ) : (
              complaint.documents.map((doc) => (
                <div key={doc.name} className="file-chip">
                  <span className="file-chip-icon">
                    <FileIcon />
                  </span>
                  <div>
                    <div className="file-chip-name">{doc.name}</div>
                    <div className="file-chip-meta">
                      {doc.type} &bull; {doc.size}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="stack-sm">
          {user?.role === 'OFFICER' && (
            <div className="panel">
              <h3 className="panel-title">Change status</h3>
              <form onSubmit={handleStatusSave} noValidate>
                <div className="form-row">
                  <label htmlFor="officer-status">
                    New status <span className="req">*</span>
                  </label>
                  <div className="select-wrap">
                    <select
                      id="officer-status"
                      className="form-control"
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value)}
                    >
                      {OFFICER_STATUS_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <label htmlFor="officer-remarks">Remarks</label>
                  <textarea
                    id="officer-remarks"
                    className="form-control"
                    rows={3}
                    placeholder="Record inspection notes or resolution details"
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                  />
                  {formError && <div className="error">{formError}</div>}
                </div>

                <div className="action-row">
                  <button type="submit" className="btn btn-primary btn-sm">
                    Save update
                  </button>
                  <Link to={backPath} className="btn btn-ghost btn-sm">
                    Cancel
                  </Link>
                </div>
              </form>
            </div>
          )}

          {user?.role === 'ADMIN' && complaint.status !== 'RESOLVED' && complaint.status !== 'REJECTED' && (
            <div className="panel panel-danger">
              <h3 className="panel-title danger">Escalate complaint</h3>
              <form onSubmit={handleEscalate} noValidate>
                <div className="form-row">
                  <label htmlFor="admin-escalation-reason">
                    Reason <span className="req">*</span>
                  </label>
                  <textarea
                    id="admin-escalation-reason"
                    className="form-control"
                    rows={3}
                    placeholder="Explain why this complaint is being escalated"
                    value={escalationReason}
                    onChange={(e) => setEscalationReason(e.target.value)}
                  />
                  {formError && <div className="error">{formError}</div>}
                </div>
                <button type="submit" className="btn btn-danger btn-sm">
                  Escalate now
                </button>
              </form>
            </div>
          )}

          <div className="panel">
            <div className="sec-head">
              <div className="sec-head-title">
                <h3>Status history</h3>
                <span className="tag">{complaint.history.length} updates</span>
              </div>
            </div>
            <StatusTimeline history={complaint.history} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetail;
