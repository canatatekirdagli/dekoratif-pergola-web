import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/logo.png`;

type BuildPageMetaInput = {
  title: string;
  description: string;
  path: string;
  /** When true, title is used as-is (already includes brand). */
  absoluteTitle?: boolean;
  /** Absolute or site-relative path for OG/Twitter image. */
  image?: string;
  imageAlt?: string;
};

export function buildPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  image,
  imageAlt = "Dekoratif Pergola logo",
}: BuildPageMetaInput): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const displayTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const imageUrl = image
    ? image.startsWith("http")
      ? image
      : `${SITE_URL}${image}`
    : DEFAULT_OG_IMAGE;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path === "/" ? "/" : path,
      languages: {
        "tr-TR": path === "/" ? "/" : path,
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "tr_TR",
      title: displayTitle,
      description,
      url,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: displayTitle,
      description,
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}
