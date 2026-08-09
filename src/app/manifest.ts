import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Edigence Labs — Software Solutions for Modern Businesses",
    short_name: "Edigence Labs",
    description: "Custom software engineering, web applications, M-Pesa e-commerce, and business automation in Kenya.",
    start_url: "/",
    display: "standalone",
    background_color: "#080b11",
    theme_color: "#00f5d4",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
