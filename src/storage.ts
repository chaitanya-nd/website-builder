import { s3Storage } from '@payloadcms/storage-s3'
import type { Plugin } from 'payload'

/**
 * Media storage. `STORAGE_DRIVER=local` (default) keeps files in MEDIA_DIR (./media).
 * `STORAGE_DRIVER=s3` stores uploads in an S3-compatible bucket (MinIO, Cloudflare R2, AWS S3) — one bucket per client:
 *   S3_BUCKET, S3_ENDPOINT, S3_REGION (default auto), S3_ACCESS_KEY, S3_SECRET_KEY, S3_FORCE_PATH_STYLE (default true)
 */
export function storagePlugins(): Plugin[] {
  const driver = process.env.STORAGE_DRIVER || 'local'
  if (driver === 'local') return []
  if (driver !== 's3') throw new Error(`STORAGE_DRIVER="${driver}" is not supported (use local or s3).`)
  const { S3_BUCKET, S3_ENDPOINT, S3_ACCESS_KEY, S3_SECRET_KEY } = process.env
  if (!S3_BUCKET || !S3_ACCESS_KEY || !S3_SECRET_KEY) throw new Error('STORAGE_DRIVER=s3 needs S3_BUCKET, S3_ACCESS_KEY and S3_SECRET_KEY.')
  return [
    s3Storage({
      collections: { media: true },
      bucket: S3_BUCKET,
      config: {
        endpoint: S3_ENDPOINT || undefined,
        region: process.env.S3_REGION || 'auto',
        forcePathStyle: process.env.S3_FORCE_PATH_STYLE !== 'false',
        credentials: { accessKeyId: S3_ACCESS_KEY, secretAccessKey: S3_SECRET_KEY },
      },
    }),
  ]
}
