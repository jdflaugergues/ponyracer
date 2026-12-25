/* eslint-disable vue/one-component-per-file */
import { mount } from '@vue/test-utils';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { page } from 'vitest/browser';
import { defineComponent } from 'vue';
import { injectRouterMock, RouterMock } from 'vue-router-mock';
import { createVitestRouterMock } from './router-mock';
import App from '@/App.vue';
import Alert from '@/components/Alert.vue';

const HelloComponent = defineComponent({
  async setup() {
    const { promise, resolve } = Promise.withResolvers<undefined>();
    setTimeout(resolve, 50);
    await promise;
    return {};
  },
  template: 'Hello'
});
const ErrorComponent = defineComponent({
  async setup() {
    const { promise, resolve } = Promise.withResolvers<undefined>();
    setTimeout(resolve, 50);
    await promise;
    throw new Error('Oops');
  },
  template: 'Error'
});
let mockRouter: RouterMock;

function mountApp(stubs = {}) {
  mockRouter = createVitestRouterMock({
    routes: [
      { path: '/', component: HelloComponent },
      { path: '/error', component: ErrorComponent }
    ]
  });
  injectRouterMock(mockRouter);
  mount(App, {
    attachTo: document.body,
    global: {
      components: {
        Alert
      },
      stubs
    }
  });
  return {
    navbar: page.getByRole('navigation'),
    loading: page.getByRole('status'),
    hello: page.getByText('Hello'),
    alert: page.getByRole('alert')
  };
}

describe('App.vue', () => {
  let tester: ReturnType<typeof mountApp>;

  beforeEach(() => {
    tester = mountApp();
  });

  test('renders the navbar', async () => {
    // Maybe you forgot to add <Navbar/> in your App.vue component
    await expect.element(tester.navbar).toBeVisible();
  });

  test('renders the router view inside a Suspense component', async () => {
    tester = mountApp({
      RouterView: false
    });
    await mockRouter.push('/');

    // Loading state should be displayed
    await expect.element(tester.loading).toBeVisible();

    // Then the loading state should disappear and the component should be displayed
    await expect.element(tester.loading).not.toBeInTheDocument();
    await expect.element(tester.hello).toBeVisible();
  });

  test('renders an error if router view does not load', async () => {
    vi.spyOn(console, 'warn').mockReturnValue();
    tester = mountApp({
      RouterView: false
    });
    await mockRouter.push('/error');

    // Loading state should be displayed
    await expect.element(tester.loading).toBeVisible();

    // Then the loading state should disappear and the error should be displayed
    await expect.element(tester.loading).not.toBeInTheDocument();
    await expect.element(tester.alert).toBeVisible();
    await expect.element(tester.alert).toMatchTextContent('An error occurred while loading');

    // The alert should be dismissed when the user clicks on it
    await tester.alert.getByRole('button', { name: 'Close' }).click();

    await expect.element(tester.alert).not.toBeInTheDocument();
  });
});
