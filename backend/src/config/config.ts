import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '5000', 10),
  jwt: {
    secret: process.env.JWT_SECRET || 'default-secret-change-in-production',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },
  scanii: {
    mode: process.env.SCAN_MODE || 'live', // 'live' | 'mock'
    apiKey: process.env.SCANII_API_KEY || '',
    apiSecret: process.env.SCANII_API_SECRET || '',
    endpoint: process.env.SCANII_API_ENDPOINT || 'https://api.scanii.com/v2',
    mockDelayMs: parseInt(process.env.SCANII_MOCK_DELAY_MS || '1500', 10),
    mockInfectedProbability: parseFloat(
      process.env.SCANII_MOCK_INFECTED_PROBABILITY || '0.15'
    ),
  },
  upload: {
    dir: process.env.UPLOAD_DIR || './uploads',
    maxFileSize: parseInt(process.env.MAX_FILE_SIZE || '10485760', 10), // 10MB default
    allowedTypes: (process.env.ALLOWED_FILE_TYPES || 'image/jpeg,image/png,application/pdf').split(','),
  },
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  },
};

