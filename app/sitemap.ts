
import type { MetadataRoute } from "next";
import { courses } from "../data/courses";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://pragyaedu.in";

  const staticPages = [
    "",
    "/about",
    "/programmes",
    "/certifications",
    "/contact",
    "/events",
    "/gallery",
    "/insights",
    "/projects",
    "/skilllab",
    "/testimonials",
  ];

  const mainPages = staticPages.map((page) => ({
    url: `${baseUrl}${page}`,
  }));

  const programmePages = courses.map((_, index) => ({
    url: `${baseUrl}/programmes/${index + 1}`,
  }));

  return [...mainPages, ...programmePages];
}
