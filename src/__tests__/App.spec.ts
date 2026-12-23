import { mount } from '@vue/test-utils';
import { beforeEach, describe, expect, test } from 'vitest';
import { page } from 'vitest/browser';
import App from '@/App.vue';

function mountApp() {
  mount(App, {
    attachTo: document.body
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
