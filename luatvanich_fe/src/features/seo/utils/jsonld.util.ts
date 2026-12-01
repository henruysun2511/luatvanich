export interface BreadcrumbItemInput {
  name: string;
  url: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItemInput[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildArticleJsonLd(params: {
  title: string;
  description?: string;
  url: string;
  imageUrl?: string;
  publishedAt?: string;
  updatedAt?: string;
  authorName?: string;
  publisherName: string;
  publisherLogoUrl: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.title,
    ...(params.description ? { description: params.description } : {}),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": params.url,
    },
    ...(params.imageUrl ? { image: [params.imageUrl] } : {}),
    ...(params.publishedAt ? { datePublished: params.publishedAt } : {}),
    ...(params.updatedAt || params.publishedAt
      ? { dateModified: params.updatedAt || params.publishedAt }
      : {}),
    author: {
      "@type": params.authorName ? "Person" : "Organization",
      name: params.authorName || params.publisherName,
    },
    publisher: {
      "@type": "Organization",
      name: params.publisherName,
      logo: {
        "@type": "ImageObject",
        url: params.publisherLogoUrl,
      },
    },
  };
}

export function buildPersonJsonLd(params: {
  name: string;
  jobTitle?: string;
  description?: string;
  url: string;
  imageUrl?: string;
  worksForName: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: params.name,
    ...(params.jobTitle ? { jobTitle: params.jobTitle } : {}),
    ...(params.description ? { description: params.description } : {}),
    url: params.url,
    ...(params.imageUrl ? { image: params.imageUrl } : {}),
    worksFor: {
      "@type": "LegalService",
      name: params.worksForName,
    },
  };
}

export function buildServiceJsonLd(params: {
  name: string;
  description?: string;
  url: string;
  providerName: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    ...(params.description ? { description: params.description } : {}),
    url: params.url,
    provider: {
      "@type": "LegalService",
      name: params.providerName,
    },
  };
}
