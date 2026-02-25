/**
 * Profile photo upload configuration.
 *
 * How file size is handled:
 * - Files under UPLOAD_MAX_BYTES are accepted directly.
 * - Files over UPLOAD_MAX_BYTES are rejected client-side with an offer to
 *   compress down to ~COMPRESS_TARGET_BYTES using canvas resizing + JPEG quality reduction.
 * - The server action also enforces UPLOAD_MAX_BYTES as a hard limit (defense in depth).
 * - next.config.ts sets serverActions.bodySizeLimit to SERVER_BODY_LIMIT to allow
 *   the full upload through. This must be >= UPLOAD_MAX_BYTES.
 *
 * To change limits, update the values below. The client component, server action,
 * and next.config.ts all reference or mirror these values.
 */

/** Max file size accepted for upload (client + server validation). */
export const UPLOAD_MAX_BYTES = 2 * 1024 * 1024; // 2 MB

/**
 * Files larger than this trigger a "too large" warning on the client
 * with an option to compress. Set equal to COMPRESS_TARGET_BYTES so any
 * file above the target is offered compression.
 */
export const COMPRESS_THRESHOLD_BYTES = 50 * 1024; // 50 KB

/** Target size when compressing (canvas resize + quality reduction). */
export const COMPRESS_TARGET_BYTES = 50 * 1024; // 50 KB

/** Max pixel dimension (width or height) when compressing. */
export const COMPRESS_MAX_DIMENSION = 400;

/** Allowed MIME types for profile photos. */
export const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
] as const;

/**
 * Human-readable version of ALLOWED_MIME_TYPES for error messages.
 * Keep in sync with ALLOWED_MIME_TYPES above.
 */
export const ALLOWED_TYPES_LABEL = "JPEG, PNG, WebP, or GIF";

/** Format a byte count for display (e.g. "1.2 MB", "50 KB"). */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
