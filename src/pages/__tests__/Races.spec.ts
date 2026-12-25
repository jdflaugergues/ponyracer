import { mount } from '@vue/test-utils';
import { describe, expect, MockedObject, test, vi } from 'vitest';
import { page } from 'vitest/browser';
import { defineComponent } from 'vue';
import { useRaceService } from '@/composables/RaceService';
import { RaceModel } from '@/models/RaceModel';
import Races from '@/pages/Races.vue';

const mockRaceService = {
  list: vi.fn<(status: 'PENDING' | 'RUNNING' | 'FINISHED') => Promise<Array<RaceModel>>>().mockName('RaceService.list')
} as MockedObject<ReturnType<typeof useRaceService>>;
vi.mock(import('@/composables/RaceService'), () => ({
  useRaceService: () => mockRaceService
}));

const AsyncWrapper = defineComponent({
  components: { Races },
  template: `<Suspense><Races/></Suspense>`
});

function mountRaces() {
  mount(AsyncWrapper, { attachTo: document.body });
  return {
    raceTitles: page.getByRole('heading', { level: 2 }),
    alert: page.getByRole('alert')
  };
}

describe('Races.vue', () => {
  test('should display every race name in a title', async () => {
    mockRaceService.list.mockResolvedValue([
      { name: 'London', startInstant: '2020-02-18T08:02:00Z' },
      { name: 'New York', startInstant: '2020-02-18T08:03:00Z' }
    ] as Array<RaceModel>);
    const tester = mountRaces();
    // You should have an `h2` element per race in your template
    await expect.element(tester.raceTitles).toHaveLength(2);

    // No alert should be displayed
    await expect.element(tester.alert).not.toBeInTheDocument();
  });
});
