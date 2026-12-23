import { mount } from '@vue/test-utils';
import { describe, expect, test } from 'vitest';
import { page } from 'vitest/browser';
import Races from '@/pages/Races.vue';

function mountRaces() {
  mount(Races, {
    attachTo: document.body
  });
  return {
    raceTitles: page.getByRole('heading', { level: 2 })
  };
}

describe('Races.vue', () => {
  test('should display every race name in a title', async () => {
    const tester = mountRaces();
    // You should have an `h2` element per race in your template
    await expect.element(tester.raceTitles).toHaveLength(2);
  });
});
