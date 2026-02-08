import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('play');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('learn');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('eat');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('walk');
  await page.getByTestId('text-input').press('Enter');
  await page.getByRole('listitem').filter({ hasText: 'play' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('listitem').filter({ hasText: 'eat' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByRole('listitem').filter({ hasText: 'learn' }).getByTestId('todo-item-toggle').check();
  await page.goto('https://todomvc.com/examples/react/dist/#/completed');
  await page.locator('html').click();
  await page.getByRole('button', { name: 'Clear completed' }).click();
  await page.locator('html').click();
  await page.getByRole('link', { name: 'All' }).click();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.locator('html').click();
  await page.getByTestId('todo-item-label').click();
  await expect(page.getByTestId('todo-item-label')).toContainText('walk for 20 min everday');
  await page.getByText('Part of TodoMVC').click();
});