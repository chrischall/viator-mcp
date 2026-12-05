/**
 * Context-group hints, published on each tool as `_meta.mint`, built with
 * `@chrischall/mcp-utils/mint` (the shared copy of mcp-host's contract).
 *
 * Every tool here is a `lookup` in the `travel` group, and none is canonical.
 * Viator's Partner API on an affiliate key is a public catalogue: it holds no
 * bookings, no itinerary and nothing of the person's own, so it genuinely
 * answers no what's-new, what's-due or what's-on ask — and with no listable
 * subjects of the person's, no tool names a `subject`. `when` names a tool's
 * own date-range argument names (the host fills them), never values.
 */
import { mintMeta, type MintHintExtra, type MintMeta } from '@chrischall/mcp-utils/mint';

const travel = mintMeta('travel');

/** What people call what Viator sells. */
export const TOUR_ALIASES = [
  'tours',
  'things to do',
  'activities',
  'excursions',
  'day trips',
  'experiences',
  'tickets',
  'sightseeing',
];

/** `_meta` for a Viator tool: a travel lookup, with optional range and words. */
export function travelMeta(extra: Pick<MintHintExtra, 'when' | 'aliases'> = {}): MintMeta<'travel'> {
  return travel('lookup', extra);
}

/** The product searches take an operating-date range as `start_date`/`end_date`. */
export const SEARCH_META = travelMeta({ when: { start: 'start_date', end: 'end_date' }, aliases: TOUR_ALIASES });
