import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { head } from "./scripts/metadata.mjs";

export default defineConfig({
  appType: "mpa",
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "portfolio-metadata",
      transformIndexHtml(html) {
        return html.replace("<!-- portfolio metadata -->", () => head.join("\n    "));
      },
    },
  ],
});
