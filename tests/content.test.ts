import { describe, it, expect } from "vitest";
import { articles } from "../content/articles";
import { countries } from "../content/countries";
import { tools } from "../content/tools";
import { contentPages } from "../content/pages";

const unique = (a: string[]) => new Set(a).size === a.length;

describe("content integrity", () => {
  it("has 15 unique articles with sane meta descriptions", () => {
    expect(articles).toHaveLength(15);
    expect(unique(articles.map((a) => a.slug))).toBe(true);
    expect(unique(articles.map((a) => a.title))).toBe(true);
    for (const a of articles) { expect(a.description.length).toBeGreaterThanOrEqual(90); expect(a.description.length).toBeLessThanOrEqual(175); }
  });
  it("has distinct country pages", () => {
    expect(countries).toHaveLength(11);
    expect(unique(countries.map((c) => c.overview))).toBe(true);
    expect(unique(countries.map((c) => c.example))).toBe(true);
  });
  it("has unique tool and page slugs and no payment pages", () => {
    expect(tools).toHaveLength(17);
    expect(unique(tools.map((t) => t.slug))).toBe(true);
    expect(unique(contentPages.map((p) => p.slug))).toBe(true);
    expect(contentPages.some((p) => /refund|stripe/i.test(p.slug))).toBe(false);
  });
});
