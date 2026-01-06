import React from 'react';
import { useFileUpload } from '../../hooks/useFileUpload';
import { UploadProgress } from './UploadProgress';

export const FileUploadProgress: React.FC = () => {
  const { uploads } = useFileUpload();

  if (uploads.length === 0) {
    return null;
  }

  return (
    <div className="bg-white border rounded-lg p-4 space-y-3 mb-6">
      <h3 className="font-medium text-gray-900">Upload Progress</h3>
      {uploads.map((upload) => (
        <div key={upload.fileId} className="space-y-2">
          <p className="text-sm text-gray-600">{upload.fileId}</p>
          <UploadProgress upload={upload} />
        </div>
      ))}
    </div>
  );
};

