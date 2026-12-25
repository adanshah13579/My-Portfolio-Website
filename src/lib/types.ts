export type Img = { src: string; sm: string; w: number; h: number };

export type Category = "web" | "mobile" | "admin" | "marketplace";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: Category;
  kind: string;
  status: string;
  stack: string[];
  summary: string;
  features: string[];
  overview: string[];
  cover?: Img | null;
  gallery: Img[];
  video?: string;
  link?: string;
  linkLabel?: string;
  figmaUrl?: string;
};
