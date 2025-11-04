import React from 'react';

const FileCard = () => {
  const handleAction = (action) => {
    alert(`Action: ${action} (Placeholder)`);
    // In a real app, this would call the backend API
  };

  return (
    <div style={{ border: '1px solid #eee', padding: '15px', margin: '10px 0' }}>
      <h3>File Operations (Placeholder)</h3>
      <button onClick={() => handleAction('Strip Metadata')} style={{ marginRight: '10px' }}>
        Strip Metadata
      </button>
      <button onClick={() => handleAction('Rewrite Metadata')} style={{ marginRight: '10px' }}>
        Rewrite Metadata
      </button>
      <button onClick={() => handleAction('Swap Metadata')}>
        Swap Metadata
      </button>
    </div>
  );
};

export default FileCard;
