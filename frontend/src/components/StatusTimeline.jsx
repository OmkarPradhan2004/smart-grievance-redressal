const StatusTimeline = ({ history }) => {
  if (!history || history.length === 0) {
    return <div className="empty">No status history available.</div>;
  }

  return (
    <div className="timeline">
      {history.map((entry, index) => {
        const isLast = index === history.length - 1;
        const isActive = entry.status === 'UNDER_REVIEW' || entry.status === 'IN_PROGRESS';
        const isDone = index < history.length - 1;

        return (
          <div key={entry.id} className="tl-item">
            <div className={`tl-marker ${isDone ? 'done' : isActive ? 'active' : ''}`}></div>
            <div className="tl-head">
              <span className={`tl-status ${isDone ? 'tl-done' : isActive ? 'tl-active' : 'tl-pending'}`}>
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
