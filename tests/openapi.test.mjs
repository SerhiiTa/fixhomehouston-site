// OpenAPI description must stay in sync with the tool list.
import assert from 'node:assert/strict';
import { GET } from '../app/openapi.json/route.js';
import { TOOLS } from '../lib/agent-tools.js';

const r = GET();
assert.equal(r.status, 200);
const doc = await r.json();
assert.equal(doc.openapi, '3.1.0');
const names = doc.paths['/api/agent/'].post.requestBody.content['application/json'].schema.oneOf.map((s) => s.properties.tool.const);
assert.deepEqual(names, TOOLS.map((t) => t.name));
assert.ok(doc.paths['/api/agent/'].get);
console.log('PASS openapi.json lists every tool');
