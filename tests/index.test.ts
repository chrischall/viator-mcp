import { describe, it, expect } from 'vitest';
import { servedTools } from './_registrars.js';

describe('tool roster', () => {
  it('registers exactly the expected tools', async () => {
    const names = (await servedTools()).map((t) => t.name).sort();
    expect(names).toEqual([
      'vt_get_attraction',
      'vt_get_availability_schedule',
      'vt_get_exchange_rates',
      'vt_get_locations',
      'vt_get_product',
      'vt_healthcheck',
      'vt_list_destinations',
      'vt_list_product_tags',
      'vt_search_attractions',
      'vt_search_freetext',
      'vt_search_products',
    ]);
  });
});
