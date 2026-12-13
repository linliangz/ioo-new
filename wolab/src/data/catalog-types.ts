export type CatalogSection = "platforms" | "customized";

export type CatalogTagGroup = "platform" | "object" | "motion" | "parts";

export type CatalogTags = Record<CatalogTagGroup, string[]>;

export type CatalogSpec = {
  label: string;
  value: string;
};

export type CatalogImage = {
  file: string;
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type CatalogProduct = {
  id: string;
  slug: string;
  model: string;
  name: string;
  description: string;
  section: CatalogSection;
  tags: CatalogTags;
  specs: CatalogSpec[];
  images: CatalogImage[];
};
