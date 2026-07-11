import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "Andreas Mardohar Kristianto — Portfolio", short_name: "Andre", description: "Digital work, experiments, and thoughts by Andreas Mardohar Kristianto.", start_url: "/portofolio", display: "standalone", background_color: "#f5f3ed", theme_color: "#f5f3ed" };
}
