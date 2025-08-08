import { useState, useEffect } from 'react';

export function useNotification() {
  const [permission, setPermission] = useState(Notification.permission);

  useEffect(() => {
    if (Notification.permission !== 'granted') {
      Notification.requestPermission().then((result) => {
        setPermission(result);
      });
    }
  }, []);

  const notify = (title: string, options?: NotificationOptions) => {
    if (permission === 'granted') {
      new Notification(title, options);
    }
  };

  return { notify };
}