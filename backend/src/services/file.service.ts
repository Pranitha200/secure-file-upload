import { v4 as uuidv4 } from 'uuid';
import { storageService } from './storage.service';
import { db } from '../config/database';
import { validateFile } from '../utils/fileValidator';
import { FileMetadata } from '../types';
import { logger } from '../utils/logger';
import { scaniiService } from './scanii.service';

export const fileService = {
  uploadFile: async (
    file: Express.Multer.File,
    userId: string
  ): Promise<FileMetadata> => {
    // Validate file
    const validation = validateFile(file);
    if (!validation.valid) {
      throw new Error(validation.error || 'File validation failed');
    }

    // AV scan before persisting
    await scaniiService.scanFile(file);

    // Generate unique filename
    const fileExtension = file.originalname.split('.').pop();
    const filename = `${uuidv4()}.${fileExtension}`;

    // Save file to storage
    await storageService.saveFile(file, filename);

    // Create file metadata
    const fileMetadata: FileMetadata = {
      id: uuidv4(),
      filename,
      originalName: file.originalname,
      size: file.size,
      mimeType: file.mimetype,
      uploadedAt: new Date(),
      userId,
    };

    // Save metadata to database
    db.files.create(fileMetadata);

    logger.info(`File uploaded: ${filename} by user ${userId}`);
    return fileMetadata;
  },

  getFile: (fileId: string, userId: string): FileMetadata | null => {
    const file = db.files.findById(fileId);
    if (!file || file.userId !== userId) {
      return null;
    }
    return file;
  },

  getUserFiles: (userId: string): FileMetadata[] => {
    return db.files.findByUserId(userId);
  },

  deleteFile: async (fileId: string, userId: string): Promise<boolean> => {
    const file = db.files.findById(fileId);
    if (!file || file.userId !== userId) {
      return false;
    }

    // Delete from storage
    try {
      await storageService.deleteFile(file.filename);
    } catch (error) {
      logger.error(`Failed to delete file from storage: ${file.filename}`, error);
    }

    // Delete from database
    const deleted = db.files.delete(fileId, userId);
    if (deleted) {
      logger.info(`File deleted: ${fileId} by user ${userId}`);
    }

    return deleted;
  },
};

