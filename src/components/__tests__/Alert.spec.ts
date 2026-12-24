import { mount } from '@vue/test-utils';
import { describe, expect, test } from 'vitest';
import { page } from 'vitest/browser';
import Alert from '@/components/Alert.vue';

function mountAlert() {
  const wrapper = mount(Alert, {
    attachTo: document.body,
    props: {
      variant: 'danger',
      dismissible: false
    },
    slots: {
      default: 'Hello'
    }
  });

  return {
    wrapper,
    alert: page.getByRole('alert'),
    button: page.getByRole('button', { name: 'Close' })
  };
}

describe('Alert.vue', () => {
  test('should display the alert content', async () => {
    const tester = mountAlert();

    // It should display the alert content with a `<slot></slot>`
    await expect.element(tester.alert).toHaveTextContent('Hello');
  });

  test('should have the correct CSS classes', async () => {
    const tester = mountAlert();

    // The alert should always have the CSS class `alert`
    await expect.element(tester.alert).toHaveClass('alert');

    // The alert should have the CSS classes `alert alert-danger` for the `danger` variant
    await expect.element(tester.alert).toHaveClass('alert-danger');

    await tester.wrapper.setProps({ variant: 'success' });

    // The alert should have the CSS classes `alert alert-success` for the `success` variant
    await expect.element(tester.alert).toHaveClass('alert-success');
    // The alert should not have the CSS class `alert-dismissible` if not dismissible
    await expect.element(tester.alert).not.toHaveClass('alert-dismissible');

    await tester.wrapper.setProps({ variant: 'success', dismissible: true });

    // The alert should have the CSS classes `alert alert-success` for the `success` variant
    await expect.element(tester.alert).toHaveClass('alert-success');
    // The alert should have the CSS class `alert-dismissible` if dismissible
    await expect.element(tester.alert).toHaveClass('alert-dismissible');
  });

  test('should be dismissible', async () => {
    const tester = mountAlert();

    // The dismiss button should not be shown
    // if the alert is not dismissible
    await expect.element(tester.button).not.toBeInTheDocument();

    await tester.wrapper.setProps({ dismissible: true });

    // The dismiss button should be shown
    // if the alert is dismissible
    await expect.element(tester.button).toBeVisible();

    // It should emit a dismiss event when clicking on it
    await tester.button.click();

    expect(tester.wrapper.emitted('dismissed')?.at(0)).toStrictEqual([]);
  });
});
