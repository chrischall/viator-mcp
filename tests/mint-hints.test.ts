import { describe, it, expect } from 'vitest';
import { expectMintHintContract, mintHintReport } from '@chrischall/mcp-utils/test';
import { servedTools } from './_registrars.js';

/**
 * Context-group hints (`_meta.mint`, the mcp-host context-groups contract),
 * read off the served `tools/list` — what a host sees. The contract rules
 * (shape, keys, alias limits, `when`/`subject` naming real arguments) are the
 * shared kit's; this file holds the repo's decisions.
 *
 * Viator is a public catalogue on an affiliate key: it holds no bookings, no
 * itinerary and nothing of the person's own, so it answers no what's-new,
 * what's-due or what's-on ask. Every tool is a `lookup` and nothing is
 * canonical — that is the outcome the plan names as valid, not a gap.
 */
const EXPECTED_BY_INTENT = {
  lookup: [
    'vt_get_attraction',
    'vt_get_availability_schedule',
    'vt_get_exchange_rates',
    'vt_get_locations',
    'vt_get_product',
    'vt_list_destinations',
    'vt_list_product_tags',
    'vt_search_attractions',
    'vt_search_freetext',
    'vt_search_products',
  ],
};

describe('_meta.mint on tools/list', () => {
  it('meets the host contract: one travel domain, a hint on every tool but the healthcheck', async () => {
    expectMintHintContract(await servedTools(), { prefix: 'vt', domain: 'travel' });
  });

  it('every hinted tool is a lookup, and nothing is canonical', async () => {
    const report = mintHintReport(await servedTools(), { prefix: 'vt', domain: 'travel' });
    const byIntent = Object.fromEntries(Object.entries(report.byIntent).map(([k, v]) => [k, [...v].sort()]));
    expect(byIntent).toEqual(EXPECTED_BY_INTENT);
    expect(report.canonical).toEqual([]);
  });

  it('the healthcheck carries no hint', async () => {
    const tools = await servedTools();
    expect(tools.find((t) => t.name === 'vt_healthcheck')?._meta?.mint).toBeUndefined();
  });

  it('no subject: the catalogue’s destinations are not the person’s subjects', async () => {
    for (const t of await servedTools()) expect(t._meta?.mint ?? {}, t.name).not.toHaveProperty('subject');
  });

  it('the two product searches name their date range for the host to fill', async () => {
    const tools = await servedTools();
    for (const name of ['vt_search_products', 'vt_search_freetext']) {
      const mint = tools.find((t) => t.name === name)?._meta?.mint as { when?: unknown } | undefined;
      expect(mint?.when, name).toEqual({ start: 'start_date', end: 'end_date' });
    }
  });

  it('the searches carry the words a person says for a tour', async () => {
    const tools = await servedTools();
    for (const name of ['vt_search_products', 'vt_search_freetext']) {
      const mint = tools.find((t) => t.name === name)?._meta?.mint as { aliases?: string[] } | undefined;
      expect(mint?.aliases, name).toEqual(expect.arrayContaining(['tours', 'things to do', 'excursions']));
    }
  });
});
