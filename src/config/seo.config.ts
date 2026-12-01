import { publicSocialLinks } from "./social.config";
import { siteConfig } from "./site.config";

export interface SeoConfig {
  siteName: string;
  defaultTitle: string;
  defaultDescription: string;
  siteUrl: string;
  defaultImage: string;
  twitterHandle?: string;
  author: string;
  language: string;
  locale: string;
  keywords: string[];
}

export const seoConfig: SeoConfig = {
  siteName: siteConfig.name,
  defaultTitle: siteConfig.title,
  defaultDescription: siteConfig.description,
  siteUrl: siteConfig.url,
  defaultImage: siteConfig.defaultImage,
  twitterHandle: "jhoselinquispe",
  author: siteConfig.author,
  language: siteConfig.language,
  locale: siteConfig.locale,
  keywords: [
    "Jhoselin Quispe Luque",
    "Jhoselin Quispe",
    "Ingenieria Industrial",
    "Universidad Continental Cusco",
    "mejora de procesos",
    "analisis de datos",
    "gestion de calidad",
    "mejora continua",
    "Lean Manufacturing",
    "Six Sigma",
    "Industria 4.0",
    "inteligencia artificial industrial",
    "automatizacion de procesos",
    "portfolio academico",
    "estudiante ingenieria",
    "Cusco Peru",
  ],
};

export interface PageSeoOptions {
  title?: string;
  description?: string;
  image?: string;
  type?: "website" | "article";
}

export function generatePageSeo(
  path: string,
  options: PageSeoOptions = {}
): {
  title: string;
  description: string;
  canonical: string;
  image: string;
  type: "website" | "article";
} {
  const {
    title = seoConfig.defaultTitle,
    description = seoConfig.defaultDescription,
    image = seoConfig.defaultImage,
    type = "website",
  } = options;

  const fullTitle = title === seoConfig.defaultTitle ? title : `${title} | ${seoConfig.siteName}`;
  const canonical = `${seoConfig.siteUrl}${path}`;
  const fullImage = image.startsWith("http") ? image : `${seoConfig.siteUrl}${image}`;

  return {
    title: fullTitle,
    description,
    canonical,
    image: fullImage,
    type,
  };
}

export function generatePersonSchema() {
  const image = seoConfig.defaultImage.startsWith("http")
    ? seoConfig.defaultImage
    : `${seoConfig.siteUrl}${seoConfig.defaultImage}`;

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${seoConfig.siteUrl}/#person`,
    name: seoConfig.author,
    url: seoConfig.siteUrl,
    image: {
      "@type": "ImageObject",
      url: image,
      width: 1200,
      height: 630,
    },
    jobTitle: "Estudiante de Ingeniería Industrial",
    description:
      "Estudiante de Ingeniería Industrial en la Universidad Continental - Cusco, enfocada en mejora de procesos y análisis de datos",
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Universidad Continental",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cusco",
        addressCountry: "PE",
      },
    },
    knowsAbout: [
      "Mejora de procesos",
      "Analisis de datos",
      "Gestion de calidad",
      "Industria 4.0",
      "Inteligencia Artificial",
    ],
    sameAs: publicSocialLinks.map((link) => link.href),
  };
}

export function generateWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${seoConfig.siteUrl}/#website`,
    name: seoConfig.siteName,
    url: seoConfig.siteUrl,
    description: seoConfig.defaultDescription,
    inLanguage: seoConfig.language,
    publisher: {
      "@type": "Person",
      "@id": `${seoConfig.siteUrl}/#person`,
      name: seoConfig.author,
    },
  };
}

export function generateArticleSchema(options: {
  title: string;
  description: string;
  url: string;
  image?: string;
  publishedAt: string;
  modifiedAt?: string;
}) {
  const imageUrl = options.image?.startsWith("http")
    ? options.image
    : `${seoConfig.siteUrl}${options.image ?? seoConfig.defaultImage}`;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${options.url}#article`,
    headline: options.title,
    description: options.description,
    url: options.url,
    image: {
      "@type": "ImageObject",
      url: imageUrl,
      width: 1200,
      height: 630,
    },
    datePublished: options.publishedAt,
    dateModified: options.modifiedAt ?? options.publishedAt,
    author: {
      "@type": "Person",
      "@id": `${seoConfig.siteUrl}/#person`,
      name: seoConfig.author,
      url: seoConfig.siteUrl,
    },
    publisher: {
      "@type": "Person",
      "@id": `${seoConfig.siteUrl}/#person`,
      name: seoConfig.author,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": options.url,
    },
    inLanguage: seoConfig.language,
  };
}
