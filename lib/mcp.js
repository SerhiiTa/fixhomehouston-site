// Model Context Protocol endpoint (Streamable HTTP, stateless, tools only).
//
// Serves both protocol eras on the same URL:
//   - 2026-07-28 and later: per-request _meta + MCP-Protocol-Version /
//     Mcp-Method / Mcp-Name headers, server/discover
//   - 2025-03-26 .. 2025-11-25: initialize handshake (no sessions)
//
// Nothing here is specific to this business: the server description, the tool
// list and the function that runs a tool are passed in by the caller.

const MODERN_VERSIONS = ["2026-07-28"];
const LEGACY_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26"];
const MAX_BODY_BYTES = 16000;
const CACHE_TTL_MS = 60 * 60 * 1000;

const META_VERSION = "io.modelcontextprotocol/protocolVersion";
const META_CAPABILITIES = "io.modelcontextprotocol/clientCapabilities";
const META_SERVER = "io.modelcontextprotocol/serverInfo";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Accept, Authorization, MCP-Protocol-Version, Mcp-Method, Mcp-Name, Mcp-Session-Id, Last-Event-ID",
  "Access-Control-Max-Age": "86400",
};

const send = (body, status = 200, extra = {}) =>
  new Response(body === null ? null : JSON.stringify(body), {
    status,
    headers: { ...CORS, ...(body !== null && { "Content-Type": "application/json; charset=utf-8" }), ...extra },
  });

const rpcError = (id, code, message, status = 200, data) =>
  send({ jsonrpc: "2.0", ...(id !== undefined && { id }), error: { code, message, ...(data && { data }) } }, status);

const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

// This is a public server without cookies or logins. Requests without Origin
// (server-side clients) and from web pages are accepted; opaque or non-web
// origins are refused.
function originAllowed(origin) {
  if (origin === null) return true;
  try {
    const url = new URL(origin);
    return url.protocol === "https:" || ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  } catch {
    return false;
  }
}

// Header values that are not plain ASCII arrive as =?base64?...?=
function decodeHeader(value) {
  const m = /^=\?base64\?(.*)\?=$/.exec(value ?? "");
  if (!m) return value;
  try {
    return new TextDecoder().decode(Uint8Array.from(atob(m[1]), (c) => c.charCodeAt(0)));
  } catch {
    return null;
  }
}

async function callTool(server, params) {
  const name = params.name;
  if (typeof name !== "string" || !server.tools.some((t) => t.name === name)) {
    return { error: [-32602, `Unknown tool: ${String(name).slice(0, 80)}`] };
  }
  const args = params.arguments ?? {};
  if (!isObject(args)) return { error: [-32602, "arguments must be an object"] };
  try {
    const data = await server.callTool(name, args);
    return {
      result: {
        content: [{ type: "text", text: JSON.stringify(data) }],
        structuredContent: data,
        isError: data?.ok === false,
      },
    };
  } catch (err) {
    console.error(`MCP tool ${name} failed: ${err?.name || "Error"}`);
    return { error: [-32603, "Internal error"] };
  }
}

async function handleModern(request, server, { id, method, params }) {
  const meta = isObject(params._meta) ? params._meta : {};
  const version = meta[META_VERSION];
  if (typeof version !== "string" || !isObject(meta[META_CAPABILITIES])) {
    return rpcError(id, -32602, `Invalid params: _meta needs ${META_VERSION} and ${META_CAPABILITIES}`, 400);
  }
  const mismatch = (what) => rpcError(id, -32020, `Header mismatch: ${what}`, 400);
  if (request.headers.get("MCP-Protocol-Version") !== version) {
    return mismatch("MCP-Protocol-Version is missing or differs from the request body");
  }
  if (!MODERN_VERSIONS.includes(version)) {
    return rpcError(id, -32022, "Unsupported protocol version", 400, {
      supported: MODERN_VERSIONS,
      requested: version,
    });
  }
  if (request.headers.get("Mcp-Method") !== method) {
    return mismatch("Mcp-Method is missing or differs from the request body");
  }
  if (method === "tools/call" && decodeHeader(request.headers.get("Mcp-Name")) !== params.name) {
    return mismatch("Mcp-Name is missing or differs from the request body");
  }

  const done = (result) =>
    send({
      jsonrpc: "2.0",
      id,
      result: { resultType: "complete", ...result, _meta: { [META_SERVER]: server.info } },
    });
  const cache = { ttlMs: CACHE_TTL_MS, cacheScope: "public" };

  if (method === "server/discover") {
    return done({
      supportedVersions: MODERN_VERSIONS,
      capabilities: { tools: {} },
      instructions: server.instructions,
      ...cache,
    });
  }
  if (method === "tools/list") return done({ tools: server.tools, ...cache });
  if (method === "tools/call") {
    const { result, error } = await callTool(server, params);
    return error ? rpcError(id, ...error) : done(result);
  }
  return rpcError(id, -32601, "Method not found", 404);
}

async function handleLegacy(request, server, { id, method, params }) {
  const done = (result) => send({ jsonrpc: "2.0", id, result });

  if (method === "initialize") {
    const asked = params.protocolVersion;
    return done({
      protocolVersion: LEGACY_VERSIONS.includes(asked) ? asked : LEGACY_VERSIONS[0],
      capabilities: { tools: { listChanged: false } },
      serverInfo: server.info,
      instructions: server.instructions,
    });
  }
  const header = request.headers.get("MCP-Protocol-Version");
  if (header && !LEGACY_VERSIONS.includes(header)) {
    return rpcError(id, -32600, `Unsupported protocol version. Supported: ${[...MODERN_VERSIONS, ...LEGACY_VERSIONS].join(", ")}`, 400);
  }
  if (method === "ping") return done({});
  if (method === "tools/list") return done({ tools: server.tools });
  if (method === "tools/call") {
    const { result, error } = await callTool(server, params);
    return error ? rpcError(id, ...error) : done(result);
  }
  return rpcError(id, -32601, "Method not found");
}

// server: { info, instructions, tools, callTool(name, args) -> object with ok }
export async function handleMcp(request, server) {
  if (!originAllowed(request.headers.get("Origin"))) return rpcError(undefined, -32600, "Origin not allowed", 403);
  if (request.method === "OPTIONS") return send(null, 204);
  if (request.method !== "POST") {
    // No GET stream and no sessions to delete.
    return send(
      { error: "method_not_allowed", message: "This is an MCP endpoint (Streamable HTTP). Send JSON-RPC with POST." },
      405,
      { Allow: "POST, OPTIONS" }
    );
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return rpcError(undefined, -32600, "Request body is too large", 413);
  let message;
  try {
    message = JSON.parse(raw);
  } catch {
    return rpcError(undefined, -32700, "Parse error", 400);
  }
  if (!isObject(message) || message.jsonrpc !== "2.0") {
    return rpcError(undefined, -32600, "Send a single JSON-RPC 2.0 message", 400);
  }
  const { id, method } = message;
  if (typeof method !== "string") {
    // A response from the client: this server never asks anything, ignore it.
    if ("result" in message || "error" in message) return send(null, 202);
    return rpcError(undefined, -32600, "Missing method", 400);
  }
  if (!("id" in message)) return send(null, 202); // notification
  if (typeof id !== "string" && !Number.isInteger(id)) {
    return rpcError(undefined, -32600, "id must be a string or an integer", 400);
  }

  const params = isObject(message.params) ? message.params : {};
  const header = request.headers.get("MCP-Protocol-Version") || "";
  const modern =
    params._meta?.[META_VERSION] !== undefined ||
    method === "server/discover" ||
    MODERN_VERSIONS.includes(header);
  return (modern ? handleModern : handleLegacy)(request, server, { id, method, params });
}
