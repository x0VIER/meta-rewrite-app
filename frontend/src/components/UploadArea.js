import React from 'react';

const UploadArea = ({ API_URL }) => {
  const handleUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(`${API_URL}/upload`, {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      console.log('Upload successful:', data);
      alert(`Upload successful: ${data.message}`);
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Upload failed. Check console for details.');
    }
  };

  return (
    <div style={{ border: '2px dashed #ccc', padding: '20px', textAlign: 'center', margin: '20px 0' }}>
      <h2>Upload File</h2>
      <input type="file" onChange={handleUpload} />
    </div>
  );
};

export default UploadArea;
