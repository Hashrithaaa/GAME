import { before, after, test } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { Script } from "node:vm";
import { createApp } from "../backend/app.js";
const server = createApp();
let url;
before(async () => {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  url = "http://127.0.0.1:" + server.address().port;
});
after(() => server.close());
for (const path of ["/", "/records"]) {
  test("View and dependencies load " + path, async () => {
    const page = await fetch(url + path);
    assert.equal(page.status, 200);
    const markup = await page.text();
    const refs = [...markup.matchAll(/(?:src|href)="([^"]+)"/g)];
    assert.ok(refs.length >= 3);
    const scripts = [];
    for (const [, src] of refs) {
      const res = await fetch(url + src);
      assert.equal(res.status, 200, src);
      if (src.endsWith(".js")) scripts.push(await res.text());
    }
    new Script(scripts.join("\n;\n"));
  });
}
test("Evidence groups remain separate", async () => {
  const desktop = await (await fetch(url + "/api/desktop")).json();
  const records = await (await fetch(url + "/api/records")).json();
  assert.equal(desktop.points.length, 5);
  assert.equal(desktop.dossier, undefined);
  assert.equal(records.dossier.length, 6);
  assert.ok(desktop.files.some(([name]) => name === "supplier.txt"));
});
test("Restrict routes and methods", async () => {
  assert.equal((await fetch(url + "/backend/app.js")).status, 404);
  assert.equal((await fetch(url + "/", { method: "POST" })).status, 405);
});
