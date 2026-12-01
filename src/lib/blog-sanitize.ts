import type { IOptions } from "sanitize-html";

/**
 * Allowlist for blog article HTML. Kept free of any sanitize-html runtime import so it is safe to
 * import anywhere (sync script, server code). Runtime sanitizing happens server-side only, see
 * `src/lib/blog-html.ts`.
 */
export const BLOG_SANITIZE_OPTIONS: IOptions = {
  allowedTags: [
    "h2", "h3", "h4", "p", "br", "hr", "ul", "ol", "li", "strong", "b", "em", "i", "u", "blockquote",
    "a", "img", "figure", "figcaption", "table", "thead", "tbody", "tr", "th", "td", "code", "pre",
  ],
  allowedAttributes: {
    a: ["href", "title", "target", "rel"],
    img: ["src", "alt", "title", "width", "height", "loading"],
    th: ["colspan", "rowspan"],
    td: ["colspan", "rowspan"],
  },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedSchemesByTag: { img: ["http", "https"] },
  allowProtocolRelative: false,
  disallowedTagsMode: "discard",
  transformTags: {
    a: (tagName, attribs) => {
      const attributes = { ...attribs };
      if (attributes.target === "_blank") attributes.rel = "noopener noreferrer";
      else delete attributes.target;
      return { tagName, attribs: attributes };
    },
    img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, loading: "lazy" } }),
  },
};
