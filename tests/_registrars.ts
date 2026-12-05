import { listRegisteredTools, type ListedTool } from '@chrischall/mcp-utils/test';
import { registerProductTools } from '../src/tools/products.js';
import { registerAttractionTools } from '../src/tools/attractions.js';
import { registerAvailabilityTools } from '../src/tools/availability.js';
import { registerSearchTools } from '../src/tools/search.js';
import { registerReferenceTools } from '../src/tools/reference.js';
import { registerHealthcheckTools } from '../src/tools/health.js';

/** Every registrar src/index.ts serves, in the same order. */
export const REGISTRARS = [
  registerProductTools,
  registerAttractionTools,
  registerAvailabilityTools,
  registerSearchTools,
  registerReferenceTools,
  registerHealthcheckTools,
];

/** The full served `tools/list` (annotations, inputSchema and `_meta` included). */
export const servedTools = (): Promise<ListedTool[]> => listRegisteredTools(REGISTRARS);
