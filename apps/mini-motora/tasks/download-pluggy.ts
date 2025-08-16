import { PluggyApi } from "@/providers/pluggy/pluggy-api";
import { getFileExtension } from "@/utils/logo";
import { batchPromises, saveImageFromURL, slugify } from "./utils";
import { logger } from '@bu/logger';

async function main() {
  try {
    logger.info('Starting Pluggy logo download');

    const provider = new PluggyApi({
      // @ts-ignore
      envs: {
        PLUGGY_CLIENT_ID: process.env.PLUGGY_CLIENT_ID!,
        PLUGGY_SECRET: process.env.PLUGGY_SECRET!,
      },
    });

    const data = (await provider.getInstitutions({
      countries: ["BR"],
    }) as unknown) as Array<{ imageUrl: string; name: string }>;

    logger.info(`Found ${data.length} Pluggy institutions`);

    const tasks = data.map(async (institution) => {
      try {
        const extension = getFileExtension(institution.imageUrl);
        const fileName = `${slugify(institution.name)}.${extension}`;

        await saveImageFromURL(institution.imageUrl, fileName);
        logger.info(`Successfully downloaded: ${fileName}`);
        return { success: true, name: institution.name };
      } catch (error: any) {
        if (error.message.includes('404')) {
          logger.warn(`Logo not found for institution: ${institution.name} (404)`);
          return { success: false, name: institution.name, reason: '404' };
        } else {
          logger.error({ error: (error as Error).message }, `Failed to download logo for ${institution.name}`);
          return { success: false, name: institution.name, reason: error.message };
        }
      }
    });

    const results = await batchPromises(tasks);
    
    // Summarize results
    const successful = results.filter(r => r.success).length;
    const notFound = results.filter(r => !r.success && r.reason === '404').length;
    const failed = results.filter(r => !r.success && r.reason !== '404').length;
    
    logger.info({
      total: data.length,
      successful,
      notFound,
      failed,
    }, 'Download complete');

    // Log failed institutions
    const failedNames = results
      .filter(r => !r.success)
      .map(r => ({ name: r.name, reason: r.reason }));
    
    logger.info({ failedNames }, 'Failed downloads');

  } catch (error) {
    logger.error({ error }, 'Download failed');
    process.exit(1);
  }
}

main();
