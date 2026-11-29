/**
 * entropymaxx portfolio gateway
 *
 * 1. Publish index.html to GitHub Pages.
 * 2. Set SITE_ORIGIN below to the GitHub Pages origin, for example:
 *    https://s-rahmankaium.github.io
 *    If the repository is a project site, include its path:
 *    https://s-rahmankaium.github.io/my-portfolio
 * 3. Deploy this file as a Cloudflare Worker with a workers.dev subdomain.
 *
 * Browser requests are proxied to GitHub Pages.
 * curl requests to / receive the plain-text terminal portfolio.
 */

const SITE_ORIGIN = "https://s-rahmankaium.github.io/entropymaxx/";
const TERMINAL = `ENTROPYMAXX
===========

Curious by nature. Built to explore.

I'm interested in how software works beneath the surface —
from the logic that builds applications to the details that make them secure.

ABOUT
-----
A self-directed learner exploring programming, web technologies
and cybersecurity. I enjoy understanding systems by taking them
apart, experimenting, documenting what I learn and building
small things along the way.

CURRENT INTERESTS
-----------------
[01] Web security       HTTP | authentication | testing
[02] Programming        Python | C | problem solving
[03] Networking         Protocols | infrastructure | fundamentals
[04] Security research  Learning | labs | responsible practice

SELECTED WORK
-------------
[01] WebSecurity
     Hands-on learning space for web security concepts,
     experiments and notes.
     https://github.com/S-rahmanKaium/WebSecurity

[02] SQL practice
     SQL exercises and practice collected while building
     a stronger understanding of querying and databases.
     https://github.com/S-rahmanKaium/sql-practice

CONTACT
-------
GitHub: https://github.com/S-rahmanKaium

Still becoming.
`;

export default {
  async fetch(request) {
    const incoming = new URL(request.url);
    const userAgent = request.headers.get("user-agent") || "";
    const isCurl = /\bcurl\b/i.test(userAgent);

    // Keep the terminal response simple and static.
    if (isCurl && (incoming.pathname === "/" || incoming.pathname === "/index.html")) {
      return new Response(TERMINAL, {
        headers: {
          "content-type": "text/plain; charset=utf-8",
          "cache-control": "public, max-age=300",
          "x-content-type-options": "nosniff"
        }
      });
    }

    // Proxy browser requests and assets to the GitHub Pages site.
    const origin = new URL(SITE_ORIGIN);
    const upstream = new URL(incoming.pathname + incoming.search, origin);
    const upstreamRequest = new Request(upstream, request);
    const response = await fetch(upstreamRequest);

    // Return upstream content while keeping its headers/status.
    return new Response(response.body, response);
  }
};
