import { mount } from '@vue/test-utils';
import { beforeEach, describe, expect, MockedObject, test, vi } from 'vitest';
import { page } from 'vitest/browser';
import App from '@/App.vue';
import Alert from '@/components/Alert.vue';
import { useRaceService } from '@/composables/RaceService';
import { RaceModel } from '@/models/RaceModel';

const mockRaceService = {
  list: vi.fn<(status: 'PENDING' | 'RUNNING' | 'FINISHED') => Promise<Array<RaceModel>>>().mockName('RaceService.list')
} as MockedObject<ReturnType<typeof useRaceService>>;
vi.mock(import('@/composables/RaceService'), () => ({
  useRaceService: () => mockRaceService
}));

function mountApp() {
  mount(App, {
    attachTo: document.body,
    global: {
      components: {
        Alert
      }
    }
  });
  return {
    title: page.getByRole('heading', { level: 1 }),
    navbar: page.getByRole('navigation'),
    raceTitles: page.getByRole('heading', { level: 2 })
  };
}

describe('App.vue', () => {
  let tester: ReturnType<typeof mountApp>;

  beforeEach(() => {
    mockRaceService.list.mockResolvedValue([
      { name: 'London', startInstant: '2020-02-18T08:02:00Z' },
      { name: 'New York', startInstant: '2020-02-18T08:03:00Z' }
    ] as Array<RaceModel>);
    tester = mountApp();
  });

  test('renders a title', async () => {
    await expect.element(tester.title).toHaveTextContent('Ponyracer');
  });

  test('renders the navbar', async () => {
    // Maybe you forgot to add <Navbar/> in your App.vue component
    await expect.element(tester.navbar).toBeVisible();
  });

  test('renders the races list', async () => {
    // Maybe you forgot to add <Races/> in your App.vue component
    await expect.element(tester.raceTitles).toHaveLength(2);
  });
});
