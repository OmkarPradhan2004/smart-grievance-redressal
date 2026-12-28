const EmptyState = ({ title, message, action }) => (
  <div className="empty">
    <strong>{title}</strong>
    {message && <div>{message}</div>}
    {action && <div className="empty-action">{action}</div>}
  </div>
);

export default EmptyState;
