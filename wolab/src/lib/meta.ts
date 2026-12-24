export const SITE_URL = "https://wolab.com";
export const SITE_NAME = "WOLAB";
export const OG_IMAGE = `${SITE_URL}/og.png?v=platforms`;

export function pageMeta(input: {
  title: string;
  description: string;
  path: string;
  /** Set false for a page that should stay out of search results. */
  index?: boolean;
}) {
  const url = `${SITE_URL}${input.path}`;
  return {
    meta: [
      { title: input.title },
      { name: "description", content: input.description },
      ...(input.index === false ? [{ name: "robots", content: "noindex" }] : []),
      { property: "og:title", content: input.title },
      { property: "og:description", content: input.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: input.title },
      { name: "twitter:description", content: input.description },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
