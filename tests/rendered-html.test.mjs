import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(new URL(pathname, "https://trinova.example"), {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the TRINOVA landing page and production metadata", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>TRINOVA — комплексный ремонт квартир/);
  assert.match(html, /От white box/);
  assert.match(html, /Полный цикл ремонта/);
  assert.match(html, /Одна команда/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /Оставить заявку/);
  assert.doesNotMatch(html, /WhatsApp|wa\.me|tel:\+79093791214|\+7 909 379-12-14/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/i);
});

test("keeps required public assets in the production bundle", async () => {
  await Promise.all([
    access(new URL("../dist/client/og.png", import.meta.url)),
    access(new URL("../dist/client/favicon.svg", import.meta.url)),
    access(new URL("../dist/client/logo-trinova.svg", import.meta.url)),
    access(new URL("../dist/client/images/cycle-stage-02-floor-v3.webp", import.meta.url)),
    access(new URL("../dist/client/images/cycle-stage-03-walls-v3.webp", import.meta.url)),
    access(new URL("../dist/client/images/cycle-stage-05-plumbing-v3.webp", import.meta.url)),
    access(new URL("../dist/client/images/cycle-stage-07-storage-v3.webp", import.meta.url)),
    access(new URL("../dist/client/images/cycle-stage-08-appliances-v3.webp", import.meta.url)),
  ]);
});
