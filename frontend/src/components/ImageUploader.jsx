import React, { useState } from 'react';
import API from '../services/api'; // axios wrapper

export default function ImageUploader({ onUploaded }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFile = (e) => setFile(e.target.files[0]);
  const token = localStorage.getItem("adminToken");
  const handleUpload = async () => {
    if (!file) return alert('Please select an image');
    const formData = new FormData();
    formData.append('image', file);

    
    try {
      setLoading(true);
      const { data } = await API.post('/uploads', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        Authorization: `Bearer ${token}`,
      });
      // data.url and data.public_id available
      onUploaded && onUploaded(data);
    } catch (err) {
      console.error(err);
      alert('Upload failed: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleFile} />
      <button onClick={handleUpload} disabled={loading || !file}>
        {loading ? 'Uploading…' : 'Upload'}
      </button>
    </div>
  );
}
