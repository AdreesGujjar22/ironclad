// @vitest-environment node
import { mkdtemp, readFile, readdir, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
// @ts-expect-error plain ESM script without types
import * as sync from "../../scripts/sync-blog-sheet.mjs";

const H = sync.EXPECTED_HEADERS.join(",");
const q = (s: string) => `"${s.replace(/"/g, '""')}"`;
const row = (c: string[]) => c.map(q).join(",");
const good = ["1", "Title", "/blogs/my-post", "", "Desc", "", "", "<h2>Hi</h2><p>Body</p>"];
const csv = (...rows: string[][]) => [H, ...rows.map(row)].join("\n");

describe("blog sheet sync", () => {
  it("maps rows, normalizes slugs and falls back meta title", () => {
    const posts = sync.parseSheetCsv(
      csv(good, ["2", "T2", "blog/other", "Meta", "D", "https://x.com/a.png", "alt", "<p>x</p>"], [
        "3", "T3", "bare-slug", "", "D", "/img/a.png", "", "<p>y</p>",
      ]),
    );
    expect(posts.map((p: { slug: string }) => p.slug)).toEqual(["my-post", "other", "bare-slug"]);
    expect(posts[0]).toEqual({
      slug: "my-post",
      title: "Title",
      metaTitle: "Title",
      description: "Desc",
      imageUrl: "",
      imageAlt: "",
      contentHtml: "<h2>Hi</h2><p>Body</p>",
    });
    expect(posts[1].metaTitle).toBe("Meta");
    expect(posts[2].imageUrl).toBe("/img/a.png");
  });

  it("rejects wrong headers", () => {
    expect(() => sync.parseSheetCsv("No,Title\n1,x")).toThrow(/Unexpected sheet headers/);
  });

  it("reports row-specific errors", () => {
    const bad = ["2", "", "Bad Slug", "", "", "http://x.com/a.png", "", ""];
    try {
      sync.parseSheetCsv(csv(good, bad));
      throw new Error("should fail");
    } catch (e) {
      const m = (e as Error).message;
      expect(m).toMatch(/Row 3: H1 Title is required/);
      expect(m).toMatch(/Row 3: .*slug/);
      expect(m).toMatch(/Row 3: .*image URL/);
      expect(m).toMatch(/Row 3: Meta Description is required/);
      expect(m).toMatch(/Row 3: Content/);
      expect(m).not.toMatch(/Row 2/);
    }
  });

  it("rejects duplicate slugs and zero posts", () => {
    expect(() => sync.parseSheetCsv(csv(good, ["2", "T", "/blog/my-post", "", "D", "", "", "<p>x</p>"]))).toThrow(
      /duplicate slug/,
    );
    expect(() => sync.parseSheetCsv(H)).toThrow(/zero posts/);
  });

  it("sanitizes dangerous HTML but keeps structure", () => {
    const html = sync.sanitizeContent(
      `<h2 id="a" onclick="x()">T</h2><script>alert(1)</script><iframe src="https://e.com"></iframe>` +
        `<p style="x">a <a href="javascript:alert(1)">bad</a> <a href="https://ok.com" target="_blank">ok</a></p>` +
        `<img src="data:text/html;base64,AA" alt="n"><img src="https://i.com/a.png" alt="y"><ul><li>1</li></ul>`,
    );
    expect(html).not.toMatch(/script|iframe|onclick|javascript:|data:|style=/i);
    expect(html).toContain('<h2 id="a">T</h2>');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain("<ul><li>1</li></ul>");
    expect(html).toContain('src="https://i.com/a.png"');
  });

  it("builds URLs with optional gid", () => {
    expect(sync.buildCsvUrl("abc", undefined)).toBe(
      "https://docs.google.com/spreadsheets/d/abc/export?format=csv",
    );
    expect(sync.buildCsvUrl("abc", "42")).toContain("gid=42");
    expect(() => sync.buildCsvUrl("abc", "x;y")).toThrow(/numeric/);
  });

  const res = (body: string, init: { ok?: boolean; status?: number; type?: string } = {}) =>
    async () => ({
      ok: init.ok ?? true,
      status: init.status ?? 200,
      statusText: "",
      headers: new Headers({ "content-type": init.type ?? "text/csv" }),
      text: async () => body,
    });

  it("writes atomically and leaves no temp files", async () => {
    const dir = await mkdtemp(path.join(os.tmpdir(), "blog-"));
    const out = path.join(dir, "nested", "blog-posts.json");
    await sync.syncBlogSheet({ outPath: out, fetchImpl: res(csv(good)) });
    expect(JSON.parse(await readFile(out, "utf8"))).toHaveLength(1);
    expect(await readdir(path.dirname(out))).toEqual(["blog-posts.json"]);
  });

  it("does not overwrite existing data on failure", async () => {
    const dir = await mkdtemp(path.join(os.tmpdir(), "blog-"));
    const out = path.join(dir, "blog-posts.json");
    await writeFile(out, "[1]");
    await expect(sync.syncBlogSheet({ outPath: out, fetchImpl: res(H) })).rejects.toThrow(/zero posts/);
    await expect(
      sync.syncBlogSheet({ outPath: out, fetchImpl: res("<html></html>", { type: "text/html" }) }),
    ).rejects.toThrow(/HTML/);
    await expect(
      sync.syncBlogSheet({ outPath: out, fetchImpl: res("", { ok: false, status: 403 }) }),
    ).rejects.toThrow(/HTTP 403/);
    expect(await readFile(out, "utf8")).toBe("[1]");
  });
});
