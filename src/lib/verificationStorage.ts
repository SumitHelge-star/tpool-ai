import path from "path";

/**
 * Resolves the server-side storage directory for verification documents.
 * Uses `/tmp` on Vercel serverless runtimes where `process.cwd()` is read-only.
 */
export function getVerificationUploadDir(): string {
  if (process.env.VERCEL) {
    return path.join("/tmp", "uploads", "verifications");
  }
  return path.join(process.cwd(), "uploads", "verifications");
}
