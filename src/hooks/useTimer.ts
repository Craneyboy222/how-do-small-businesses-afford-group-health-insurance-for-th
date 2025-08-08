import { useState, useEffect } from 'react';

export function useTimer(initialTime: number, interval: number = 1000) {
  const [time, setTime] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const timerId = setInterval(() => {
      setTime((prevTime) => prevTime + 1);
    }, interval);

    return () => clearInterval(timerId);
  }, [isRunning, interval]);

  const start = () => setIsRunning(true);
  const stop = () => setIsRunning(false);
  const reset = () => {
    setIsRunning(false);
    setTime(initialTime);
  };

  return { time, isRunning, start, stop, reset };
}