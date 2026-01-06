import { Response, NextFunction } from 'express';
import { fileService } from '../services/file.service';
import { storageService } from '../services/storage.service';
import { AuthRequest } from '../types';
import { logger } from '../utils/logger';

export const getFiles = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Unauthorized',
      });
      return;
    }

    const files = fileService.getUserFiles(req.user.id);

    res.json({
      success: true,
      files,
    });
  } catch (error: any) {
    logger.error('Get files error:', error);
    next(error);
  }
};

export const downloadFile = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Unauthorized',
      });
      return;
    }

    const file = fileService.getFile(id, req.user.id);
    if (!file) {
      res.status(404).json({
        success: false,
        message: 'File not found',
      });
      return;
    }

    const fileBuffer = await storageService.readFile(file.filename);

    res.setHeader('Content-Type', file.mimeType);
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${file.originalName}"`
    );
    res.send(fileBuffer);
  } catch (error: any) {
    logger.error('Download error:', error);
    next(error);
  }
};

export const deleteFile = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Unauthorized',
      });
      return;
    }

    const deleted = await fileService.deleteFile(id, req.user.id);
    if (!deleted) {
      res.status(404).json({
        success: false,
        message: 'File not found',
      });
      return;
    }

    res.json({
      success: true,
      message: 'File deleted successfully',
    });
  } catch (error: any) {
    logger.error('Delete error:', error);
    next(error);
  }
};

