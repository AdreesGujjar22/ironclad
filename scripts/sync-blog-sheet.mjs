#!/usr/bin/env node
// Build-time sync: Google Sheets (published CSV export) -> src/data/blog-posts.json
import { parse } from "csv-parse/sync";
import sanitizeHtml from "sanitize-html";
import { mkdir, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const SHEET_ID = "1O5YBbytz43mA2brUsniBlai0_uC_Lk3L06y7eJ4kmts";

export const EXPECTED_HEADERS = [
  "No",
  "H1 Title",
  "Slug (URL)",
  "Meta Title",
  "Meta Description",
  "Image URL",
  "Image Alt Text",
  "Content (HTML)",
];

const here = path.dirname(fileURLToPath(import.meta.url));
export const DEFAULT_OUT = path.resolve(here, "../src/data/blog-posts.json");

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function buildCsvUrl(sheetId = SHEET_ID, gid = process.env.BLOG_SHEET_GID) {
  const url = new URL(`https://docs.google.com/spreadsheets/d/${sheetId}/export`);
  url.searchParams.set("format", "csv");
  if (gid !== undefined && gid !== "") {
    if (!/^\d+$/.test(gid)) throw new Error(`BLOG_SHEET_GID must be numeric, got "${gid}"`);
    url.searchParams.set("gid", gid);
  }
  // Without gid, Google exports the first sheet.
  return url.toString();
}

/** Accepts "slug", "/slug", "blog/slug", "/blog/slug/", "/blogs/slug". Returns bare slug. */
export function normalizeSlug(raw) {
  let s = String(raw ?? "").trim();
  if (!s) throw new Error("slug is empty");
  if (/^[a-z][a-z0-9+.-]*:/i.test(s) || s.startsWith("//")) {
    throw new Error(`slug "${raw}" must be a path, not a full URL`);
  }
  if (/[?#\s]/.test(s)) throw new Error(`slug "${raw}" must not contain spaces, "?" or "#"`);
  s = s.replace(/^\/+/, "").replace(/\/+$/, "");
  s = s.replace(/^blogs?\//, "");
  if (!SLUG_RE.test(s)) {
    throw new Error(
      `slug "${raw}" is invalid; use lowercase letters, digits and single hyphens (optionally prefixed with /blog/ or /blogs/)`,
    );
  }
  return s;
}

/** Optional. Allows https:// URLs or root-relative paths. */
export function validateImageUrl(raw) {
  const s = String(raw ?? "").trim();
  if (!s) return "";
  if (/\s/.test(s)) throw new Error(`image URL "${raw}" must not contain whitespace`);
  if (s.startsWith("/") && !s.startsWith("//") && !s.includes("\\")) return s;
  let u;
  try {
    u = new URL(s);
  } catch {
    throw new Error(`image URL "${raw}" is not a valid https:// URL or root-relative path`);
  }
  if (u.protocol !== "https:") {
    throw new Error(`image URL "${raw}" must use https:// (or be a root-relative path)`);
  }
  return u.toString();
}

const SANITIZE_OPTIONS = {
  allowedTags: [
    "h2", "h3", "h4", "h5", "h6",
    "p", "br", "hr", "div", "span",
    "strong", "b", "em", "i", "u", "s", "mark", "small", "sub", "sup", "code", "pre",
    "blockquote", "q", "cite",
    "ul", "ol", "li", "dl", "dt", "dd",
    "a", "img", "figure", "figcaption",
    "table", "thead", "tbody", "tfoot", "tr", "th", "td", "caption",
    "details", "summary",
  ],
  allowedAttributes: {
    a: ["href", "title", "target", "rel"],
    img: ["src", "alt", "title", "width", "height", "loading"],
    th: ["colspan", "rowspan", "scope"],
    td: ["colspan", "rowspan"],
    "h2": ["id"], "h3": ["id"], "h4": ["id"], "h5": ["id"], "h6": ["id"],
  },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedSchemesByTag: { img: ["http", "https"] },
  allowProtocolRelative: false,
  disallowedTagsMode: "discard",
  transformTags: {
    a: (tagName, attribs) => {
      const out = { ...attribs };
      if (out.target === "_blank") out.rel = "noopener noreferrer";
      else delete out.target;
      return { tagName, attribs: out };
    },
    img: (tagName, attribs) => ({
      tagName,
      attribs: { loading: "lazy", ...attribs },
    }),
  },
};

export function sanitizeContent(html) {
  return sanitizeHtml(html, SANITIZE_OPTIONS).trim();
}

/** Parse CSV text into validated posts. Throws one Error listing all row problems. */
export function parseSheetCsv(csvText) {
  let records;
  try {
    records = parse(csvText, {
      bom: true,
      relax_column_count: true,
      skip_empty_lines: true,
    });
  } catch (err) {
    throw new Error(`Could not parse CSV: ${err.message}`);
  }
  if (records.length === 0) throw new Error("Sheet CSV is empty");

  const headers = records[0].map((h) => h.trim());
  const headerOk =
    headers.length === EXPECTED_HEADERS.length &&
    EXPECTED_HEADERS.every((h, i) => headers[i] === h);
  if (!headerOk) {
    throw new Error(
      `Unexpected sheet headers.\n  expected: ${EXPECTED_HEADERS.join(" | ")}\n  received: ${headers.join(" | ")}`,
    );
  }

  const posts = [];
  const errors = [];
  const seen = new Map();

  records.slice(1).forEach((cells, idx) => {
    const rowNum = idx + 2; // header is row 1
    if (cells.every((c) => c.trim() === "")) return;
    if (cells.length !== EXPECTED_HEADERS.length) {
      errors.push(`Row ${rowNum}: expected ${EXPECTED_HEADERS.length} columns, found ${cells.length}`);
      return;
    }
    const [, title, slugRaw, metaTitle, description, imageRaw, imageAlt, content] = cells.map((c) => c);
    const rowErrors = [];

    if (!title.trim()) rowErrors.push("H1 Title is required");
    if (!description.trim()) rowErrors.push("Meta Description is required");
    if (!content.trim()) rowErrors.push("Content (HTML) is required");

    let slug = "";
    try {
      slug = normalizeSlug(slugRaw);
    } catch (e) {
      rowErrors.push(e.message);
    }
    let imageUrl = "";
    try {
      imageUrl = validateImageUrl(imageRaw);
    } catch (e) {
      rowErrors.push(e.message);
    }

    let contentHtml = "";
    if (content.trim()) {
      contentHtml = sanitizeContent(content);
      if (!contentHtml) rowErrors.push("Content (HTML) is empty after sanitizing");
    }

    if (slug) {
      if (seen.has(slug)) rowErrors.push(`duplicate slug "${slug}" (also row ${seen.get(slug)})`);
      else seen.set(slug, rowNum);
    }

    if (rowErrors.length) {
      rowErrors.forEach((m) => errors.push(`Row ${rowNum}: ${m}`));
      return;
    }

    posts.push({
      slug,
      title: title.trim(),
      metaTitle: metaTitle.trim() || title.trim(),
      description: description.trim(),
      imageUrl,
      imageAlt: imageUrl ? imageAlt.trim() : imageAlt.trim(),
      contentHtml,
    });
  });

  if (errors.length) throw new Error(`Invalid blog sheet:\n  ${errors.join("\n  ")}`);
  if (posts.length === 0) {
    throw new Error("Sheet contains zero posts; refusing to overwrite existing blog data");
  }
  return posts;
}

export async function fetchCsv(url, fetchImpl = globalThis.fetch) {
  let res;
  try {
    res = await fetchImpl(url, { redirect: "follow" });
  } catch (err) {
    throw new Error(`Failed to fetch blog sheet: ${err.message}`);
  }
  if (!res.ok) {
    throw new Error(
      `Failed to fetch blog sheet: HTTP ${res.status} ${res.statusText || ""}. Is the sheet shared as "anyone with the link can view"?`,
    );
  }
  const type = res.headers?.get?.("content-type") ?? "";
  const text = await res.text();
  if (/text\/html/i.test(type) || /^\s*<(!doctype|html)/i.test(text)) {
    throw new Error(
      "Blog sheet returned HTML instead of CSV (sheet is probably private or the GID is wrong)",
    );
  }
  return text;
}

export async function writeJsonAtomic(outPath, data) {
  await mkdir(path.dirname(outPath), { recursive: true });
  const tmp = `${outPath}.${process.pid}.${Date.now()}.tmp`;
  try {
    await writeFile(tmp, `${JSON.stringify(data, null, 2)}\n`, "utf8");
    await rename(tmp, outPath);
  } catch (err) {
    await rm(tmp, { force: true });
    throw err;
  }
}

export async function syncBlogSheet({
  sheetId = SHEET_ID,
  gid = process.env.BLOG_SHEET_GID,
  outPath = DEFAULT_OUT,
  fetchImpl = globalThis.fetch,
} = {}) {
  const csv = await fetchCsv(buildCsvUrl(sheetId, gid), fetchImpl);
  const posts = parseSheetCsv(csv);
  await writeJsonAtomic(outPath, posts);
  return posts;
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  syncBlogSheet()
    .then((posts) => console.log(`Synced ${posts.length} blog posts to ${path.relative(process.cwd(), DEFAULT_OUT)}`))
    .catch((err) => {
      console.error(`[sync-blog-sheet] ${err.message}`);
      process.exit(1);
    });
}
