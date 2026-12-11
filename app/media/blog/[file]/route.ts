import { readBlogImage } from "@/lib/r2";
import { UPLOADED_IMAGE_FILE } from "@/shared/images";

/** Public address of uploaded blog images: reads them from the private R2 bucket. */
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (!UPLOADED_IMAGE_FILE.test(file)) return new Response("Not found", { status: 404 });

  try {
    const image = await readBlogImage(file);
    if (!image) return new Response("Not found", { status: 404 });
    return new Response(image, {
      // File names are never reused, so browsers and the CDN may keep them for good.
      headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=31536000, immutable" },
    });
  } catch (err) {
    console.error("[media] image error:", err instanceof Error ? err.message : "unknown error");
    return new Response("Image unavailable", { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
