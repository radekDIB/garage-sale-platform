import type { MetadataRoute } from "next";

// Decision D12, anti-crawling layer 2 of 3: robots.txt disallow-all.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
