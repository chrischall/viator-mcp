import { join } from 'node:path';
import { defineServerBootSuite } from '@chrischall/mcp-utils/test';

// End-to-end boot guard: spawns the REAL built artifacts (the npm bin and the
// .mcpb bundle, the latter from a directory with no node_modules) and confirms
// each answers tools/list without a key (the deferred-config contract).
defineServerBootSuite({
  root: join(import.meta.dirname, '..'),
  minTools: 8, // a floor, never the exact count
  mustInclude: ['vt_healthcheck'],
  blankEnv: ['VIATOR_API_KEY'],
});
