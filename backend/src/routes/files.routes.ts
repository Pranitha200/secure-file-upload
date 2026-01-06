import { Router } from 'express';
import { getFiles, downloadFile, deleteFile } from '../controllers/files.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.get('/', authenticate, getFiles);
router.get('/:id/download', authenticate, downloadFile);
router.delete('/:id', authenticate, deleteFile);

export default router;

