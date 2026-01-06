import { config } from '../config/config';
import { logger } from '../utils/logger';

interface ScaniiResult {
  findings?: string[];
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

class ScaniiService {
  async scanFile(file: Express.Multer.File): Promise<void> {
    // Mock mode: simulate async scan with random result
    if (config.scanii.mode === 'mock') {
      const delay = Math.max(config.scanii.mockDelayMs, 0);
      await sleep(delay);
      const infected = Math.random() < config.scanii.mockInfectedProbability;
      if (infected) {
        throw new Error('File blocked by antivirus scan (simulated INFECTED)');
      }
      logger.info('Mock AV scan: CLEAN');
      return;
    }

    if (!config.scanii.apiKey) {
      // No credentials configured; skip scanning but log so it is visible.
      logger.warn('Scanii API key not set; skipping malware scan');
      return;
    }

    const formData = new FormData();
    const blob = new Blob([file.buffer], { type: file.mimetype });
    formData.append('file', blob, file.originalname);

    const endpoint = config.scanii.endpoint.replace(/\/$/, '');

    const response = await fetch(`${endpoint}/files`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${Buffer.from(
          `${config.scanii.apiKey}:${config.scanii.apiSecret}`
        ).toString('base64')}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Scanii scan failed (${response.status}): ${text}`);
    }

    const data = (await response.json()) as ScaniiResult;
    const findings = data.findings || [];
    if (findings.length > 0) {
      throw new Error(
        `File blocked by antivirus scan: ${findings.join(', ')}`
      );
    }
  }
}

export const scaniiService = new ScaniiService();

