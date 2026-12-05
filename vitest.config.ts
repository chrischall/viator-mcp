import { defineFleetConfig } from '@chrischall/mcp-utils/test/vitest';

// The fleet preset excludes `.claude/**` (agent worktrees) from collection.
// No coverage thresholds here: the repo never enforced any; keep its reporters.
export default defineFleetConfig({
  test: { coverage: { provider: 'v8', reporter: ['text', 'html'] } },
});
