import { Router } from 'express';
import { uploadFile } from '../controllers/upload.controller';
import { authenticate } from '../middleware/auth.middleware';
import { upload } from '../middleware/upload.middleware';
import { uploadRateLimiter } from '../middleware/rateLimiter';

const router = Router();

router.post(
  '/',
  authenticate,
  uploadRateLimiter,
  upload.single('file'),
  uploadFile
);

export default router;

