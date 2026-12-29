
import { useState, useCallback } from "react";

export default function useNotification() {
  const [notification, setNotification] = useState(null);

  const showNotification = useCallback((message, type = "error") => {
    setNotification({ message, type });

    setTimeout(() => {
      setNotification(null);
    }, 3500);
  }, []);

  const closeNotification = () => setNotification(null);

  return {
    notification,
    showNotification,
    closeNotification,
  };
}
