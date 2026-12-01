import rawPosts from "@/data/blog-posts.json";

/** Shape written by the sync script; the optional fields come from the legacy article. */
export type BlogPost = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
  contentHtml: string;
  publishedAt?: string;
  updatedAt?: string;
  faqs?: { question: string; answer: string }[];
};

export const DEFAULT_BLOG_IMAGE = "/og-image.jpg";

export const blogPosts: BlogPost[] = (rawPosts as Partial<BlogPost>[]).filter(
  (post): post is BlogPost => Boolean(post && post.slug && post.title && typeof post.contentHtml === "string"),
).map((post) => ({ ...post, metaTitle: post.metaTitle || post.title, description: post.description ?? "" }));

export const BLOG_PAGE_SIZE = 6;

export function getBlogPosts() {
  return [...blogPosts].sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}

export function blogPageCount() {
  return Math.max(1, Math.ceil(blogPosts.length / BLOG_PAGE_SIZE));
}

/** Only http(s) URLs and site-relative paths are accepted; anything else falls back to the site image. */
export function blogImage(post: Pick<BlogPost, "imageUrl" | "imageAlt" | "title">) {
  const url = post.imageUrl?.trim() ?? "";
  const custom = /^https?:\/\//i.test(url) || (url.startsWith("/") && !url.startsWith("//"));
  return {
    src: custom ? url : DEFAULT_BLOG_IMAGE,
    alt: post.imageAlt?.trim() || post.title,
    isCustom: custom,
  };
}
