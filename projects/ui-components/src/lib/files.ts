/**
 * True for an image file of at most `maxBytes`. Check before an upload: a body over the server's limit is cut off
 * by it, which a dev proxy surfaces as a request that never ends.
 */
export function isAcceptableImage(file: File, maxBytes: number): boolean {
  return file.type.startsWith('image/') && file.size > 0 && file.size <= maxBytes;
}
