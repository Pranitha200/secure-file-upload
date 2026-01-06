import React from 'react';
import { FileMetadata } from '../../types/file';
import { formatFileSize } from '../../utils/formatFileSize';
import { Button } from '../common/Button';

interface FileItemProps {
  file: FileMetadata;
  onDownload: (fileId: string, filename: string) => void;
  onDelete: (fileId: string) => Promise<void>;
}

export const FileItem: React.FC<FileItemProps> = ({
  file,
  onDownload,
  onDelete,
}) => {
  const [isDeleting, setIsDeleting] = React.useState(false);

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete ${file.originalName}?`)) {
      setIsDeleting(true);
      await onDelete(file.id);
      setIsDeleting(false);
    }
  };

  const getFileIcon = (mimeType: string) => {
    if (mimeType.startsWith('image/')) {
      return '🖼️';
    }
    if (mimeType === 'application/pdf') {
      return '📄';
    }
    if (mimeType.includes('word') || mimeType.includes('document')) {
      return '📝';
    }
    return '📎';
  };

  return (
    <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          <span className="text-2xl">{getFileIcon(file.mimeType)}</span>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-gray-900 truncate">
              {file.originalName}
            </h3>
            <div className="mt-1 flex items-center space-x-4 text-sm text-gray-500">
              <span>{formatFileSize(file.size)}</span>
              <span>
                {new Date(file.uploadedAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2 ml-4">
          <Button
            variant="secondary"
            onClick={() => onDownload(file.id, file.originalName)}
          >
            Download
          </Button>
          <Button
            variant="danger"
            onClick={handleDelete}
            isLoading={isDeleting}
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
};

