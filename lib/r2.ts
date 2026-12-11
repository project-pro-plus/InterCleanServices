import "server-only";
import { createHash, createHmac, randomBytes } from "node:crypto";
import { r2Env } from "./env";
import { UPLOADED_IMAGE_PREFIX } from "@/shared/images";

/**
 * Private Cloudflare R2 bucket (S3-compatible API). The bucket has no public
 * address: images are read by this server and sent on by app/media/blog.
 * Only PUT and GET are needed, so requests are signed here (AWS Signature V4)
 * instead of pulling in the AWS SDK.
 */

const sha256 = (data: string | Buffer) => createHash("sha256").update(data).digest("hex");
const hmac = (key: string | Buffer, data: string) => createHmac("sha256", key).update(data).digest();

/** Sends a signed request for one object. `key` may only hold URL-safe characters. */
function r2Request(method: "GET" | "PUT", key: string, body?: Buffer, extra: Record<string, string> = {}) {
  const env = r2Env();
  const host = `${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`;
  const path = `/${env.R2_BUCKET}/${key}`;

  const amzDate = new Date().toISOString().replace(/[-:]|\.\d{3}/g, ""); // 20260131T101500Z
  const day = amzDate.slice(0, 8);
  const scope = `${day}/auto/s3/aws4_request`;
  const payloadHash = sha256(body ?? "");

  // Header names must be lowercase and signed in alphabetical order.
  const headers: Record<string, string> = { ...extra, host, "x-amz-content-sha256": payloadHash, "x-amz-date": amzDate };
  const names = Object.keys(headers).sort();
  const signedHeaders = names.join(";");
  const canonicalHeaders = names.map((n) => `${n}:${headers[n]}\n`).join("");
  const canonicalRequest = [method, path, "", canonicalHeaders, signedHeaders, payloadHash].join("\n");
  const stringToSign = ["AWS4-HMAC-SHA256", amzDate, scope, sha256(canonicalRequest)].join("\n");

  const signingKey = hmac(hmac(hmac(hmac(`AWS4${env.R2_SECRET_ACCESS_KEY}`, day), "auto"), "s3"), "aws4_request");
  const signature = hmac(signingKey, stringToSign).toString("hex");

  delete headers.host; // fetch sets Host itself
  return fetch(`https://${host}${path}`, {
    method,
    headers: {
      ...headers,
      authorization: `AWS4-HMAC-SHA256 Credential=${env.R2_ACCESS_KEY_ID}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`,
    },
    body: body && new Uint8Array(body),
    cache: "no-store",
    signal: AbortSignal.timeout(20_000),
  });
}

async function fail(action: string, response: Response): Promise<never> {
  const code = /<Code>([^<]+)<\/Code>/.exec(await response.text())?.[1] ?? "";
  throw new Error(`R2 ${action} failed: ${response.status} ${code}`);
}

/** Stores a WebP image and returns the path it is served from on this site. */
export async function uploadBlogImage(body: Buffer): Promise<string> {
  const file = `${Date.now().toString(36)}-${randomBytes(6).toString("hex")}.webp`;
  const response = await r2Request("PUT", `blog/${file}`, body, { "content-type": "image/webp" });
  if (!response.ok) await fail("upload", response);
  return `${UPLOADED_IMAGE_PREFIX}${file}`;
}

/** Reads an uploaded image; null when it does not exist. */
export async function readBlogImage(file: string): Promise<ArrayBuffer | null> {
  const response = await r2Request("GET", `blog/${file}`);
  if (response.status === 404) return null;
  if (!response.ok) await fail("download", response);
  return response.arrayBuffer();
}
