/**
 * The public address of a media file on its R2 custom domain: the R2 object key (the file's folder,
 * if any, then its filename) under `mediaUrl`, each path segment percent-encoded.
 */
export const mediaFileUrl = (mediaUrl: string, filename: string, prefix?: string) => {
  const segments = [...(prefix ? prefix.split('/') : []), filename];
  return `${mediaUrl}/${segments.map(encodeURIComponent).join('/')}`;
};
