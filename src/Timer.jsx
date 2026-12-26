import { useState, useEffect } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [isRunning]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  return (
    <div>
      <h2>Таймер</h2>
      <p style={{ fontSize: 24 }}>{mm}:{ss}</p>
      <button onClick={() => setIsRunning(r => !r)}>{isRunning ? 'Стоп' : 'Старт'}</button>
      <button onClick={() => setSeconds(s => s + 5)}>+5 сек</button>
      <button onClick={() => setSeconds(s => Math.max(0, s - 5))}>−5 сек</button>
      <button onClick={() => setSeconds(0)}>Сброс</button>
    </div>
  );
}

export default Timer;