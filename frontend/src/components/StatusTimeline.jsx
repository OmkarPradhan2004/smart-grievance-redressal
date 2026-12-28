const TERMINAL_DANGER = new Set(['REJECTED', 'ESCALATED']);
const ACTIVE_STATUSES = new Set(['SUBMITTED', 'UNDER_REVIEW', 'IN_PROGRESS']);

const StatusTimeline = ({ history }) => {
  if (!history || history.length === 0) {
    return <div className="empty">No status history recorded yet.</div>;
  }

  return (
    <div className="timeline">
      {history.map((entry, index) => {
        const isLast = index === history.length - 1;
        const isPendingEntry = entry.date === 'Pending';

        let markerClass = 'done';
        let labelClass = 'tl-done';

        if (isPendingEntry) {
          markerClass = '';
          labelClass = 'tl-pending';
        } else if (TERMINAL_DANGER.has(entry.status)) {
          markerClass = 'danger';
          labelClass = 'tl-danger';
        } else if (entry.status === 'RESOLVED') {
          markerClass = 'done';
          labelClass = 'tl-done';
        } else if (isLast && ACTIVE_STATUSES.has(entry.status)) {
          markerClass = 'active';
          labelClass = 'tl-active';
        }

        return (
          <div key={entry.id} className="tl-item">
            <div className={`tl-marker ${markerClass}`} aria-hidden="true" />
            <div className="tl-head">
              <span className={`tl-status ${labelClass}`}>
                {entry.status.replace(/_/g, ' ').toLowerCase()}
              </span>
              <span className="tl-date">{entry.date}</span>
            </div>
            <div className="tl-body">{entry.body}</div>
            {entry.remarks && (
              <div className="tl-remarks">Remark: {entry.remarks}</div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default StatusTimeline;
