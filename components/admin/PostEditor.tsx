"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import { savePostAction, uploadBlogImageAction } from "@/app/icsadm/actions";
import { MAX_UPLOAD_BYTES, isUploadedImage } from "@/shared/images";
import type { FormState, PostField } from "@/shared/validation/admin";
import { slugify } from "@/shared/slug";
import { EXCERPT_MAX_WORDS, countWords } from "@/shared/words";
import { Icon } from "@/components/ui/Icon";
import { RichTextEditor } from "./RichTextEditor";

export interface EditorPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  status: "draft" | "published";
  publishedAt: string; // datetime-local value (Colombo)
  seoTitle: string;
  seoDescription: string;
  featuredImage: string;
}

interface Props {
  base: string;
  post: EditorPost;
  categories: readonly string[];
  images: readonly { src: string; label: string }[];
  saved?: boolean;
}

const idle: FormState<PostField> = { status: "idle", message: "" };

export function PostEditor({ base, post, categories, images, saved }: Props) {
  const [state, action, pending] = useActionState(savePostAction, idle);
  const [title, setTitle] = useState(post.title);
  const [slug, setSlug] = useState(post.slug);
  const [slugTouched, setSlugTouched] = useState(Boolean(post.id));
  const [excerpt, setExcerpt] = useState(post.excerpt);
  const [seoTitle, setSeoTitle] = useState(post.seoTitle);
  const [seoDescription, setSeoDescription] = useState(post.seoDescription);
  const [image, setImage] = useState(post.featuredImage);
  // All fields are controlled so nothing is lost if the server rejects a save.
  const [status, setStatus] = useState(post.status);
  const [publishedAt, setPublishedAt] = useState(post.publishedAt);
  const [category, setCategory] = useState(post.category);
  const errors = state.fieldErrors ?? {};

  // Uploads go to R2 straight away; the post only changes when it is saved.
  const [uploaded, setUploaded] = useState(isUploadedImage(post.featuredImage) ? [post.featuredImage] : []);
  const [uploadError, setUploadError] = useState("");
  const [uploading, startUpload] = useTransition();
  const upload = (file: File) => {
    setUploadError("");
    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadError("The image must be 4 MB or smaller.");
      return;
    }
    const data = new FormData();
    data.set("file", file);
    startUpload(async () => {
      try {
        const result = await uploadBlogImageAction(data);
        if (!result.ok) {
          setUploadError(result.error);
          return;
        }
        setUploaded((list) => [result.url, ...list]);
        setImage(result.url);
      } catch {
        setUploadError("Upload failed. Please try again.");
      }
    });
  };
  const choices = [...uploaded.map((src) => ({ src, label: "Uploaded image" })), ...images];

  // The settings card scrolls away with the page; once its Save button has gone
  // off the top of the screen, a copy of the button sticks to the top instead.
  const saveRef = useRef<HTMLDivElement>(null);
  const [showStickySave, setShowStickySave] = useState(false);
  useEffect(() => {
    const el = saveRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      setShowStickySave(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const saveLabel = pending ? "Saving..." : post.id ? "Save changes" : "Create post";

  const err = (f: PostField) =>
    errors[f] ? (
      <p id={`pe-${f}-error`} className="field-error">
        {errors[f]}
      </p>
    ) : null;
  const aria = (f: PostField) => ({
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": errors[f] ? `pe-${f}-error` : undefined,
  });

  return (
    <form action={action} className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <input type="hidden" name="id" value={post.id} />

      <div className="space-y-6">
        {saved && state.status === "idle" && (
          <p role="status" className="flex items-center gap-2 rounded-xl bg-[#E4F4E5] p-3 font-semibold text-[#1E5E22]">
            <Icon name="check-circle" /> Saved. The website has been updated.
          </p>
        )}
        {state.status === "error" && (
          <p role="alert" className="flex items-center gap-2 rounded-xl border-2 border-red-700 bg-red-50 p-3 text-red-800">
            <Icon name="alert-circle" /> {state.message}
          </p>
        )}

        <div className="card space-y-5 p-6">
          <div>
            <label htmlFor="pe-title" className="field-label">Title</label>
            <input
              id="pe-title"
              name="title"
              required
              maxLength={160}
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!slugTouched) setSlug(slugify(e.target.value));
              }}
              className="field text-lg"
              {...aria("title")}
            />
            {err("title")}
          </div>
          <div>
            <label htmlFor="pe-slug" className="field-label">Slug (web address)</label>
            <div className="flex items-center gap-2">
              <span className="shrink-0 text-sm text-muted">/blog/</span>
              <input
                id="pe-slug"
                name="slug"
                required
                maxLength={120}
                value={slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(e.target.value.toLowerCase());
                }}
                onBlur={() => setSlug((s) => slugify(s))}
                className="field font-mono text-sm"
                {...aria("slug")}
              />
            </div>
            {err("slug")}
          </div>
          <div>
            <label htmlFor="pe-excerpt" className="field-label">
              Excerpt{" "}
              <span className={`font-normal ${countWords(excerpt) > EXCERPT_MAX_WORDS ? "text-red-700" : "text-muted"}`}>
                ({countWords(excerpt)}/{EXCERPT_MAX_WORDS} words)
              </span>
            </label>
            <textarea id="pe-excerpt" name="excerpt" rows={2} maxLength={320} required value={excerpt} onChange={(e) => setExcerpt(e.target.value)} className="field" {...aria("excerpt")} />
            {err("excerpt")}
          </div>
          <div>
            <span className="field-label" id="pe-content-label">Content <span className="font-normal text-muted">(optional)</span></span>
            <RichTextEditor name="content" initialHtml={post.content} invalid={Boolean(errors.content)} describedBy={errors.content ? "pe-content-error" : undefined} />
            {err("content")}
          </div>
        </div>

        <div className="card space-y-5 p-6">
          <h2 className="text-xl">Search engine (SEO)</h2>
          <div>
            <label htmlFor="pe-seoTitle" className="field-label">
              SEO title <span className="font-normal text-muted">({seoTitle.length}/70, optional - defaults to the post title)</span>
            </label>
            <input id="pe-seoTitle" name="seoTitle" maxLength={70} value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} className="field" {...aria("seoTitle")} />
            {err("seoTitle")}
          </div>
          <div>
            <label htmlFor="pe-seoDescription" className="field-label">
              SEO description <span className="font-normal text-muted">({seoDescription.length}/170, optional - defaults to the excerpt)</span>
            </label>
            <textarea id="pe-seoDescription" name="seoDescription" rows={2} maxLength={170} value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} className="field" {...aria("seoDescription")} />
            {err("seoDescription")}
          </div>
          <div className="rounded-xl bg-light p-4 text-sm" aria-label="Search result preview">
            <p className="truncate text-lg text-[#1a0dab]">{seoTitle || title || "Post title"}</p>
            <p className="truncate text-[#006621]">interclean.lk/blog/{slug || "post-slug"}</p>
            <p className="line-clamp-2 text-muted">{seoDescription || excerpt || "Post description..."}</p>
          </div>
        </div>
      </div>

      <aside>
        {/* Zero-height sticky holder, so the bar appearing never shifts the cards below. */}
        <div className="sticky top-4 z-30 h-0">
          {showStickySave && (
            <div className="card flex items-center gap-3 p-3 shadow-lift">
              <button type="submit" className="btn-primary flex-1" disabled={pending || uploading}>
                {saveLabel}
              </button>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="card space-y-5 p-6">
            <div>
              <label htmlFor="pe-status" className="field-label">Status</label>
              <select id="pe-status" name="status" value={status} onChange={(e) => setStatus(e.target.value as EditorPost["status"])} className="field" {...aria("status")}>
                <option value="published">Published (visible)</option>
                <option value="draft">Draft (hidden)</option>
              </select>
              {err("status")}
            </div>
            <div>
              <label htmlFor="pe-publishedAt" className="field-label">Publish date (Sri Lanka time)</label>
              <input id="pe-publishedAt" name="publishedAt" type="datetime-local" required value={publishedAt} onChange={(e) => setPublishedAt(e.target.value)} className="field" {...aria("publishedAt")} />
              <p className="mt-1 text-xs text-muted">A future date schedules the post.</p>
              {err("publishedAt")}
            </div>
            <div>
              <label htmlFor="pe-category" className="field-label">Category</label>
              <select id="pe-category" name="category" value={category} onChange={(e) => setCategory(e.target.value)} className="field" {...aria("category")}>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              {err("category")}
            </div>
            <div ref={saveRef} className="flex flex-col gap-3">
              <button type="submit" className="btn-primary w-full" disabled={pending || uploading}>
                {saveLabel}
              </button>
              {post.id ? (
                <Link href={`${base}/posts/${post.id}/preview`} target="_blank" className="btn-outline w-full">
                  <Icon name="eye" /> Preview saved version
                </Link>
              ) : (
                <p className="text-center text-xs text-muted">Save the post (as a draft) to preview it.</p>
              )}
              <Link href={base} className="text-center text-sm font-semibold text-navy hover:underline">
                Back to all posts
              </Link>
            </div>
          </div>

          <fieldset className="card p-6">
            <legend className="sr-only">Featured image</legend>
            <p className="field-label" aria-hidden="true">Featured image</p>
            {/* The invisible file input covers the whole box, so both clicking and dropping a file work. */}
            <div
              className={`relative flex flex-col items-center gap-2 rounded-xl border-2 border-dashed border-aqua-700 bg-light px-4 py-6 text-center transition-colors focus-within:ring-2 focus-within:ring-aqua ${
                uploading ? "opacity-70" : "hover:bg-aqua-100"
              }`}
            >
              <Icon name="upload" className="size-8 text-aqua-700" />
              <span className="btn-navy" aria-hidden="true">
                {uploading ? "Uploading..." : "Upload image"}
              </span>
              <p className="text-sm text-navy" role="status">
                {uploading ? "Please wait." : "or drag and drop it here"}
              </p>
              <p id="pe-upload-hint" className="text-xs text-muted">
                JPG, PNG, WebP or AVIF, up to 4 MB. Cropped to 16:9.
              </p>
              {/* No `name`, so the file is never sent again when the post is saved. */}
              <input
                type="file"
                aria-label="Upload image"
                aria-describedby="pe-upload-hint"
                accept="image/jpeg,image/png,image/webp,image/avif"
                disabled={uploading}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  if (file) upload(file);
                }}
                className="absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-wait"
              />
            </div>
            {uploadError && (
              <p role="alert" className="field-error">
                {uploadError}
              </p>
            )}
            <p className="mt-5 mb-2 text-sm font-semibold text-navy">Or choose an existing image</p>
            <div className="grid max-h-[420px] grid-cols-2 gap-3 overflow-y-auto p-1">
              {choices.map((img) => (
                <label key={img.src} className={`cursor-pointer overflow-hidden rounded-xl border-2 ${image === img.src ? "border-navy ring-2 ring-aqua" : "border-line"}`}>
                  <input type="radio" name="featuredImage" value={img.src} checked={image === img.src} onChange={() => setImage(img.src)} className="sr-only" />
                  <span className="relative block aspect-[16/9] bg-light">
                    <Image src={img.src} alt="" fill sizes="160px" className="object-cover" />
                    {image === img.src && (
                      <span className="absolute top-1 right-1 flex size-6 items-center justify-center rounded-full bg-navy text-white" aria-hidden="true">
                        <Icon name="check" className="size-4" />
                      </span>
                    )}
                  </span>
                  <span className="block truncate px-2 py-1 text-xs font-medium">{img.label}</span>
                </label>
              ))}
            </div>
            {err("featuredImage")}
          </fieldset>
        </div>
      </aside>
    </form>
  );
}
