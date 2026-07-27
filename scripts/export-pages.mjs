import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const clientDir = resolve(root, "dist", "client");
const outputDir = resolve(root, "dist-pages");
const workerUrl = pathToFileURL(resolve(root, "dist", "server", "index.js"));
workerUrl.searchParams.set("static-export", Date.now().toString());

const { default: worker } = await import(workerUrl.href);
const siteUrl =
  process.env.SITE_URL ??
  "https://trinova-remont.bichugan.chatgpt.site";

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });
await cp(clientDir, outputDir, { recursive: true });

const env = {
  ASSETS: {
    fetch: async () => new Response("Not found", { status: 404 }),
  },
};

const context = {
  waitUntil() {},
  passThroughOnException() {},
};

async function exportRoute(pathname, filename) {
  const response = await worker.fetch(
    new Request(new URL(pathname, siteUrl), {
      headers: { accept: "text/html" },
    }),
    env,
    context,
  );

  if (!response.ok) {
    throw new Error(`Failed to export ${pathname}: ${response.status}`);
  }

  await writeFile(
    resolve(outputDir, filename),
    await response.text(),
    "utf8",
  );
}

await exportRoute("/", "index.html");
await exportRoute("/robots.txt", "robots.txt");
await exportRoute("/sitemap.xml", "sitemap.xml");

console.log(`Cloudflare Pages static bundle: ${outputDir}`);
