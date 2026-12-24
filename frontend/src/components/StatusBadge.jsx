const STATUS_CONFIG = {
  SUBMITTED: { variant: 'submitted', label: 'Submitted' },
  UNDER_REVIEW: { variant: 'under-review', label: 'Under review' },
  IN_PROGRESS: { variant: 'in-progress', label: 'In progress' },
  RESOLVED: { variant: 'resolved', label: 'Resolved' },
  REJECTED: { variant: 'rejected', label: 'Rejected' },
  ESCALATED: { variant: 'escalated', label: 'Escalated' },
};

const StatusBadge = ({ status }) => {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.SUBMITTED;
  return (
    <span className={`badge badge-${config.variant}`}>{config.label}</span>
  );
};

export default StatusBadge;
