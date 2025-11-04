import React, { useState, useEffect } from 'react';
import UploadArea from './components/UploadArea';
import FileCard from './components/FileCard';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

function App() {
  const [backendStatus, setBackendStatus] = useState('Checking...');

  useEffect(() => {
    fetch(`${API_URL}/api/status`)
      .then(res => res.json())
      .then(data => setBackendStatus(data.status))
      .catch(() => setBackendStatus('Backend is down or unreachable'));
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Meta Rewrite App</h1>
      <p>Backend Status: <strong>{backendStatus}</strong></p>
      <p>This is a placeholder frontend. The Docker Compose setup is complete.</p>
      <UploadArea API_URL={API_URL} />
      <FileCard />
      <p>
        To run: <code>docker-compose up --build</code> from the <code>meta-rewrite-app</code> directory.
      </p>
    </div>
  );
}

export default App;
