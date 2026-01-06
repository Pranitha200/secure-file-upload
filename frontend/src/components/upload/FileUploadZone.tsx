import React, { useCallback, useState } from 'react';
import { useFileUpload } from '../../hooks/useFileUpload';

interface FileUploadZoneProps {
  onUploadComplete?: () => void;
}

export const FileUploadZone: React.FC<FileUploadZoneProps> = ({
  onUploadComplete,
}) => {
  const { uploadMultipleFiles } = useFileUpload();
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const files = Array.from(e.dataTransfer.files);
      if (files.length > 0) {
        await uploadMultipleFiles(files);
        onUploadComplete?.();
      }
    },
    [uploadMultipleFiles, onUploadComplete]
  );

  const handleFileSelect = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || []);
      if (files.length > 0) {
        await uploadMultipleFiles(files);
        onUploadComplete?.();
      }
      e.target.value = ''; // Reset input
    },
    [uploadMultipleFiles, onUploadComplete]
  );

  return (
    <div
      className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
        isDragging
          ? 'border-blue-500 bg-blue-50'
          : 'border-gray-300 hover:border-gray-400'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        type="file"
        multiple
        onChange={handleFileSelect}
        className="hidden"
        id="file-upload"
      />
      <label
        htmlFor="file-upload"
        className="cursor-pointer flex flex-col items-center"
      >
        <svg
          className="w-12 h-12 text-gray-400 mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
          />
        </svg>
        <p className="text-lg font-medium text-gray-700">
          Drag and drop files here, or click to select
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Supported: Images (JPEG, PNG, GIF), PDF, Text, Word documents (Max 10MB)
        </p>
      </label>
    </div>
  );
};

