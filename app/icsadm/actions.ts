"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import sharp from "sharp";
import { authEnv } from "@/lib/env";
import { uploadBlogImage } from "@/lib/r2";
import { MAX_UPLOAD_BYTES } from "@/shared/images";
import { connectDB, op } from "@/lib/db";
import { adminBase } from "@/lib/auth/admin-path";
import { endSession, getAdminAccount, requireAdmin, startSession } from "@/lib/auth/session";
import { dummyVerify, generateTempPassword, hashPassword, safeEqual, verifyHash } from "@/lib/auth/passwords";
import {
  ACCOUNT_KEY,
  MAX_FAILURES_ACCOUNT,
  MAX_FAILURES_PER_IP,
  clearFailures,
  ipKey,
  lockedUntil,
  recordFailure,
} from "@/lib/auth/login-attempts";
import { clientIp, hashIdentifier, isSameOrigin } from "@/lib/request";
import { RULES, hit } from "@/lib/rate-limit";
import { sendMail } from "@/lib/mailer";
import { tempPasswordEmail } from "@/lib/email-templates";
import { sanitizePostHtml, htmlToText } from "@/lib/sanitize";
import { AdminAccount } from "@/models/AdminAccount";
import { Post } from "@/models/Post";
import { fromColomboLocalInput } from "@/shared/dates";
import { newPasswordSchema, postFields, postSchema, type FormState, type PostField } from "@/shared/validation/admin";

const INVALID_LOGIN = "Invalid login";
const TEMP_PASSWORD_MINUTES = 15;
const NEUTRAL_FORGOT_MESSAGE =
  "If password recovery is set up, a temporary password has been sent to the recovery e-mail address. It expires in 15 minutes and works once.";

const str = (fd: FormData, key: string, max = 500) => {
  const v = fd.get(key);
  return typeof v === "string" ? v.slice(0, max) : "";
};

/* ------------------------------------------------------------------ Login */

export async function loginAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const base = adminBase();
  if (!(await isSameOrigin())) return { status: "error", message: INVALID_LOGIN };

  const username = str(formData, "username", 200);
  const password = str(formData, "password", 200);
  if (!username || !password) return { status: "error", message: INVALID_LOGIN };

  let mustChange = false;
  let version = 1;
  try {
    const env = authEnv();
    const ipHash = hashIdentifier(await clientIp());
    const keys = [ipKey(ipHash), ACCOUNT_KEY];

    const lock = await lockedUntil(keys);
    if (lock) {
      const minutes = Math.max(1, Math.ceil((lock.getTime() - Date.now()) / 60_000));
      return { status: "error", message: `Too many failed attempts. Login is locked for ${minutes} more minute${minutes === 1 ? "" : "s"}.` };
    }

    const account = await getAdminAccount();
    const userOk = safeEqual(username, env.ADMIN_USERNAME);

    let passwordOk: boolean;
    if (account.passwordHash) {
      passwordOk = await verifyHash(password, account.passwordHash);
    } else {
      await dummyVerify(password); // keep timing similar to the bcrypt path
      passwordOk = safeEqual(password, env.ADMIN_PASSWORD);
    }

    let tempOk = false;
    if (!passwordOk && account.tempPasswordHash && account.tempPasswordExpiresAt && account.tempPasswordExpiresAt > new Date()) {
      tempOk = await verifyHash(password, account.tempPasswordHash);
    }

    if (!userOk || !(passwordOk || tempOk)) {
      await recordFailure(ipKey(ipHash), MAX_FAILURES_PER_IP);
      await recordFailure(ACCOUNT_KEY, MAX_FAILURES_ACCOUNT);
      return { status: "error", message: INVALID_LOGIN };
    }

    if (tempOk) {
      // Consume the one-time password atomically (works only once).
      const consumed = await AdminAccount.findOneAndUpdate(
        { key: "admin", tempPasswordHash: account.tempPasswordHash },
        { $set: { tempPasswordHash: null, tempPasswordExpiresAt: null } },
      );
      if (!consumed) return { status: "error", message: INVALID_LOGIN };
      mustChange = true;
    }

    await clearFailures([ipKey(ipHash)]);
    version = account.sessionVersion;
    await startSession(version, mustChange);
  } catch (err) {
    console.error("[admin] login error:", err instanceof Error ? err.message : "unknown error");
    return { status: "error", message: "Login is temporarily unavailable. Please try again shortly." };
  }

  redirect(mustChange ? `${base}/change-password` : base);
}

export async function logoutAction(): Promise<void> {
  const base = adminBase();
  await endSession();
  redirect(`${base}/login?loggedout=1`);
}

/* -------------------------------------------------------- Forgot password */

export async function forgotPasswordAction(_prev: FormState, _formData: FormData): Promise<FormState> {
  adminBase();
  const neutral: FormState = { status: "success", message: NEUTRAL_FORGOT_MESSAGE };
  if (!(await isSameOrigin())) return neutral;

  try {
    const env = authEnv();
    // Maximum 3 requests per hour (all requesters combined)
    const { allowed } = await hit(RULES.forgotPassword, "admin");
    if (!allowed) return neutral;

    const temp = generateTempPassword();
    const hash = await hashPassword(temp);
    await connectDB();
    await AdminAccount.findOneAndUpdate(
      { key: "admin" },
      {
        $set: { tempPasswordHash: hash, tempPasswordExpiresAt: new Date(Date.now() + TEMP_PASSWORD_MINUTES * 60_000) },
        $setOnInsert: { key: "admin", sessionVersion: 1 },
      },
      { upsert: true },
    );

    try {
      const mail = tempPasswordEmail(env.ADMIN_USERNAME, temp, TEMP_PASSWORD_MINUTES);
      await sendMail({ to: env.ADMIN_RECOVERY_EMAIL, subject: mail.subject, html: mail.html, text: mail.text });
    } catch (err) {
      // Without the e-mail nobody can use it - remove it again.
      await AdminAccount.updateOne({ key: "admin", tempPasswordHash: hash }, { $set: { tempPasswordHash: null, tempPasswordExpiresAt: null } });
      console.error("[admin] recovery e-mail failed:", err instanceof Error ? err.message : "unknown error");
    }
  } catch (err) {
    console.error("[admin] forgot-password error:", err instanceof Error ? err.message : "unknown error");
  }
  return neutral;
}

/* -------------------------------------------------------- Change password */

type PwField = "currentPassword" | "newPassword" | "confirmPassword";

export async function changePasswordAction(_prev: FormState<PwField>, formData: FormData): Promise<FormState<PwField>> {
  const session = await requireAdmin({ allowMustChange: true });
  const base = adminBase();
  if (!(await isSameOrigin())) return { status: "error", message: "Request blocked. Please reload the page and try again." };

  const parsed = newPasswordSchema.safeParse({
    currentPassword: str(formData, "currentPassword", 200),
    newPassword: str(formData, "newPassword", 200),
    confirmPassword: str(formData, "confirmPassword", 200),
  });
  if (!parsed.success) {
    const fieldErrors: Partial<Record<PwField, string>> = {};
    for (const i of parsed.error.issues) {
      const k = i.path[0] as PwField;
      if (!fieldErrors[k]) fieldErrors[k] = i.message;
    }
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors };
  }
  const { currentPassword = "", newPassword } = parsed.data;

  try {
    const env = authEnv();
    const account = await getAdminAccount();

    if (!session.mc) {
      const currentOk = account.passwordHash
        ? await verifyHash(currentPassword, account.passwordHash)
        : safeEqual(currentPassword, env.ADMIN_PASSWORD);
      if (!currentOk) return { status: "error", message: "Please fix the highlighted fields.", fieldErrors: { currentPassword: "Current password is not correct." } };
      if (currentPassword === newPassword) return { status: "error", message: "Please fix the highlighted fields.", fieldErrors: { newPassword: "Choose a password different from the current one." } };
    }
    if (safeEqual(newPassword.toLowerCase(), env.ADMIN_USERNAME.toLowerCase())) {
      return { status: "error", message: "Please fix the highlighted fields.", fieldErrors: { newPassword: "The password cannot be the same as the username." } };
    }

    const hash = await hashPassword(newPassword);
    await AdminAccount.updateOne(
      { key: "admin" },
      {
        $set: { passwordHash: hash, passwordChangedAt: new Date(), tempPasswordHash: null, tempPasswordExpiresAt: null },
        $inc: { sessionVersion: 1 }, // ends ALL existing sessions
      },
    );
    await endSession();
  } catch (err) {
    console.error("[admin] change-password error:", err instanceof Error ? err.message : "unknown error");
    return { status: "error", message: "Could not change the password. Please try again." };
  }
  redirect(`${base}/login?changed=1`);
}

/* ------------------------------------------------------------ Blog images */

export type UploadResult = { ok: true; url: string } | { ok: false; error: string };

/** Checks the picture, converts it to a 1200 x 675 WebP and stores it in R2. */
export async function uploadBlogImageAction(formData: FormData): Promise<UploadResult> {
  await requireAdmin();
  if (!(await isSameOrigin())) return { ok: false, error: "Request blocked. Please reload the page and try again." };

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { ok: false, error: "Please choose an image." };
  if (file.size > MAX_UPLOAD_BYTES) return { ok: false, error: "The image must be 4 MB or smaller." };

  let webp: Buffer;
  try {
    // Re-encoding rejects anything that is not a real image and strips camera/GPS data.
    const image = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 50_000_000 });
    const { format } = await image.metadata();
    if (!["jpeg", "png", "webp", "heif", "avif"].includes(format ?? "")) throw new Error("unsupported format");
    webp = await image.rotate().resize(1200, 675, { fit: "cover" }).webp({ quality: 80 }).toBuffer();
  } catch {
    return { ok: false, error: "This file could not be read. Please use a JPG, PNG, WebP or AVIF image." };
  }

  try {
    return { ok: true, url: await uploadBlogImage(webp) };
  } catch (err) {
    console.error("[admin] image upload error:", err instanceof Error ? err.message : "unknown error");
    return { ok: false, error: "Upload failed. Please check the R2 settings and try again." };
  }
}

/* ------------------------------------------------------------- Blog posts */

function revalidateBlog(slugs: string[]) {
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/blog/page/[page]", "page");
  revalidatePath("/blog/[slug]", "page");
  for (const slug of slugs) revalidatePath(`/blog/${slug}`);
  revalidatePath("/sitemap.xml");
}

export async function savePostAction(_prev: FormState<PostField>, formData: FormData): Promise<FormState<PostField>> {
  await requireAdmin();
  const base = adminBase();
  if (!(await isSameOrigin())) return { status: "error", message: "Request blocked. Please reload the page and try again." };

  const raw: Record<string, string> = {};
  for (const f of postFields) raw[f] = str(formData, f, f === "content" ? 200_000 : 2000);

  const parsed = postSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<PostField, string>> = {};
    for (const i of parsed.error.issues) {
      const k = i.path[0] as PostField;
      if (!fieldErrors[k]) fieldErrors[k] = i.message;
    }
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors };
  }
  const data = parsed.data;

  const content = sanitizePostHtml(data.content);
  if (htmlToText(content).length < 20) {
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors: { content: "Please write at least a few sentences." } };
  }
  const publishedAt = fromColomboLocalInput(data.publishedAt);
  if (!publishedAt) return { status: "error", message: "Please fix the highlighted fields.", fieldErrors: { publishedAt: "Please choose a valid date." } };

  const doc = {
    title: data.title,
    slug: data.slug,
    excerpt: data.excerpt,
    content,
    category: data.category,
    status: data.status,
    publishedAt,
    seoTitle: data.seoTitle ?? "",
    seoDescription: data.seoDescription ?? "",
    featuredImage: data.featuredImage,
  };

  let id = data.id || "";
  const slugsToRefresh = [data.slug];
  try {
    await connectDB();
    const clash = await Post.findOne({ slug: data.slug, ...(id ? { _id: op({ $ne: id }) } : {}) }).select("_id").lean();
    if (clash) return { status: "error", message: "Please fix the highlighted fields.", fieldErrors: { slug: "Another post already uses this slug." } };

    if (id) {
      const before = await Post.findByIdAndUpdate(id, { $set: doc }, { runValidators: true }).select("slug").lean<{ slug: string }>();
      if (!before) return { status: "error", message: "This post no longer exists." };
      if (before.slug !== data.slug) slugsToRefresh.push(before.slug);
    } else {
      const created = await Post.create(doc);
      id = created._id.toString();
    }
  } catch (err) {
    console.error("[admin] save post error:", err instanceof Error ? err.message : "unknown error");
    return { status: "error", message: "Could not save the post. Please try again." };
  }

  revalidateBlog(slugsToRefresh);
  redirect(`${base}/posts/${id}/edit?saved=1`);
}

export async function deletePostAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const base = adminBase();
  if (!(await isSameOrigin())) redirect(`${base}?error=1`);

  const id = str(formData, "id", 30);
  if (!/^[a-f0-9]{24}$/.test(id)) redirect(`${base}?error=1`);

  let slug: string | null = null;
  try {
    await connectDB();
    const deleted = await Post.findByIdAndDelete(id).select("slug").lean<{ slug: string }>();
    slug = deleted?.slug ?? null;
  } catch (err) {
    console.error("[admin] delete post error:", err instanceof Error ? err.message : "unknown error");
    redirect(`${base}?error=1`);
  }
  revalidateBlog(slug ? [slug] : []);
  redirect(`${base}?deleted=1`);
}
