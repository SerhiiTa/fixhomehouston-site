import { handleAgentMcp } from '@/lib/agent-mcp';

export const dynamic = 'force-dynamic';
export const maxDuration = 20;

// MCP (Streamable HTTP). Non-POST methods are answered by the handler (204 / 405).
export {
  handleAgentMcp as GET,
  handleAgentMcp as POST,
  handleAgentMcp as DELETE,
  handleAgentMcp as OPTIONS,
};
