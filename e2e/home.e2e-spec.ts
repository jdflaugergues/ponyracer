import { expect, test } from '@playwright/test';

test.describe('Home page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display a title', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Ponyracer');
    await expect(page.locator('small')).toContainText('Always a pleasure to bet on ponies');
    await expect(page.getByRole('main').getByRole('link', { name: 'Races' })).toHaveAttribute('href', '/races');
  });

  test('should display a navbar', async ({ page }) => {
    const navbar = page.getByRole('navigation');
    await expect(navbar.getByRole('link', { name: 'PonyRacer' })).toHaveAttribute('href', '/');
    await expect(navbar.getByRole('link', { name: 'Races' })).toHaveAttribute('href', '/races');
  });

  test('should display a navbar collapsed on small screen', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    const navbarBrand = page.locator('.navbar-brand');
    await expect(navbarBrand).toBeVisible();
    const navbarLink = page.locator('.nav-link');
    await expect(navbarLink).not.toBeVisible();

    // Toggle the navbar
    const navbarToggler = page.locator('.navbar-toggler');
    await navbarToggler.click();
    await expect(navbarLink).toBeVisible();

    // Toggle the navbar again
    await navbarToggler.click();
    await expect(navbarLink).not.toBeVisible();
  });
});
