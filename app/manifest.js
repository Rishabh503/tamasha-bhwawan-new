import { siteConfig } from "../data/metaData";

export default function manifest() {
  return {
    name: siteConfig.siteName,
    short_name: siteConfig.siteName,
    description: siteConfig.description,
    start_url: "/",
    display: "browser",
    background_color: "#160305",
    theme_color: "#1c0406",
    icons: [
      { src: "/images/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/images/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
