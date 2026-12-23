import { mount } from '@vue/test-utils';
import { describe, expect, test } from 'vitest';
import { page } from 'vitest/browser';
import Race from '@/components/Race.vue';
import { RaceModel } from '@/models/RaceModel';

function mountRace() {
  const raceModel = {
    id: 12,
    name: 'Paris',
    ponies: [
      { id: 1, name: 'Gentle Pie', color: 'YELLOW' },
      { id: 2, name: 'Big Soda', color: 'ORANGE' },
      { id: 3, name: 'Gentle Bottle', color: 'PURPLE' },
      { id: 4, name: 'Superb Whiskey', color: 'GREEN' },
      { id: 5, name: 'Fast Rainbow', color: 'BLUE' }
    ],
    startInstant: '2020-02-18T08:02:00Z'
  } as RaceModel;

  mount(Race, {
    attachTo: document.body,
    props: {
      raceModel
    }
  });

  return {
    raceName: page.getByRole('heading', { level: 2 }),
    raceStartInstant: page.getByCss('p'),
    ponies: page.getByCss('img')
  };
}

describe('Race.vue', () => {
  test('should display a race name and its ponies', async () => {
    const tester = mountRace();
    // You need a h2 element for the race name
    await expect.element(tester.raceName).toHaveTextContent('Paris');

    // You need a p element for the race start instant
    await expect.element(tester.raceStartInstant).toMatchTextContent('ago');

    // You should have one image element per pony
    await expect.element(tester.ponies).toHaveLength(5);
  });
});
