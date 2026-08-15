import React from 'react';

function AISuggestion({ suggestion, onClose }) {
  const lines = suggestion.split('\\n').filter(line => line.trim());
  return (
    <div className="ai-box">
      <h3>AI Suggestion</h3>
      {lines.map((line, index) => (
        <p key={index} style={{ marginBottom: '8px' }}>{line}</p>
      ))}
      <button className="close-btn" onClick={onClose}>Close</button>
    </div>
  );
}

export default AISuggestion;
