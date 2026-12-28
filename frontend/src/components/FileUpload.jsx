import { useRef, useState } from 'react';
import { formatFileSize } from '../utils/formatters';
import { CloseIcon, FileIcon, UploadIcon } from './Icons';

const ALLOWED_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png'];
const ALLOWED_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
const MAX_SIZE_MB = 5;

const FileUpload = ({ file, onFileSelect, error: externalError }) => {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [validationError, setValidationError] = useState(null);

  const validateAndSet = (selectedFile) => {
    if (!selectedFile) {
      setValidationError(null);
      onFileSelect(null);
      return;
    }

    const dotIndex = selectedFile.name.lastIndexOf('.');
    const ext = dotIndex >= 0 ? selectedFile.name.substring(dotIndex).toLowerCase() : '';
    const hasValidExt = ALLOWED_EXTENSIONS.includes(ext);
    const hasValidMime = !selectedFile.type || ALLOWED_MIME_TYPES.includes(selectedFile.type);

    if (!hasValidExt || !hasValidMime) {
      setValidationError('Invalid file type. Upload a PDF, JPG, or PNG file.');
      onFileSelect(null);
      if (inputRef.current) inputRef.current.value = '';
      return;
    }

    if (selectedFile.size > MAX_SIZE_MB * 1024 * 1024) {
      setValidationError(`File exceeds the ${MAX_SIZE_MB} MB limit.`);
      onFileSelect(null);
      if (inputRef.current) inputRef.current.value = '';
      return;
    }

    setValidationError(null);
    onFileSelect(selectedFile);
  };

  const handleChange = (e) => {
    validateAndSet(e.target.files?.[0] || null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    validateAndSet(e.dataTransfer.files?.[0] || null);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      inputRef.current?.click();
    }
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    setValidationError(null);
    onFileSelect(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  const displayError = validationError || externalError;

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        className={`dropzone ${dragging ? 'dragging' : ''} ${displayError ? 'invalid' : ''}`}
        onClick={() => inputRef.current?.click()}
        onKeyDown={handleKeyDown}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        aria-label="Upload supporting document"
      >
        <span className="dz-icon">
          <UploadIcon />
        </span>
        <span className="dz-name">
          Drop a file here, or click to browse
        </span>
        <span className="dz-sub">Accepted: PDF, JPG, PNG up to {MAX_SIZE_MB} MB</span>
        <input
          ref={inputRef}
          type="file"
          className="dz-input-hidden"
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={handleChange}
        />
        {displayError && <div className="dz-err">{displayError}</div>}
      </div>

      {file && (
        <div className="dz-file-row">
          <div className="dz-file-info">
            <span className="file-chip-icon">
              <FileIcon size={16} />
            </span>
            <span>{file.name}</span>
            <span className="file-chip-meta">({formatFileSize(file.size)})</span>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={handleRemove}
            aria-label="Remove selected file"
          >
            <CloseIcon size={14} />
            Remove
          </button>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
