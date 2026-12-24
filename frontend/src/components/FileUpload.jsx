import { useState } from 'react';

const ALLOWED_TYPES = ['.pdf', '.jpg', '.jpeg', '.png'];
const MAX_SIZE_MB = 5;

const FileUpload = ({ onFileSelect }) => {
  const [file, setFile] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) {
      setFile(null);
      setError(null);
      return;
    }

    const ext = selectedFile.name.substring(selectedFile.name.lastIndexOf('.')).toLowerCase();
    if (!ALLOWED_TYPES.includes(ext)) {
      setError('Invalid file type. Please upload PDF, JPG, or PNG.');
      setFile(null);
      return;
    }

    if (selectedFile.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`File exceeds ${MAX_SIZE_MB} MB limit.`);
      setFile(null);
      return;
    }

    setError(null);
    setFile(selectedFile);
    onFileSelect(selectedFile);
  };

  return (
    <div>
      <div
        className={`dropzone ${error ? 'invalid' : ''}`}
        onClick={() => document.getElementById('file-input').click()}
      >
        <span className="dz-icon">&#8593;</span>
        <span className="dz-name">
          {file ? file.name : 'Choose file (PDF / JPG / PNG, max 5 MB)'}
        </span>
        <input
          id="file-input"
          type="file"
          className="form-control file"
          style={{ position: 'absolute', left: -9999 }}
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={handleFileChange}
        />
        {error && <div className="dz-err">{error}</div>}
      </div>
    </div>
  );
};

export default FileUpload;
