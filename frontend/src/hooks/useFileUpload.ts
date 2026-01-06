import { useState, useCallback } from 'react';
import api from '../services/api';
import { UploadProgress, UploadResponse, FileMetadata } from '../types/file';
import { validateFile } from '../utils/validateFile';

export const useFileUpload = () => {
  const [uploads, setUploads] = useState<Map<string, UploadProgress>>(new Map());

  const uploadFile = useCallback(async (file: File): Promise<FileMetadata | null> => {
    // Validate file
    const validation = validateFile(file);
    if (!validation.valid) {
      setUploads((prev) => {
        const newMap = new Map(prev);
        newMap.set(file.name, {
          fileId: file.name,
          progress: 0,
          status: 'error',
          error: validation.error,
        });
        return newMap;
      });
      return null;
    }

    // Create form data
    const formData = new FormData();
    formData.append('file', file);

    // Initialize upload progress
    setUploads((prev) => {
      const newMap = new Map(prev);
      newMap.set(file.name, {
        fileId: file.name,
        progress: 0,
        status: 'uploading',
      });
      return newMap;
    });

    try {
      const response = await api.post<UploadResponse>('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
            const progress = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setUploads((prev) => {
              const newMap = new Map(prev);
              const existing = newMap.get(file.name);
              if (existing) {
                newMap.set(file.name, {
                  ...existing,
                  progress,
                });
              }
              return newMap;
            });
          }
        },
      });

      // Mark as success
      setUploads((prev) => {
        const newMap = new Map(prev);
        newMap.set(file.name, {
          fileId: response.data.file.id,
          progress: 100,
          status: 'success',
        });
        return newMap;
      });

      // Remove from progress after 3 seconds
      setTimeout(() => {
        setUploads((prev) => {
          const newMap = new Map(prev);
          newMap.delete(file.name);
          return newMap;
        });
      }, 3000);

      return response.data.file;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Upload failed';
      setUploads((prev) => {
        const newMap = new Map(prev);
        newMap.set(file.name, {
          fileId: file.name,
          progress: 0,
          status: 'error',
          error: errorMessage,
        });
        return newMap;
      });
      return null;
    }
  }, []);

  const uploadMultipleFiles = useCallback(
    async (files: File[]): Promise<FileMetadata[]> => {
      const results = await Promise.all(files.map((file) => uploadFile(file)));
      return results.filter((file): file is FileMetadata => file !== null);
    },
    [uploadFile]
  );

  return {
    uploadFile,
    uploadMultipleFiles,
    uploads: Array.from(uploads.values()),
  };
};

