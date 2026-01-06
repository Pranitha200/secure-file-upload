import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { FileUploadZone } from './upload/FileUploadZone';
import { FileList } from './upload/FileList';
import { FileUploadProgress } from './upload/FileUploadProgress';
import { Button } from './common/Button';
import { useFiles } from '../hooks/useFiles';

export const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const { files, loading, error, refetch, deleteFile, downloadFile } = useFiles();

  const handleUploadComplete = () => {
    refetch();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-bold text-gray-900">
              Secure File Upload
            </h1>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">
                {user?.email}
              </span>
              <Button variant="secondary" onClick={logout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Upload Files
          </h2>
          <FileUploadZone onUploadComplete={handleUploadComplete} />
        </div>

        <FileUploadProgress />

        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Your Files
          </h2>
          <FileList
            files={files}
            loading={loading}
            error={error}
            deleteFile={deleteFile}
            downloadFile={downloadFile}
          />
        </div>
      </main>
    </div>
  );
};

