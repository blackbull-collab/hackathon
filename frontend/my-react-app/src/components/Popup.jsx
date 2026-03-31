import React from 'react';

const Popup = ({ message, onDismiss }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-red-900 border-4 border-red-400 p-8 rounded-lg max-w-md w-full mx-4 text-center popup-enter-active">
        <div className="text-4xl mb-4">⚠</div>
        <p className="text-xl font-bold text-white mb-6 red-glow">{message}</p>
        <button
          onClick={onDismiss}
          className="px-6 py-2 bg-red-600 text-white font-bold rounded button-glow hover:bg-red-500"
        >
          DISMISS
        </button>
      </div>
    </div>
  );
};

export default Popup;