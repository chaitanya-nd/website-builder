import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { randomSecret } from './crypto'

const exec = promisify(execFile)
export const s3Configured = () => Boolean(process.env.PLATFORM_S3_ENDPOINT && process.env.PLATFORM_S3_ADMIN_KEY && process.env.PLATFORM_S3_ADMIN_SECRET)

export type S3Creds = { bucket: string; accessKey: string; secretKey: string }

/**
 * Creates the client's own bucket plus an access key that can reach ONLY that bucket (MinIO).
 * For Cloudflare R2 / AWS S3 create a bucket-scoped token in their console and set STORAGE_DRIVER=s3 by hand.
 */
export async function createBucket(slug: string, existing?: S3Creds): Promise<S3Creds> {
  const bucket = `wb-${slug}`
  const accessKey = existing?.accessKey || `k${randomSecret(8)}`, secretKey = existing?.secretKey || randomSecret(20)
  const policy = JSON.stringify({ Version: '2012-10-17', Statement: [{ Effect: 'Allow', Action: ['s3:*'], Resource: [`arn:aws:s3:::${bucket}`, `arn:aws:s3:::${bucket}/*`] }] })
  const ep = process.env.PLATFORM_S3_ENDPOINT!
  const script = [
    `mc alias set p "$EP" "$AK" "$SK" >/dev/null`,
    `mc mb --ignore-existing p/${bucket}`,
    `echo '${policy}' > /tmp/pol.json`,
    `mc admin policy create p pol-${slug} /tmp/pol.json || mc admin policy create p pol-${slug} /tmp/pol.json`,
    `(mc admin user add p ${accessKey} ${secretKey} || true)`,
    `mc admin policy attach p pol-${slug} --user ${accessKey} || true`,
  ].join(' && ')
  await exec('docker', ['run', '--rm', '--network', 'host', '-e', `EP=${ep}`, '-e', `AK=${process.env.PLATFORM_S3_ADMIN_KEY}`, '-e', `SK=${process.env.PLATFORM_S3_ADMIN_SECRET}`, '--entrypoint', 'sh', 'quay.io/minio/mc:latest', '-c', script], { timeout: 90_000 })
  return { bucket, accessKey, secretKey }
}

export async function removeBucket(slug: string, accessKey?: string) {
  const bucket = `wb-${slug}`
  const script = [`mc alias set p "$EP" "$AK" "$SK" >/dev/null`, `mc rb --force p/${bucket} || true`, accessKey ? `mc admin user remove p ${accessKey} || true` : 'true', `mc admin policy remove p pol-${slug} || true`].join('; ')
  await exec('docker', ['run', '--rm', '--network', 'host', '-e', `EP=${process.env.PLATFORM_S3_ENDPOINT}`, '-e', `AK=${process.env.PLATFORM_S3_ADMIN_KEY}`, '-e', `SK=${process.env.PLATFORM_S3_ADMIN_SECRET}`, '--entrypoint', 'sh', 'quay.io/minio/mc:latest', '-c', script], { timeout: 90_000 }).catch(() => {})
}

const mc = (dir: string, script: string) => exec('docker', ['run', '--rm', '--network', 'host', '-u', `${process.getuid?.() ?? 1000}:${process.getgid?.() ?? 1000}`, '-e', 'HOME=/tmp', '-e', `EP=${process.env.PLATFORM_S3_ENDPOINT}`, '-e', `AK=${process.env.PLATFORM_S3_ADMIN_KEY}`, '-e', `SK=${process.env.PLATFORM_S3_ADMIN_SECRET}`, '-v', `${dir}:/data`, '--entrypoint', 'sh', 'quay.io/minio/mc:latest', '-c', `mc alias set p "$EP" "$AK" "$SK" >/dev/null && ${script}`], { timeout: 900_000 })
/** Copies a client's bucket into a local folder (for backups) … */
export const bucketToDir = (slug: string, dir: string) => mc(dir, `mc mirror --overwrite p/wb-${slug} /data`)
/** … and a folder back into a (new) client's bucket (for restores / staging). */
export const dirToBucket = (dir: string, slug: string) => mc(dir, `mc mirror --overwrite /data p/wb-${slug}`)
