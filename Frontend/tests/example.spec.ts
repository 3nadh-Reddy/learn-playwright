import { test, expect } from '@playwright/test';

const appUrl = 'http://localhost:5173';

test.describe('MindOverflow guest flows', () => {
  test('loads the app with correct title and login heading', async ({ page }) => {
    await page.goto(`${appUrl}/Login`);
    await expect(page).toHaveTitle(/MindOverflow/i);
    await expect(page.getByRole('heading', { name: 'Welcome Back!' })).toBeVisible();
  });

  test('redirects unauthenticated admin route access to login', async ({ page }) => {
    await page.goto(`${appUrl}/Admin/Home`);
    await expect(page).toHaveURL(/\/Login$/);
    await expect(page.getByRole('heading', { name: 'Welcome Back!' })).toBeVisible();
  });

  test('shows guest navbar with Login and Sign Up links', async ({ page }) => {
    await page.goto(`${appUrl}/User/Home`);
    await expect(page.getByRole('link', { name: 'Login' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sign Up' })).toBeVisible();
  });

  test('navigates from login page to register page', async ({ page }) => {
    await page.goto(`${appUrl}/Login`);
    await page.getByRole('link', { name: 'Register here' }).click();
    await expect(page).toHaveURL(/\/Register$/);
    await expect(page.getByRole('heading', { name: 'Create Account' })).toBeVisible();
  });

  test('shows alert when login is submitted without email', async ({ page }) => {
    await page.goto(`${appUrl}/Login`);
    await page.getByLabel('Password').fill('any-password');

    page.on('dialog', async (dialog) => {
      expect(dialog.message()).toBe('Please enter your email.');
      await dialog.accept();
    });

    await page.getByRole('button', { name: 'Login' }).click();
  });

  test('shows alert when register passwords do not match', async ({ page }) => {
    await page.goto(`${appUrl}/Register`);
    await page.getByLabel('Email').fill('test@example.com');
    await page.getByLabel('Username').fill('tester');
    await page.getByLabel('Password').fill('password123');
    await page.getByLabel('Confirm Password').fill('different456');

    page.on('dialog', async (dialog) => {
      expect(dialog.message()).toBe('Passwords do not match.');
      await dialog.accept();
    });

    await page.getByRole('button', { name: 'Register' }).click();
  });
});
