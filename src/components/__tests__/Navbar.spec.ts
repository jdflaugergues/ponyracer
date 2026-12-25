import { mount } from '@vue/test-utils';
import { beforeEach, describe, expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { injectRouterMock } from 'vue-router-mock';
import { createVitestRouterMock } from '@/__tests__/router-mock';
import Navbar from '@/components/Navbar.vue';

function mountNavbar() {
  const mockRouter = createVitestRouterMock({
    routes: [
      { path: '/', name: 'home', component: () => '' },
      { path: '/races', name: 'races', component: () => '' }
    ]
  });
  injectRouterMock(mockRouter);
  mount(Navbar, {
    attachTo: document.body,
    global: { stubs: { RouterLink: false } }
  });
  return {
    navbar: page.getByCss('#navbar'),
    navbarToggler: page.getByCss('.navbar-toggler'),
    homeLink: page.getByRole('link', { name: 'PonyRacer' }),
    links: page.getByRole('link'),
    racesLink: page.getByRole('link', { name: 'Races' })
  };
}

describe('Navbar.vue', () => {
  let tester: ReturnType<typeof mountNavbar>;

  beforeEach(() => {
    tester = mountNavbar();
  });

  test('should toggle the class on click', async () => {
    // The element with the id `#navbar` should have the class `collapse`
    await expect.element(tester.navbar).toHaveClass('navbar-collapse collapse');

    // We should have a `button` element to collapse the menu
    await tester.navbarToggler.click();

    // The element with the id `#navbar` should have not the class `collapse` after a click
    await expect.element(tester.navbar).toHaveClass('navbar-collapse');
  });

  test('should display a link to the home page', async () => {
    // The navbar brand should link to the home page
    await expect.element(tester.homeLink).toBeVisible();

    // The URL of the link is not correct.
    // Maybe you forgot to use `<RouterLink to="/">` or `<RouterLink :to="{ name: 'home' }">`?
    await expect.element(tester.homeLink).toHaveAttribute('href', '/');
  });

  test('should display a link to the races page', async () => {
    // You should have two links in the navbar: one to home and one to the races
    await expect.element(tester.links).toHaveLength(2);

    // The races link should link to the races page
    await expect.element(tester.racesLink).toBeVisible();

    // The URL of the link is not correct.
    // Maybe you forgot to use `<RouterLink to="/races">` or `<RouterLink :to="{ name: 'races' }">`?
    await expect.element(tester.racesLink).toHaveAttribute('href', '/races');
  });
});
