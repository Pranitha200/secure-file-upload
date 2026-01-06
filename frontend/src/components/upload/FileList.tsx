import React from 'react';
import { FileItem } from './FileItem';
import { Alert } from '../common/Alert';
import { FileMetadata } from '../../types/file';

interface FileListProps {
  files: FileMetadata[];
  loading: boolean;
  error: string | null;
  deleteFile: (fileId: string) => Promise<{ success: boolean; error?: string }>;
  downloadFile: (fileId: string, filename: string) => Promise<{
    success: boolean;
    error?: string;
  }>;
}

export const FileList: React.FC<FileListProps> = ({
  files,
  loading,
  error,
  deleteFile,
  downloadFile,
}) => {
  if (loading) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">Loading files...</p>
      </div>
    );
  }

  if (error) {
    return <Alert type="error" message={error} />;
  }

  if (files.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">No files uploaded yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {files.map((file) => (
        <FileItem
          key={file.id}
          file={file}
          onDownload={downloadFile}
          onDelete={deleteFile}
        />
      ))}
    </div>
  );
};

