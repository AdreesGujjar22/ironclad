import { createServerFn } from "@tanstack/react-start";
import { BLOG_SANITIZE_OPTIONS } from "./blog-sanitize";
import { getBlogPosts } from "./blog";

/**
 * Returns the article HTML re-sanitized at runtime. sanitize-html depends on postcss/Node APIs and
 * is not browser-safe, so it is imported dynamically inside the server handler only; client-side
 * navigation reaches it through this server function, so the browser never bundles it.
 */
export const getSanitizedBlogHtml = createServerFn({ method: "GET" })
  .inputValidator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const post = getBlogPosts().find((p) => p.slug === slug);
    if (!post) return "";
    const { default: sanitizeHtml } = await import("sanitize-html");
    return sanitizeHtml(post.contentHtml, BLOG_SANITIZE_OPTIONS);
  });
