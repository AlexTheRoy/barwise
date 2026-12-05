// Local stand-in for the hosted site: serves public/ and runs api/tutor.js.
// With MOCK_GATEWAY=1 the AI Gateway is faked, so the tutor can be tried without spending anything.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { POST } from "../api/tutor.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "public");
const port = Number(process.env.PORT || 4173);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".png": "image/png" };

if (process.env.MOCK_GATEWAY) {
  const real = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    if (!String(url).includes("ai-gateway.vercel.sh")) return real(url, init);
    const sent = JSON.parse(init.body);
    globalThis.__lastGatewayCall = sent;
    if (process.env.MOCK_GATEWAY === "429") return new Response("{}", { status: 429 });
    const words = "Hearsay is an **out-of-court statement** offered for its truth.\n\nIt has three parts:\n- A statement\n- Made outside this trial\n- Offered to prove what it asserts".split(/(?<= )/);
    const enc = new TextEncoder();
    const body = new ReadableStream({
      async start(c) {
        for (const w of words) { c.enqueue(enc.encode(`data: ${JSON.stringify({ choices: [{ delta: { content: w } }] })}\n\n`)); await new Promise((r) => setTimeout(r, 15)); }
        c.enqueue(enc.encode("data: [DONE]\n\n")); c.close();
      },
    });
    return new Response(body, { status: 200, headers: { "content-type": "text/event-stream" } });
  };
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://" + req.headers.host);
  if (url.pathname === "/__last") { res.writeHead(200, { "content-type": "application/json" }); return res.end(JSON.stringify(globalThis.__lastGatewayCall || null)); }
  if (url.pathname === "/api/tutor") {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const request = new Request(url, { method: req.method, headers: req.headers, body: req.method === "POST" ? Buffer.concat(chunks) : undefined });
    const out = req.method === "POST" ? await POST(request) : new Response("{}", { status: 405 });
    res.writeHead(out.status, Object.fromEntries(out.headers));
    if (!out.body) return res.end();
    const reader = out.body.getReader();
    for (;;) { const { done, value } = await reader.read(); if (done) break; res.write(value); }
    return res.end();
  }
  const file = path.join(root, url.pathname === "/" ? "index.html" : url.pathname);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end("Not found"); }
  res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
}).listen(port, () => console.log("Barwise on http://localhost:" + port));
