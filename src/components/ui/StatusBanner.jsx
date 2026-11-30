export function StatusBanner({ type = 'info', message, action }) {
  if (!message) return null;

  return (
    <div className={`status-banner status-banner--${type}`} role="status">
      <p>{message}</p>
      {action && <div className="status-banner__action">{action}</div>}
    </div>
  );
}