import fs from 'fs/promises';
import path from 'path';
import { config } from '../config/config';
import { logger } from '../utils/logger';

export class StorageService {
  private uploadDir: string;

  constructor() {
    this.uploadDir = path.resolve(config.upload.dir);
    this.ensureUploadDir();
  }

  private async ensureUploadDir(): Promise<void> {
    try {
      await fs.access(this.uploadDir);
    } catch {
      await fs.mkdir(this.uploadDir, { recursive: true });
      logger.info(`Created upload directory: ${this.uploadDir}`);
    }
  }

  async saveFile(
    file: Express.Multer.File,
    filename: string
  ): Promise<string> {
    const filePath = path.join(this.uploadDir, filename);
    await fs.writeFile(filePath, file.buffer);
    return filePath;
  }

  async readFile(filename: string): Promise<Buffer> {
    const filePath = path.join(this.uploadDir, filename);
    return fs.readFile(filePath);
  }

  async deleteFile(filename: string): Promise<void> {
    const filePath = path.join(this.uploadDir, filename);
    try {
      await fs.unlink(filePath);
    } catch (error) {
      logger.error(`Failed to delete file ${filename}:`, error);
      throw error;
    }
  }

  getFilePath(filename: string): string {
    return path.join(this.uploadDir, filename);
  }
}

export const storageService = new StorageService();

