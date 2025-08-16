import fs from "node:fs";
import path from "node:path";
import { getLogoURL } from "@/utils/logo";
import { uploadToCDN } from '@bu/cdn';
import { logger } from '@bu/logger';

const PRIORITY_INSTITUTIONS = [
  // US
  "chase", // Chase
  "wells_fargo", // Wells Fargo
  "bank_of_america", // Bank Of America
  "pnc", // PNC
  "credit_one", // CreditOne
  "capital_one", // CapitalOne
  "us_bank", // US Bank
  "usaa", // USAA
  "mercury", // Mercury
  "citibank", // Citibank
  "silicon_valley_bank", // Silicon Valley Bank
  "first_republic", // First Republic
  "brex", // Brex
  "amex", // American Express
  "ins_133680", // Angel List
  "morgan_stanley", // Morgan Stanley
  "truist", // Truist
  "td_bank", // TD Bank
  "ins_29", // KeyBank
  "ins_19", // Regions Bank
  "fifth_third", // Fifth Third Bank
  "ins_111098", // Citizens Bank
  "ins_100103", // Comerica Bank
  "ins_21", // Huntington Bank
];

export function getPopularity(id: string) {
  if (PRIORITY_INSTITUTIONS.includes(id)) {
    return 100 - PRIORITY_INSTITUTIONS.indexOf(id);
  }

  return 0;
}

export function matchLogoURL(id: string) {
  switch (id) {
    case "ins_56":
      return getLogoURL("chase");
    case "ins_127991":
      return getLogoURL("wells_fargo");
    case "ins_116236":
      return getLogoURL("ins_116236");
    case "ins_133019":
      return getLogoURL("wise");
    case "ins_126265":
    case "ins_126523":
    case "ins_115575":
    case "ins_117163":
      return getLogoURL("vancity");
    case "ins_133354":
      return getLogoURL("ins_133354");
    case "ins_118853":
      return getLogoURL("walmart");
    case "ins_126283":
      return getLogoURL("rocky");
    case "ins_115771":
      return getLogoURL("revelstoke");
    case "ins_133347":
      return getLogoURL("ins_133347");
    case "ins_117642":
      return getLogoURL("ins_117642");
    case "ins_116219":
      return getLogoURL("ins_116219");
    case "ins_119478":
      return getLogoURL("ins_119478");
    case "ins_117634":
      return getLogoURL("ins_117634");
    case "ins_117635":
      return getLogoURL("ins_117635");
    case "ins_117600":
      return getLogoURL("ins_117600");
    case "ins_118849":
    case "ins_129638":
      return getLogoURL("ins_118849");
    case "ins_116229":
      return getLogoURL("ins_116229");
    case "ins_117643":
      return getLogoURL("ins_117643");
    case "ins_118897":
      return getLogoURL("ins_118897");
    case "ins_119483":
      return getLogoURL("ins_119483");
    case "ins_119481":
      return getLogoURL("ins_119481");
    case "ins_117542":
      return getLogoURL("ins_117542");
    case "ins_116216":
      return getLogoURL("ins_116216");
    case "ins_118903":
      return getLogoURL("ins_118903");
    default:
      return null;
  }
}

export function saveImageFromString(base64String: string, filePath: string) {
  const buffer = Buffer.from(base64String, "base64");

  try {
    fs.writeFileSync(filePath, buffer);
    console.log(`Image saved successfully to ${filePath}`);
  } catch (err) {
    console.error(`Error saving image: ${err}`);
  }
}

export async function saveImageFromURL(
  url: string,
  fileName: string,
): Promise<void> {
  try {
    logger.info(`Downloading image from: ${url}`);

    const response = await fetch(url, {
      headers: {
        'Accept': 'image/*',
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
      }
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.status} ${response.statusText}`);
    }

    const contentType = response.headers.get('content-type');
    logger.info({
      contentType,
      contentLength: response.headers.get('content-length'),
      status: response.status
    }, 'Response headers');

    const buffer = Buffer.from(await response.arrayBuffer());
    
    // Save locally first
    const logosDir = path.join(process.cwd(), 'logos');
    fs.mkdirSync(logosDir, { recursive: true });
    const fullPath = path.join(logosDir, fileName);
    
    fs.writeFileSync(fullPath, buffer);
    logger.info({ path: fullPath }, 'Image saved locally');

    // Upload to CDN
    await uploadToCDN(buffer, fileName, contentType || 'image/jpeg');
    logger.info({ fileName }, 'Image uploaded to CDN');

  } catch (error) {
      logger.error({
      url,
      fileName,
      error: (error as Error).message,
      stack: (error as Error).stack
    }, 'Error saving image');
    throw error;
  }
}

export function saveFile(filePath: string, content: string) {
  try {
    fs.writeFileSync(filePath, content);
    console.log(`File saved successfully to ${filePath}`);
  } catch (err) {
    console.error(`Error saving file: ${err}`);
  }
}

const TELLER_ENDPOINT = "https://api.teller.io/institutions";

type TellerResponse = {
  id: string;
  name: string;
  capabilities: string[];
};

export async function getTellerData() {
  const response = await fetch(TELLER_ENDPOINT);

  const data = (await response.json()) as TellerResponse[];

  return data;
}

export async function batchPromises<T>(promises: Promise<T>[], batchSize = 3) {
  const results: T[] = [];
  
  for (let i = 0; i < promises.length; i += batchSize) {
    const batch = promises.slice(i, i + batchSize);
    try {
      const batchResults = await Promise.allSettled(batch);
      
      batchResults.forEach((result, index) => {
        if (result.status === 'fulfilled') {
          results.push(result.value);
        } else {
      logger.error({
            error: result.reason,
            index: i + index
          }, `Failed in batch ${i/batchSize}`);
        }
      });
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
    } catch (error) {
      logger.error({ error }, `Batch ${i/batchSize} failed`);
    }
  }
  
  return results;
}

export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .normalize("NFKD") // Normalize unicode characters
    .replace(/\p{Diacritic}/gu, "") // Remove diacritics using Unicode property escapes
    .replace(/[^\w\s-]/g, "") // Remove non-word chars
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/-+/g, "-") // Replace multiple hyphens with single hyphen
    .trim(); // Trim leading/trailing spaces and hyphens
}
