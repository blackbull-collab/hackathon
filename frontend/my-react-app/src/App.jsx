import React, { useState, useEffect } from 'react';
import Clock from './components/Clock';
import AlarmControls from './components/AlarmControls';
import SystemLog from './components/SystemLog';
import StatusPanel from './components/StatusPanel';
import Popup from './components/Popup';
import { fetchAlarm, setAlarm, stopAlarm, fetchRandomPopup } from './api';

function App() {
  const [alarm, setAlarmState] = useState({ time: '', active: false });
  const [popup, setPopup] = useState(null);
  const [logs, setLogs] = useState([]);
  const [pendingAction, setPendingAction] = useState(null);

  useEffect(() => {
    fetchAlarm().then(setAlarmState);
  }, []);

  const addLog = (message) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, `[${timestamp}] ${message}`]);
  };

  const handlePrimaryAction = async (action) => {
    const message = await fetchRandomPopup();
    setPopup(message);
    setPendingAction(() => action);
  };

  const dismissPopup = () => {
    setPopup(null);
    if (pendingAction) {
      pendingAction();
      setPendingAction(null);
    }
  };

  const handleSetAlarm = async (time) => {
    await handlePrimaryAction(async () => {
      await setAlarm(time);
      setAlarmState({ time, active: true });
      addLog('Alarm armed');
    });
  };

  const handleStopAlarm = async () => {
    await handlePrimaryAction(async () => {
      await stopAlarm();
      setAlarmState(prev => ({ ...prev, active: false }));
      addLog('Alarm stopped');
    });
  };

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 glitch glow">APOCALYPSE ALARM CONTROL PANEL</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-8">
            <Clock alarm={alarm} addLog={addLog} />
            <AlarmControls 
              alarm={alarm} 
              onSetAlarm={handleSetAlarm} 
              onStopAlarm={handleStopAlarm} 
            />
          </div>
          
          <div className="space-y-8">
            <StatusPanel />
            <SystemLog logs={logs} />
          </div>
        </div>
      </div>
      
      {popup && <Popup message={popup} onDismiss={dismissPopup} />}
    </div>
  );
}

export default App;