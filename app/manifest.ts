export const dynamic = "force-static";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shilpan Wire & Cable",
    short_name: "Shilpan",
    description: "Insulated copper winding wire manufacturer in Dahegam, Gandhinagar, Gujarat.",
    start_url: "/",
    display: "standalone",
    background_color: "#0e1a3a",
    theme_color: "#0e1a3a",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
