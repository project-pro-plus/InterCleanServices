import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

export const POST_STATUSES = ["draft", "published"] as const;

const PostSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    slug: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
    excerpt: { type: String, required: true, trim: true, maxlength: 320 },
    /** Sanitised HTML produced by the admin rich-text editor. */
    content: { type: String, default: "", maxlength: 200_000 },
    category: { type: String, required: true, trim: true, maxlength: 60 },
    status: { type: String, enum: POST_STATUSES, default: "published", required: true },
    publishedAt: { type: Date, required: true, default: () => new Date() },
    seoTitle: { type: String, trim: true, maxlength: 70, default: "" },
    seoDescription: { type: String, trim: true, maxlength: 170, default: "" },
    /** Path under /public/images/blog, e.g. "/images/blog/default.webp". */
    featuredImage: { type: String, required: true, trim: true, maxlength: 200 },
  },
  { timestamps: true, strict: "throw" },
);

// Indexes
PostSchema.index({ slug: 1 }, { unique: true });
PostSchema.index({ status: 1, publishedAt: -1 }); // public listing
PostSchema.index({ category: 1, status: 1, publishedAt: -1 }); // related posts
PostSchema.index({ updatedAt: -1 }); // admin dashboard

export type PostDoc = InferSchemaType<typeof PostSchema> & { _id: mongoose.Types.ObjectId };

export const Post: Model<InferSchemaType<typeof PostSchema>> =
  (mongoose.models.Post as Model<InferSchemaType<typeof PostSchema>>) || mongoose.model("Post", PostSchema);
