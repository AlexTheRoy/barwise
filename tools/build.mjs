// Bundles src/main.jsx (React comes from the CDN as a global) and assembles dist/index.html.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build, transform } from "esbuild";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const shim = (name, body) => {
  const file = path.join(root, "tools", name);
  fs.writeFileSync(file, body);
  return file;
};

const result = await build({
  entryPoints: [path.join(root, "src/main.jsx")],
  bundle: true,
  format: "iife",
  target: "es2019",
  write: false,
  legalComments: "none",
  alias: {
    react: shim("shim-react.cjs", "module.exports = window.React;\n"),
    "react-dom/client": shim("shim-react-dom.cjs", "module.exports = window.ReactDOM;\n"),
  },
});
const js = result.outputFiles[0].text.replace(/<\/script/g, "<\\/script");

const logo = fs.readFileSync(path.join(root, "src/logo-lockup.png")).toString("base64");
const css = `:root { --logo-lockup: url(data:image/png;base64,${logo}); }\n` + fs.readFileSync(path.join(root, "src/styles.css"), "utf8") + "\n" + fs.readFileSync(path.join(root, "src/session.css"), "utf8") + "\n" + fs.readFileSync(path.join(root, "src/dash.css"), "utf8") + "\n" + fs.readFileSync(path.join(root, "src/app.css"), "utf8");

// What shows for the moment before the app starts.
const boot = '<div id="root"><header class="appbar"><div class="wrap appbar-in"><span></span><span class="brand"><span class="logo" role="img" aria-label="Barwise"></span></span><span></span></div></header><main class="wrap loading"><p>Loading the question bank.</p></main></div>';

const page = `<title>Barwise</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap">
<style>
${css}</style>
${boot}
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
<script>
${js}</script>
`;
fs.writeFileSync(path.join(root, "dist/index.html"), page);

// Local preview only: the same page inside a stand-in for the publish skeleton.
const preview = `<!doctype html><html><head><meta charset="utf8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;padding:env(safe-area-inset-top,0) 0 env(safe-area-inset-bottom,0)}body{margin:0;font:14px system-ui}img{max-width:100%}[hidden]{display:none!important}</style></head><body>${page}</body></html>`;
fs.writeFileSync(path.join(root, "dist/preview.html"), preview);

// ---------------------------------------------------------------------------
// Standalone site (Vercel): a full document in public/, with React served from
// the site itself and a small host object that connects the tutor to /api/tutor.
// ---------------------------------------------------------------------------
import crypto from "node:crypto";
const pub = path.join(root, "public");
fs.mkdirSync(path.join(pub, "vendor"), { recursive: true });
const stamp = (text) => crypto.createHash("sha1").update(text).digest("hex").slice(0, 10);
const hostJs = fs.readFileSync(path.join(root, "src/host.js"), "utf8");
const hostOnly = result.outputFiles[0].text.replace("window.barwiseHost || window.claude", "window.barwiseHost");
if (hostOnly === result.outputFiles[0].text) throw new Error("host lookup not found in the bundle");
const appJs = (await transform(hostJs + "\n" + hostOnly, { minify: true, target: "es2019" })).code;
fs.writeFileSync(path.join(pub, "app.js"), appJs);
fs.writeFileSync(path.join(pub, "app.css"), css);
for (const [from, to] of [["react/umd/react.production.min.js", "react.js"], ["react-dom/umd/react-dom.production.min.js", "react-dom.js"]]) {
  fs.copyFileSync(path.join(root, "node_modules", from), path.join(pub, "vendor", to));
}
if (fs.existsSync(path.join(root, "dist/content.json"))) fs.copyFileSync(path.join(root, "dist/content.json"), path.join(pub, "content.json"));
const about = "Bar exam study for people skipping law school: a short daily session, spaced repetition, practice questions, timed sets and an AI tutor.";
const site = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Barwise</title>
<meta name="description" content="${about}">
<meta property="og:title" content="Barwise">
<meta property="og:description" content="${about}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#001A39">
<link rel="icon" href="/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap">
<style>:root{color-scheme:light;padding:env(safe-area-inset-top,0) 0 env(safe-area-inset-bottom,0)}body{margin:0;font:14px system-ui}img{max-width:100%}[hidden]{display:none!important}</style>
<link rel="stylesheet" href="/app.css?v=${stamp(css)}">
</head>
<body>
${boot}
<noscript><p style="padding:1rem">Barwise needs JavaScript turned on.</p></noscript>
<script src="/vendor/react.js"></script>
<script src="/vendor/react-dom.js"></script>
<script src="/app.js?v=${stamp(appJs)}"></script>
</body>
</html>
`;
fs.writeFileSync(path.join(pub, "index.html"), site);
console.log(`public/: index.html ${(site.length / 1024).toFixed(1)} KB, app.js ${(appJs.length / 1024).toFixed(0)} KB, app.css ${(css.length / 1024).toFixed(0)} KB`);
console.log(`index.html ${(page.length / 1024).toFixed(0)} KB (script ${(js.length / 1024).toFixed(0)} KB, css ${(css.length / 1024).toFixed(0)} KB)`);
