import { enableAutoUnmount } from '@vue/test-utils';
import { afterEach, beforeEach, expect, vi } from 'vitest';
import { Locator, locators } from 'vitest/browser';

beforeEach(() => {
  vi.spyOn(console, 'error');
});

afterEach(() => {
  // Check if there are no console errors
  // oxlint-disable-next-line vitest/no-standalone-expect, vitest/valid-expect
  expect(console.error, 'There should be no console errors (see src/setup-test.ts)').not.toHaveBeenCalled();
});

// Automatically unmount Vue components after each test
enableAutoUnmount(afterEach);

// Add a custom locator to Vitest
locators.extend({
  getByCss(selector: string) {
    return selector;
  }
});

declare module 'vitest/browser' {
  interface LocatorSelectors {
    getByCss(selector: string): Locator;
  }
}
