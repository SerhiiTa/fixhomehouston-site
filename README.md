# fixhomehouston-site

New fast site for fixhomehouston.com (replacing WordPress). Work in progress.

## MCP server (`/api/agent/mcp/`)

The same five tools as `/api/agent/`, over the Model Context Protocol (Streamable
HTTP, no sessions, no authentication), for both the `2026-07-28` revision and the
older `initialize` handshake (`2025-03-26` to `2025-11-25`). Protocol code is in
`lib/mcp.js`; tools, validation, rate limit and lead delivery are shared with
`/api/agent/`.

URL (keep the trailing slash, without it the site redirects):
`https://fixhomehouston.com/api/agent/mcp/`

### Official MCP Registry

`mcp/server.json` is the registry listing (`com.fixhomehouston/booking`).
Domain ownership is proved with a DNS TXT record on `fixhomehouston.com`:

```bash
brew install mcp-publisher
cd mcp
bash mcp-publish.sh key fixhomehouston.com       # once; add the printed TXT record
bash mcp-publish.sh publish fixhomehouston.com   # after the site is deployed
```

Published versions cannot be overwritten: raise `version` in `mcp/server.json`
before publishing a change.
