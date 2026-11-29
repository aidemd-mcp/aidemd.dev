import { describe, expect, it } from 'vitest';
import computeLift from './index';

describe('computeLift', () => {
  it.each([
    { viewportHeight: 900, top: 2400, lift: 0 },
    { viewportHeight: 900, top: 900, lift: 0 },
    { viewportHeight: 900, top: 901, lift: 0 },
    { viewportHeight: 900, top: 840, lift: 60 },
    { viewportHeight: 900, top: 780, lift: 120 },
    { viewportHeight: 900, top: 779.5, lift: 120.5 },
    { viewportHeight: 812, top: 692, lift: 120 },
  ])(
    'viewport $viewportHeight, footer top $top -> lift $lift',
    ({ viewportHeight, top, lift }) => {
      expect(computeLift({ footer: { top }, viewportHeight })).toBe(lift);
    },
  );
});
