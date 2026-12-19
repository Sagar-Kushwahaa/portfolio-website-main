import { readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";
import { discoveryFiles } from "./metadata.mjs";

await build();

const rendererDir = resolve("dist/.renderer");
try {
  await build({
    publicDir: false,
    build: {
      ssr: "src/entry-server.jsx",
      outDir: rendererDir,
      rollupOptions: { output: { entryFileNames: "render.mjs" } },
    },
  });

  const { render } = await import(pathToFileURL(resolve(rendererDir, "render.mjs")).href);
  const index = resolve("dist/index.html");
  const template = await readFile(index, "utf8");
  const placeholder = '<div id="root"></div>';
  if (!template.includes(placeholder)) throw new Error("The prerender root is missing from the HTML template.");

  const page = template.replace(placeholder, () => `<div id="root">${render()}</div>`);
  await writeFile(index, page);
  await Promise.all(Object.entries(discoveryFiles).map(([filename, content]) =>
    writeFile(resolve("dist", filename), content),
  ));
} finally {
  await rm(rendererDir, { force: true, recursive: true });
}
