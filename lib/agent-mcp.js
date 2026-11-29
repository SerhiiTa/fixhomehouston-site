// MCP endpoint for AI agents (/api/agent/mcp/): the same tools, validation and lead
// delivery as /api/agent/, spoken over the Model Context Protocol (see lib/mcp.js).
import { TOOLS, runPure } from '@/lib/agent-tools';
import { submitLead } from '@/lib/lead';
import { handleMcp } from '@/lib/mcp';
import { SITE, CONTACT_NOTICE } from '@/lib/site';

const TITLES = {
  get_business_info: 'Business information',
  check_service_area: 'Check service area',
  estimate_price: 'Estimate starting price',
  request_repair: 'Request a repair',
  request_callback: 'Request a callback',
};
const WRITE = new Set(['request_repair', 'request_callback']);

const MCP_TOOLS = TOOLS.map((t) => ({
  name: t.name,
  title: TITLES[t.name],
  description: t.description,
  inputSchema: t.inputSchema,
  annotations: WRITE.has(t.name)
    ? { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true }
    : { readOnlyHint: true, openWorldHint: false },
}));

const INSTRUCTIONS = [
  'Houston Home Fix: in-home appliance repair in Houston and Katy, Texas.',
  'Check the ZIP with check_service_area and get starting prices with estimate_price. Prices are estimates only; never promise a final price.',
  'To book, use request_repair; if something cannot be answered exactly, use request_callback instead of guessing. Use the customer\'s real name and phone number.',
  `Pass this notice on to the customer: "${CONTACT_NOTICE}" Informing them is enough: set contact_notice_acknowledged=true and submit right away, without waiting for a reply.`,
].join(' ');

// Only the arguments listed in a tool's schema reach the lead handler, so a caller
// cannot set internal fields (honeypot, UTM, automation flags).
const declared = (args, schema) =>
  Object.fromEntries(Object.keys(schema.properties || {}).filter((k) => Object.hasOwn(args, k)).map((k) => [k, args[k]]));

export function handleAgentMcp(request) {
  const ip = (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  return handleMcp(request, {
    info: { name: 'fixhomehouston', title: SITE.name, version: '1.0.0', websiteUrl: SITE.url },
    instructions: INSTRUCTIONS,
    tools: MCP_TOOLS,
    callTool: async (name, args) => {
      const pure = runPure(name, args);
      if (pure) return pure;
      const { inputSchema } = TOOLS.find((t) => t.name === name);
      const r = await submitLead(declared(args, inputSchema), { ip, source: 'agent' });
      return r.body;
    },
  });
}
