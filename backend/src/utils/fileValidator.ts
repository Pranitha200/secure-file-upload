import { config } from '../config/config';

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export const validateFile = (
  file: Express.Multer.File
): ValidationResult => {
  // Check file size
  if (file.size > config.upload.maxFileSize) {
    return {
      valid: false,
      error: `File size exceeds ${config.upload.maxFileSize / 1024 / 1024}MB limit`,
    };
  }

  // Check MIME type
  if (!config.upload.allowedTypes.includes(file.mimetype)) {
    return {
      valid: false,
      error: `File type ${file.mimetype} is not allowed`,
    };
  }

  return { valid: true };
};

