var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/hanam-gate.mjs
var cookieName = "__Host-hanam_session";
var ttl = 8 * 60 * 60;
var bytes = new TextEncoder();
var securityHeaders = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY"
};
var hmac = /* @__PURE__ */ __name((secret) => crypto.subtle.importKey("raw", bytes.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]), "hmac");
var hex = /* @__PURE__ */ __name((a) => Array.from(new Uint8Array(a), (n) => n.toString(16).padStart(2, "0")).join(""), "hex");
var unhex = /* @__PURE__ */ __name((s) => Uint8Array.from(s.match(/../g), (n) => parseInt(n, 16)), "unhex");
var equal = /* @__PURE__ */ __name((a, b) => {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}, "equal");
function page(message = "", code = 200) {
  return new Response(`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>\uD558\uB0A8 \uC81C\uC791 \uBCF4\uB4DC \uC811\uADFC</title><style>
  *{box-sizing:border-box}body{margin:0;background:#eaf1f7;color:#18314d;font:16px system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;padding:20px}main{width:min(100%,430px);background:white;border-top:5px solid #137178;padding:30px}h1{font-size:1.45rem}p{line-height:1.55}label{display:grid;gap:8px;font-weight:650}input,button{font:inherit;padding:11px;border:1px solid #97acbe;border-radius:4px}button{margin-top:12px;width:100%;color:white;background:#18314d;cursor:pointer}.error{color:#9d2323}</style></head><body><main><small>PLUGIN STUDIO / 2026</small><h1>\uD558\uB0A8 \uC785\uC8FC\uAE30\uC5C5 \uC601\uC0C1 \uC81C\uC791</h1><p>\uD50C\uB7EC\uADF8\uC778 \uC0AC\uC5C5\uC790\uB4F1\uB85D\uBC88\uD638 10\uC790\uB9AC\uB97C \uD558\uC774\uD508 \uC5C6\uC774 \uC785\uB825\uD558\uC138\uC694.</p>${message ? `<p class="error" role="alert">${message}</p>` : ""}<form method="post" action="/hanam/login"><label>\uC0AC\uC5C5\uC790\uB4F1\uB85D\uBC88\uD638<input type="password" name="number" inputmode="numeric" pattern="[0-9]{10}" maxlength="10" required autocomplete="off"></label><button>\uC81C\uC791 \uBCF4\uB4DC \uC5F4\uAE30</button></form></main></body></html>`, { status: code, headers: { ...securityHeaders, "Content-Type": "text/html; charset=utf-8", "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'" } });
}
__name(page, "page");
function privateResponse(response) {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(securityHeaders)) headers.set(name, value);
  return new Response(response.body, { status: response.status, headers });
}
__name(privateResponse, "privateResponse");
var hanam_gate_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    let path;
    try {
      path = decodeURIComponent(url.pathname).replace(/\\/g, "/").replace(/\/{2,}/g, "/");
    } catch {
      return new Response("Bad request", { status: 400 });
    }
    const segments = [];
    for (const segment of path.split("/")) {
      if (segment === "..") segments.pop();
      else if (segment && segment !== ".") segments.push(segment);
    }
    path = "/" + segments.join("/");
    if (path !== "/hanam" && path !== "/hanam.html" && !path.startsWith("/hanam/")) return env.ASSETS.fetch(request);
    if (!/^\d{10}$/.test(env.HANAM_BUSINESS_NUMBER ?? "") || !env.HANAM_SESSION_SECRET || env.HANAM_SESSION_SECRET.length < 32)
      return page("\uC811\uADFC \uC124\uC815\uC744 \uC900\uBE44 \uC911\uC785\uB2C8\uB2E4.", 503);
    const key = await hmac(env.HANAM_SESSION_SECRET);
    if (path === "/hanam/login" && request.method === "POST") {
      if (request.headers.get("Origin") !== url.origin && request.headers.get("Sec-Fetch-Site") !== "same-origin") return new Response("Forbidden", { status: 403, headers: securityHeaders });
      const limiter = await env.HANAM_LOGIN.limit({ key: request.headers.get("CF-Connecting-IP") ?? "local" });
      if (!limiter.success) return page("\uC2DC\uB3C4 \uD69F\uC218\uAC00 \uB9CE\uC2B5\uB2C8\uB2E4. \uC7A0\uC2DC \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.", 429);
      if (!request.headers.get("Content-Type")?.startsWith("application/x-www-form-urlencoded")) return page("\uC62C\uBC14\uB978 \uBC88\uD638\uB97C \uC785\uB825\uD558\uC138\uC694.", 400);
      const body = await request.text();
      if (body.length > 256) return page("\uC62C\uBC14\uB978 \uBC88\uD638\uB97C \uC785\uB825\uD558\uC138\uC694.", 400);
      const number = new URLSearchParams(body).get("number") ?? "";
      if (!/^\d{10}$/.test(number) || !equal(number, env.HANAM_BUSINESS_NUMBER)) return page("\uC0AC\uC5C5\uC790\uB4F1\uB85D\uBC88\uD638\uB97C \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694.", 401);
      const expiry = String(Math.floor(Date.now() / 1e3) + ttl);
      const signature = hex(await crypto.subtle.sign("HMAC", key, bytes.encode(expiry)));
      return new Response(null, { status: 303, headers: { ...securityHeaders, Location: "/hanam", "Set-Cookie": `${cookieName}=${expiry}.${signature}; Max-Age=${ttl}; Path=/; HttpOnly; Secure; SameSite=Strict` } });
    }
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method not allowed", { status: 405, headers: securityHeaders });
    const token = request.headers.get("Cookie")?.match(/(?:^|;\s*)__Host-hanam_session=(\d{10})\.([0-9a-f]{64})(?:;|$)/);
    if (!token || +token[1] <= Math.floor(Date.now() / 1e3) || !await crypto.subtle.verify("HMAC", key, unhex(token[2]), bytes.encode(token[1]))) return page();
    return privateResponse(await env.ASSETS.fetch(request));
  }
};
export {
  hanam_gate_default as default
};
//# sourceMappingURL=hanam-gate.js.map
