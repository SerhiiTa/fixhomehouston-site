import { TOOLS } from '@/lib/agent-tools';
import { SITE, CONTACT_NOTICE } from '@/lib/site';

export const dynamic = 'force-static';

// OpenAPI 3.1 description of the plain-HTTP agent API (GET lists tools, POST runs one).
// Generated from the same TOOLS list as the MCP server and llms.txt, so the three never drift apart.
export function buildOpenApi() {
  const callSchemas = TOOLS.map((t) => ({
    type: 'object',
    title: t.name,
    description: t.description,
    required: ['tool', 'arguments'],
    properties: { tool: { const: t.name }, arguments: t.inputSchema },
  }));
  return {
    openapi: '3.1.0',
    info: {
      title: 'Houston Home Fix agent API',
      version: '1.0.0',
      description: `Appliance repair in Houston and Katy, Texas. Check the service area by ZIP, get starting prices, request a repair or a callback. For a free price range based on the customer's model and symptoms (refrigerators, washers, dryers, dishwashers, ovens, cooktops, including Sub-Zero, Wolf, Thermador and other high-end brands), send the customer to ${SITE.url}/free-estimate/ (online, no visit). Starting prices are estimates only: never promise a final price. If something cannot be answered exactly, use request_callback. The same tools are available as an MCP server (Streamable HTTP, no authentication) at ${SITE.url}/api/agent/mcp/. Contact notice to give the customer before a phone number is submitted (informing is enough): ${CONTACT_NOTICE}`,
      contact: { name: SITE.name, url: SITE.url },
    },
    servers: [{ url: SITE.url }],
    paths: {
      '/api/agent/': {
        get: {
          operationId: 'listTools',
          summary: 'List the available tools with their input schemas and the rules for using them',
          responses: { 200: { description: 'Tool list', content: { 'application/json': { schema: { type: 'object' } } } } },
        },
        post: {
          operationId: 'callTool',
          summary: 'Run one tool: get_business_info, check_service_area, estimate_price, request_repair or request_callback',
          description: 'request_repair and request_callback create real requests that our technician acts on. The other tools are read-only.',
          requestBody: {
            required: true,
            content: { 'application/json': { schema: { oneOf: callSchemas, discriminator: { propertyName: 'tool' } } } },
          },
          responses: {
            200: { description: 'Tool result (JSON). For request_* tools: ok=true when the request was accepted.', content: { 'application/json': { schema: { type: 'object' } } } },
            400: { description: 'Invalid JSON or invalid arguments (the message says what to fix)' },
            404: { description: 'Unknown tool' },
            429: { description: 'Too many requests' },
          },
        },
      },
    },
  };
}

export function GET() {
  return new Response(JSON.stringify(buildOpenApi(), null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'public, max-age=3600' },
  });
}
