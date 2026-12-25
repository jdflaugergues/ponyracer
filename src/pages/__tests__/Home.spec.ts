import { mount } from '@vue/test-utils';
import { beforeEach, describe, expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { injectRouterMock } from 'vue-router-mock';
import { createVitestRouterMock } from '@/__tests__/router-mock';
import Home from '@/pages/Home.vue';

function mountHome() {
  const mockRouter = createVitestRouterMock({
    routes: [{ path: '/races', name: 'races', component: () => '' }]
  });
  injectRouterMock(mockRouter);
  mount(Home, {
    attachTo: document.body,
    global: {
      stubs: {
        RouterLink: false
      }
    }
  });
  return {
    title: page.getByRole('heading', { level: 1 }),
    link: page.getByRole('link')
  };
}

describe('Home.vue', () => {
  let tester: ReturnType<typeof mountHome>;

  beforeEach(() => {
    tester = mountHome();
  });

  test('should display the title', async () => {
    // You should have an `h1` element to display the title
    await expect.element(tester.title).toBeVisible();
    await expect.element(tester.title).toMatchTextContent('Ponyracer');
    // You should have the `small` element inside the `h1` element
    const subtitle = tester.title.getByCss('small');
    await expect.element(subtitle).toBeVisible();
    await expect.element(subtitle).toHaveTextContent('Always a pleasure to bet on ponies');
  });

  test('display a link to go to the races page', async () => {
    // You should have an `a` element to display the link to the races page
    await expect.element(tester.link).toBeVisible();
    // The link should have a text
    await expect.element(tester.link).toHaveTextContent('Races');

    // The URL of the link is not correct.
    // Maybe you forgot to use `<RouterLink to="/races">` or `<RouterLink :to="{ name: 'races' }">`?
    await expect.element(tester.link).toHaveAttribute('href', '/races');
  });
});
