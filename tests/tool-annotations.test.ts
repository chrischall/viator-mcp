import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { annotationProblems, checkManifestRoster } from '@chrischall/mcp-utils/test';
import { servedTools } from './_registrars.js';

const ROOT = join(import.meta.dirname, '..');

describe('tool annotations', () => {
  it('meet the fleet annotation contract (explicit readOnly/destructive/openWorld, no contradictions)', async () => {
    expect(annotationProblems(await servedTools())).toEqual([]);
  });

  it('covers the full surface (guards against a registrar being dropped here)', async () => {
    expect(await servedTools()).toHaveLength(11);
  });

  it('marks every tool open-world (each one calls the Viator Partner API)', async () => {
    const closed = (await servedTools()).filter((t) => t.annotations?.openWorldHint !== true).map((t) => t.name);
    expect(closed).toEqual([]);
  });

  it('is entirely read-only (Basic Access affiliate tier has no write endpoints)', async () => {
    const writes = (await servedTools()).filter((t) => t.annotations?.readOnlyHint !== true).map((t) => t.name);
    expect(writes).toEqual([]);
  });
});

describe('install manifests match the served surface', () => {
  const manifest = JSON.parse(readFileSync(join(ROOT, 'manifest.json'), 'utf8'));
  const serverJson = JSON.parse(readFileSync(join(ROOT, 'server.json'), 'utf8'));
  const mcpJson = JSON.parse(readFileSync(join(ROOT, '.mcp.json'), 'utf8'));
  const ENV_KEYS = [
    'VIATOR_API_KEY',
    'VIATOR_API_BASE_URL',
    'VIATOR_LANGUAGE',
    'VIATOR_CACHE_TTL',
    'VIATOR_STATIC_CACHE_TTL',
  ].sort();

  it('manifest.json tools[] lists exactly the served tools', async () => {
    expect(checkManifestRoster({ root: ROOT, registered: await servedTools() })).toEqual([]);
  });

  it('manifest.json, server.json and .mcp.json declare every env var the server reads', () => {
    expect(Object.keys(manifest.server.mcp_config.env).sort()).toEqual(ENV_KEYS);
    expect(
      (serverJson.packages[0].environmentVariables as { name: string }[]).map((e) => e.name).sort(),
    ).toEqual(ENV_KEYS);
    expect(Object.keys(mcpJson.mcpServers.viator.env).sort()).toEqual(ENV_KEYS);
  });
});
