
import "./Notification.css";

function Notification({ message, type = "error", onClose }) {
  if (!message) return null;

  return (
    <div className={`app-notification ${type}`}>
      <span className="notification-icon">⚠</span>
      <span>{message}</span>
      <button onClick={onClose} aria-label="Close notification">
        ×
      </button>
    </div>
  );
}

export default Notification;
