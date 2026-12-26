// The server renders two independent views, each with its own scripts and styles.
const desktop = `<canvas id=sky></canvas><main id=desk><div id=icons></div></main><footer><button id=start></button><div id=tasks></div><button id=tray></button></footer>
<dialog id=studio aria-label="Photo restoration"></dialog>
<aside id="rail"><button id="caseTab" aria-haspopup="dialog" aria-controls="records" onclick="document.getElementById('records').showModal()"><svg width="22" height="19" viewBox="0 0 22 19" aria-hidden="true"><path fill="#aa5140" stroke="#432b22" stroke-width="2" d="M1 17V2h8l2 3h10v12z"/><path fill="#ffedc8" d="M4 6h14v6H4z"/><path fill="#cc7550" stroke="#432b22" stroke-width="2" d="M1 8h20v9H1z"/></svg>Case Files</button></aside>
<dialog id="records" aria-label="Case files"><div id="returnBar"><button autofocus onclick="this.closest('dialog').close()">← Return to desktop</button></div><iframe title="Investigation booklet" src="/records"></iframe></dialog>`;
const records = `<main><aside>LOW TIDE &nbsp; / &nbsp; CASE FILES<span>GS–99–041</span></aside><section><nav></nav><article></article></section></main>`;
export const assets = [
  "desktop",
  "graphics/pixels",
  "graphics/landscape",
  "graphics/icons",
  "graphics/photos",
  "storage",
  "windows",
  "viewer",
  "restoration",
  "documents",
  "audio/radio",
  "gps",
  "launcher",
];
export function render(booklet) {
  const styles = booklet ? ["records"] : ["desktop", "lab"];
  const scripts = booklet ? ["records"] : assets;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Low Tide • ${booklet ? "Case Files" : "Nell’s laptop"}</title>
${styles.map((name) => `<link rel="stylesheet" href="/styles/${name}.css">`).join("\n")}
</head><body>
${booklet ? records : desktop}
<script src="/api/${booklet ? "records" : "desktop"}.js"></script>
${scripts.map((name) => `<script src="/${name}.js"></script>`).join("\n")}
</body></html>`;
}
