import { mount } from '@vue/test-utils';
import { describe, expect, test, beforeEach } from 'vitest';
import { page } from 'vitest/browser';
import Pony from '@/components/Pony.vue';
import { PonyModel } from '@/models/PonyModel';

function mountPony() {
  const ponyModel: PonyModel = {
    id: 1,
    name: 'Fast Rainbow',
    color: 'PURPLE'
  };

  const wrapper = mount(Pony, {
    attachTo: document.body,
    props: {
      ponyModel
    }
  });

  return {
    wrapper,
    image: page.getByRole('img'),
    figure: page.getByRole('figure'),
    caption: page.getByCss('figcaption')
  };
}

describe('Pony.vue', () => {
  let tester: ReturnType<typeof mountPony>;

  beforeEach(() => {
    tester = mountPony();
  });

  test('should display an image and a legend', async () => {
    // You should have an image for the pony
    await expect.element(tester.image).toBeVisible();

    // The `src` attribute of the image is not correct
    await expect.element(tester.image).toHaveAttribute('src', '/images/pony-purple.gif');

    // The `alt` attribute for the image is not correct
    await expect.element(tester.image).toHaveAttribute('alt', 'Fast Rainbow');

    // You should have a `figcaption` element for the pony
    // The `figcaption` element should display the pony's name
    await expect.element(tester.caption).toHaveTextContent('Fast Rainbow');
  });

  test('should emit an event on click', async () => {
    // You should have a `figure` element for the pony
    await expect.element(tester.figure).toBeVisible();
    expect(
      window.getComputedStyle(tester.figure.element()).getPropertyValue('padding-top'),
      'You must apply some styles to the `figure` element'
    ).toBe('3px');

    await tester.figure.click();

    // You may have forgotten the click handler on the `figure` element
    // or to emit the `ponySelected` event in the click handler
    expect(tester.wrapper.emitted('ponySelected')?.at(0)).toStrictEqual([]);
  });
});
