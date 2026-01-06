import { Response, NextFunction } from 'express';
import { fileService } from '../services/file.service';
import { AuthRequest } from '../types';
import { logger } from '../utils/logger';

export const uploadFile = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({
        success: false,
        message: 'No file provided',
      });
      return;
    }

    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Unauthorized',
      });
      return;
    }

    const file = await fileService.uploadFile(req.file, req.user.id);

    res.status(201).json({
      success: true,
      message: 'File uploaded successfully',
      file,
    });
  } catch (error: any) {
    logger.error('Upload error:', error);
    res.status(400).json({
      success: false,
      message: error.message || 'Upload failed',
    });
  }
};

