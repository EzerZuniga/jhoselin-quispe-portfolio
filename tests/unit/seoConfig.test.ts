import { describe, expect, it } from "vitest";
import {
  generateArticleSchema,
  generatePageSeo,
  generatePersonSchema,
  generateWebsiteSchema,
  seoConfig,
} from "@config/seo.config";

describe("seo config", () => {
  it("generates canonical URLs and absolute images", () => {
    const seo = generatePageSeo("/projects", {
      title: "Proyectos",
      description: "Listado de proyectos",
      image: "/images/projects/propuesta.png",
    });

    expect(seo.title).toBe(`Proyectos | ${seoConfig.siteName}`);
    expect(seo.canonical).toBe(`${seoConfig.siteUrl}/projects`);
    expect(seo.image).toBe(`${seoConfig.siteUrl}/images/projects/propuesta.png`);
  });

  it("keeps absolute image URLs unchanged", () => {
    const seo = generatePageSeo("/blog", {
      image: "https://cdn.example.com/og.png",
    });

    expect(seo.image).toBe("https://cdn.example.com/og.png");
  });

  it("generates website schema without declaring unavailable search", () => {
    const schema = generateWebsiteSchema();

    expect(schema["@type"]).toBe("WebSite");
    expect(schema).not.toHaveProperty("potentialAction");
  });

  it("generates person schema with public profiles", () => {
    const schema = generatePersonSchema();

    expect(schema["@type"]).toBe("Person");
    expect(schema.sameAs.length).toBeGreaterThan(0);
    expect(schema.sameAs.every((url) => url.startsWith("https://"))).toBe(true);
  });

  it("generates article schema with stable dates", () => {
    const schema = generateArticleSchema({
      title: "Articulo",
      description: "Descripcion",
      url: `${seoConfig.siteUrl}/blog/articulo`,
      publishedAt: "2024-01-01T00:00:00.000Z",
    });

    expect(schema["@type"]).toBe("Article");
    expect(schema.dateModified).toBe("2024-01-01T00:00:00.000Z");
  });
});
