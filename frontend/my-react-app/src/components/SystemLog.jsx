import React from 'react';

const SystemLog = ({ logs }) => {
  return (
    <div className="bg-gray-900 p-6 rounded-lg border border-green-400">
      <h2 className="text-2xl font-bold mb-4 glow">SYSTEM LOG</h2>
      <div className="h-64 overflow-y-auto bg-black p-2 border border-green-400 rounded">
        {logs.map((log, index) => (
          <div key={index} className="text-sm mb-1">{log}</div>
        ))}
      </div>
    </div>
  );
};

export default SystemLog;