import fs from 'node:fs';
import path from 'node:path';
import { uploadToCDN } from '@bu/cdn';
import { logger } from '@bu/logger';
import { batchPromises } from './utils';

async function uploadExistingLogo(fileName: string): Promise<void> {
  const logosDir = path.join(__dirname, 'logos');
  const filePath = path.join(logosDir, fileName);
  
  try {
    const fileContent = fs.readFileSync(filePath);
    const contentType = `image/${path.extname(fileName).slice(1)}`;
    
    await uploadToCDN(fileContent, fileName, contentType);
    logger.info({ fileName }, 'Uploaded to CDN');
  } catch (error) {
    logger.error({ error, fileName }, 'Failed to upload');
  }
}

async function main() {
  const logosDir = path.join(__dirname, 'logos');
  const files = fs.readdirSync(logosDir);
  
  const uploadTasks = files.map(file => () => uploadExistingLogo(file));
  await batchPromises(uploadTasks.map(task => task()), 5);
}

main();
