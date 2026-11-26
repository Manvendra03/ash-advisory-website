import type { Metadata } from "next";

import { SEO_CONFIG } from "@/constants/seo";
import type { PageSeo } from "@/types";

import { stripPlaceholderBrackets } from "./format";

export const BASE_URL = stripPlaceholderBrackets(SEO_CONFIG.baseUrl);

export function absoluteUrl(path: string): string {
  return new URL(path, BASE_URL).toString();
}

export function buildMetadata({ title, description, path }: PageSeo & { path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...SEO_CONFIG.openGraph,
      title: SEO_CONFIG.titleTemplate.replace("%s", title),
      description,
      url: path,
    },
  };
}
