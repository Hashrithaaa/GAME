import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { assets, render } from "../frontend/views.mjs";

const read = (file) =>
  readFileSync(new URL("../" + file, import.meta.url), "utf8");
const desktopKeys = ["files", "mail", "pages", "points", "transcript"];
const recordsKeys = ["dossier"];
const story = Object.fromEntries(
  [...desktopKeys, ...recordsKeys].map((key) => [
    key,
    JSON.parse(read("story/" + key + ".json")),
  ]),
);

// Serve only the game's declared assets. No request paths are used as filenames.
const routes = new Map();
function add(path, type, body) {
  routes.set(path, { type: type + "; charset=utf-8", body });
}
add("/", "text/html", render(false));
add("/records", "text/html", render(true));
for (const file of [...assets, "records"]) {
  add("/" + file + ".js", "text/javascript", read("frontend/" + file + ".js"));
}
for (const file of ["desktop", "lab", "records"]) {
  add(
    "/styles/" + file + ".css",
    "text/css",
    read("frontend/styles/" + file + ".css"),
  );
}
for (const [name, keys] of [
  ["desktop", desktopKeys],
  ["records", recordsKeys],
]) {
  const payload = JSON.stringify(
    Object.fromEntries(keys.map((k) => [k, story[k]])),
  );
  add("/api/" + name, "application/json", payload);
  add(
    "/api/" + name + ".js",
    "text/javascript",
    "const {" + keys.join(",") + "} = " + payload + ";",
  );
}
export function createApp() {
  return createServer((req, res) => {
    const entry = routes.get(req.url.split("?")[0]);
    if (!["GET", "HEAD"].includes(req.method)) {
      res.writeHead(405, { Allow: "GET, HEAD" }).end();
      return;
    }
    if (!entry) {
      res.writeHead(404).end("Not found");
      return;
    }
    res.writeHead(200, {
      "Content-Type": entry.type,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-cache",
    });
    res.end(entry.body);
  });
}
