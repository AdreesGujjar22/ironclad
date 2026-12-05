import { createFileRoute } from "@tanstack/react-router";
import { BlogListing } from "@/components/pages/BlogListing";
import { pageHead } from "@/lib/seo";
import { pageMeta } from "@/lib/seo-meta";

export const Route = createFileRoute("/blog/")({
  staticData: { sitemap: true },
  head: () => pageHead({
    title: pageMeta.blog.title,
    description: pageMeta.blog.description,
    path: "/blog",
    crumbs: [{ name: "Blogs", path: "/blog" }],
  }),
  component: () => <BlogListing page={1} />,
});
