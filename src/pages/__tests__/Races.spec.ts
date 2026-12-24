import { mount } from '@vue/test-utils';
import { describe, expect, MockedObject, test, vi } from 'vitest';
import { page } from 'vitest/browser';
import Alert from '@/components/Alert.vue';
import { useRaceService } from '@/composables/RaceService';
import { RaceModel } from '@/models/RaceModel';
import Races from '@/pages/Races.vue';

const mockRaceService = {
  list: vi.fn<(status: 'PENDING' | 'RUNNING' | 'FINISHED') => Promise<Array<RaceModel>>>().mockName('RaceService.list')
} as MockedObject<ReturnType<typeof useRaceService>>;
vi.mock(import('@/composables/RaceService'), () => ({
  useRaceService: () => mockRaceService
}));

function mountRaces() {
  mount(Races, {
    attachTo: document.body,
    global: {
      components: {
        Alert
      }
    }
  });
  return {
    raceTitles: page.getByRole('heading', { level: 2 }),
    alert: page.getByRole('alert')
  };
}

describe('Races.vue', () => {
  test('should render races and no alert', async () => {
    mockRaceService.list.mockResolvedValue([
      { name: 'London', startInstant: '2020-02-18T08:02:00Z' },
      { name: 'New York', startInstant: '2020-02-18T08:03:00Z' }
    ] as Array<RaceModel>);
    const tester = mountRaces();
    // You should have an `h2` element per race in your template
    await expect.element(tester.raceTitles).toHaveLength(2);
    await expect.element(tester.alert).not.toBeInTheDocument();
  });

  test('should display a closable alert in case of error', async () => {
    mockRaceService.list.mockRejectedValue(new Error('oops'));
    const tester = mountRaces();
    await expect.element(tester.raceTitles).toHaveLength(0);
    await expect.element(tester.alert).toBeVisible();
    await expect.element(tester.alert).toMatchTextContent('An error occurred while loading');
    await tester.alert.getByRole('button').click();
    await expect.element(tester.alert).not.toBeInTheDocument();
  });
});
