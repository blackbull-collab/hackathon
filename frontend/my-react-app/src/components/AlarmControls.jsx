import React, { useState } from 'react';

const AlarmControls = ({ alarm, onSetAlarm, onStopAlarm }) => {
  const [inputTime, setInputTime] = useState('');

  const handleSet = () => {
    if (inputTime) {
      onSetAlarm(inputTime);
    }
  };

  const handleStop = () => {
    onStopAlarm();
  };

  return (
    <div className="bg-gray-900 p-6 rounded-lg border border-green-400">
      <h2 className="text-2xl font-bold mb-4 glow">ALARM CONTROLS</h2>
      <div className="space-y-4">
        <input
          type="time"
          value={inputTime}
          onChange={(e) => setInputTime(e.target.value)}
          className="w-full p-2 bg-black border border-green-400 text-green-400 rounded"
        />
        <button
          onClick={handleSet}
          className="w-full py-2 bg-green-600 text-black font-bold rounded button-glow hover:bg-green-500"
        >
          SET ALARM
        </button>
        {alarm.active && (
          <button
            onClick={handleStop}
            className="w-full py-2 bg-red-600 text-white font-bold rounded button-glow hover:bg-red-500"
          >
            STOP ALARM
          </button>
        )}
      </div>
    </div>
  );
};

export default AlarmControls;