export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const aliases = new Set([
      "chutey.world", "www.chutey.world", "www.chuteys.world", "chutey.pages.dev"
    ]);
    // Only public browsing requests are canonicalized. Preserve preview URLs,
    // non-GET/HEAD requests and any API endpoints.
    if (aliases.has(url.hostname) &&
        (request.method === "GET" || request.method === "HEAD") &&
        !/^\/api(?:\/|$)/.test(url.pathname)) {
      url.hostname = "chuteys.world";
      url.protocol = "https:";
      url.port = "";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  }
};
