import React, { useState, useEffect } from 'react';

const StatusPanel = () => {
  const [oxygen, setOxygen] = useState(85);
  const [radiation, setRadiation] = useState(12);
  const [water, setWater] = useState(67);

  useEffect(() => {
    const interval = setInterval(() => {
      setOxygen(prev => Math.max(0, prev + (Math.random() - 0.5) * 5));
      setRadiation(prev => Math.max(0, prev + (Math.random() - 0.5) * 2));
      setWater(prev => Math.max(0, prev + (Math.random() - 0.5) * 3));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-900 p-6 rounded-lg border border-green-400">
      <h2 className="text-2xl font-bold mb-4 glow">SYSTEM STATUS</h2>
      <div className="space-y-4">
        <div>
          <div className="flex justify-between">
            <span>OXYGEN LEVEL</span>
            <span>{oxygen.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div className="bg-green-400 h-2 rounded-full" style={{ width: `${oxygen}%` }}></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between">
            <span>RADIATION</span>
            <span>{radiation.toFixed(1)} mSv</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div className={`h-2 rounded-full ${radiation > 20 ? 'bg-red-400' : 'bg-yellow-400'}`} style={{ width: `${Math.min(radiation * 5, 100)}%` }}></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between">
            <span>WATER SUPPLY</span>
            <span>{water.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div className="bg-blue-400 h-2 rounded-full" style={{ width: `${water}%` }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusPanel;