import { CDN_URL } from '@bu/cdn';

export function getLogoURL(id: string, ext?: string) {
  return `${CDN_URL}/${id}.${ext || "jpg"}`;
}

export function getFileExtension(url: string) {
  return url.split(".").pop();
}
