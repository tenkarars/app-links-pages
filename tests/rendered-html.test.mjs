import assert from "node:assert/strict";
import test from "node:test";

async function loadWorker() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  return (await import(workerUrl.href)).default;
}

const env = {
  ASSETS: {
    fetch: async () => new Response("Not found", { status: 404 }),
  },
};

const context = {
  waitUntil() {},
  passThroughOnException() {},
};

async function fetchPath(path, init) {
  const worker = await loadWorker();
  return worker.fetch(new Request(`https://links.example${path}`, init), env, context);
}

test("serves AASA without redirect and with JSON content type", async () => {
  const response = await fetchPath(
    "/.well-known/apple-app-site-association",
  );

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^application\/json\b/i);

  const body = await response.json();
  assert.deepEqual(body.applinks.details, [
    {
      appIDs: ["92JTKBLC22.com.ryosakamoto.OfflineJapanMap"],
      components: [
        { "/": "/open/offline-map" },
        { "/": "/open/offline-map/*" },
      ],
    },
  ]);
  assert.doesNotMatch(JSON.stringify(body), /latitude|longitude|coordinate/i);
});

test("supports AASA HEAD requests", async () => {
  const response = await fetchPath(
    "/.well-known/apple-app-site-association",
    { method: "HEAD" },
  );

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^application\/json\b/i);
  assert.equal(await response.text(), "");
});

test("renders only the active app on the landing page", async () => {
  const response = await fetchPath("/");
  assert.equal(response.status, 200);
  const html = await response.text();

  assert.match(html, /オフライン登山地図/);
  const appLinks = [
    ...html.matchAll(/href="(\/open\/[^\"]+)"/g),
  ].map(([, href]) => href);
  assert.deepEqual([...new Set(appLinks)], ["/open/offline-map"]);
});

test("renders the offline map fallback without location data", async () => {
  const response = await fetchPath("/open/offline-map");
  assert.equal(response.status, 200);
  const html = await response.text();

  assert.match(html, /オフライン登山地図/);
  assert.match(html, /App Storeで見る/);
  assert.match(html, /id6778970928/);
  assert.doesNotMatch(html, /latitude|longitude|緯度|経度/i);
});

test("returns 404 for an unregistered app fallback", async () => {
  const response = await fetchPath("/open/retired-app");
  assert.equal(response.status, 404);
});
