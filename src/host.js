// Standalone site only. Gives the app the one outside service it uses here: the AI tutor,
// served by this site's own /api/tutor. There are no accounts, so progress stays in the browser.
(function () {
  function problem(code, message, text) { var e = { code: code, message: message }; if (text) e.text = text; return e; }
  async function sample(input, options) {
    var opts = options || {};
    var turns = typeof input === "string" ? [{ role: "user", content: input }] : input;
    if (opts.signal && opts.signal.aborted) throw problem("cancelled", "aborted");
    var res;
    try {
      res = await fetch("/api/tutor", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ turns: turns }), signal: opts.signal });
    } catch (e) {
      throw problem(e && e.name === "AbortError" ? "cancelled" : "upstream_error", String(e));
    }
    if (!res.ok || !res.body) {
      var code = "upstream_error";
      try { code = (await res.json()).code || code; } catch (e) { /* keep the default */ }
      throw problem(code, "HTTP " + res.status);
    }
    var reader = res.body.getReader(), decoder = new TextDecoder(), text = "";
    try {
      for (;;) {
        var step = await reader.read();
        if (step.done) break;
        var delta = decoder.decode(step.value, { stream: true });
        if (!delta) continue;
        text += delta;
        if (opts.onText) opts.onText({ text: text, delta: delta });
      }
    } catch (e) {
      throw problem(e && e.name === "AbortError" ? "cancelled" : "upstream_error", String(e), text);
    }
    if (!text) throw problem("upstream_error", "empty answer");
    return { text: text, truncated: false };
  }
  window.barwiseHost = { use: async function (name) { return name === "sample" ? sample : null; } };
})();
