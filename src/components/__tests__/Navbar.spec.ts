import { mount } from '@vue/test-utils';
import { beforeEach, describe, expect, test } from 'vitest';
import { page } from 'vitest/browser';
import Navbar from '@/components/Navbar.vue';

function mountNavbar() {
  mount(Navbar, {
    attachTo: document.body
  });
  return {
    navbar: page.getByCss('#navbar'),
    navbarToggler: page.getByCss('.navbar-toggler')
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
});
