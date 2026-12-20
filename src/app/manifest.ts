import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kedai Kopi Senja",
    short_name: "KopiSenja",
    description:
      "Microsite resmi Kedai Kopi Senja Yogyakarta — pesan kopi susu gula aren via WhatsApp, GoFood, ShopeeFood, dan cek lokasi.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf6f0",
    theme_color: "#92400e",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-192x192.svg",
        sizes: "192x192",
        type: "image/svg+xml",
      },
      {
        src: "/icon-512x512.svg",
        sizes: "512x512",
        type: "image/svg+xml",
      },
    ],
  };
}
