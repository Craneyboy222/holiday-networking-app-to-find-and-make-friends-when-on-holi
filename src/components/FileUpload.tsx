import React, { useRef } from 'react';
import PropTypes from 'prop-types';

interface FileUploadProps {
  onUpload: (file: File) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUpload, className }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      onUpload(event.target.files[0]);
    }
  };

  return (
    <div className={className} aria-label="File upload">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        aria-hidden="true"
      />
      <button onClick={() => fileInputRef.current?.click()} className="btn-primary">
        Upload File
      </button>
    </div>
  );
};

FileUpload.propTypes = {
  onUpload: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default FileUpload;
