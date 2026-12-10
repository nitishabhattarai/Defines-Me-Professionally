import type { MetadataRoute } from "next";
import { profile, seo } from "@/lib/content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: seo.title,
    short_name: profile.name,
    description: seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fbfaf7",
    theme_color: "#fbfaf7",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
