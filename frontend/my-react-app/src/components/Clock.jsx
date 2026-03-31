import React, { useState, useEffect } from 'react';

const Clock = ({ alarm, addLog }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(now);

      // Check if alarm should trigger
      if (alarm.active && alarm.time) {
        const [hours, minutes] = alarm.time.split(':');
        if (now.getHours() === parseInt(hours) && now.getMinutes() === parseInt(minutes) && now.getSeconds() === 0) {
          triggerAlarm();
        }
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [alarm]);

  const triggerAlarm = () => {
    const audio = new Audio('/alarm.mp3'); // Assume alarm.mp3 in public
    audio.play();
    addLog('Alarm activated');
  };

  return (
    <div className="bg-gray-900 p-6 rounded-lg border border-green-400">
      <h2 className="text-2xl font-bold mb-4 glow">SYSTEM TIME</h2>
      <div className="text-6xl font-mono text-center glow">
        {time.toLocaleTimeString()}
      </div>
      {alarm.active && (
        <div className="mt-4 text-center">
          <span className="text-red-400 red-glow">ALARM SET FOR {alarm.time}</span>
        </div>
      )}
    </div>
  );
};

export default Clock;