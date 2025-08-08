import { useEffect, useState } from 'react';

const useWebSocket = (url: string) => {
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const socket = new WebSocket(url);

    socket.onmessage = (event) => {
      setMessage(event.data);
    };

    socket.onerror = (event) => {
      setError('WebSocket error');
    };

    return () => {
      socket.close();
    };
  }, [url]);

  return { message, error };
};

export default useWebSocket;