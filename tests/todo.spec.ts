import { test, expect } from '@playwright/test';
import { TodoPage } from './pages/todoPage';

test.describe('Angular Todo App - E2E', () => {
  let pageModel: TodoPage;

  test.beforeEach(async ({ page }) => {
    pageModel = new TodoPage(page);
    await pageModel.goto();
  });

  test('Add a new task', async () => {
    const title = `Buy milk ${Date.now()}`;
    await pageModel.addTask(title);
    await expect(pageModel.getTaskByTitle(title)).toBeVisible();
  });

  test('Do not add empty task', async () => {
    const before = await pageModel.countTasks();
    await pageModel.newInput.fill('');
    await pageModel.addButton.click();
    const after = await pageModel.countTasks();
    expect(after).toBe(before);
  });

  test('Toggle completion updates UI', async () => {
    const title = `Complete me ${Date.now()}`;
    await pageModel.addTask(title);
    await pageModel.toggleTask(title);
    const titleLocator = pageModel.page.locator('.task-title', { hasText: title }).first();
    await expect(titleLocator).toHaveClass(/completed/);
  });

  test('Edit existing task', async () => {
    const oldTitle = `Old title ${Date.now()}`;
    const newTitle = `New title ${Date.now()}`;
    await pageModel.addTask(oldTitle);
    await pageModel.editTask(oldTitle, newTitle);
    await expect(pageModel.getTaskByTitle(newTitle)).toBeVisible();
  });

  test('Delete a task', async () => {
    const title = `To be deleted ${Date.now()}`;
    await pageModel.addTask(title);
    await pageModel.deleteTask(title);
    const locator = pageModel.page.locator('.task-title', { hasText: title });
    await expect(locator).toHaveCount(0);
  });

  test('Filters show correct tasks', async () => {
    const active = `task-active-${Date.now()}`;
    const completed = `task-completed-${Date.now()}`;
    await pageModel.addTask(active);
    await pageModel.addTask(completed);
    await pageModel.toggleTask(completed);
    await pageModel.applyFilter('Active');
    await expect(pageModel.getTaskByTitle(active)).toBeVisible();
    await expect(pageModel.getTaskByTitle(completed)).not.toBeVisible();
    await pageModel.applyFilter('Completed');
    await expect(pageModel.getTaskByTitle(completed)).toBeVisible();
  });

  test('Handles very long title', async () => {
    const long = 'x'.repeat(2000);
    const title = `long-${Date.now()}-${long}`;
    await pageModel.addTask(title);
    await expect(pageModel.getTaskByTitle(title)).toBeVisible();
  });

  test('Rapid add and delete stays stable', async () => {
    const prefix = `r${Date.now()}-`;
    // Rapidly add several tasks
    for (let i = 0; i < 5; i++) {
      await pageModel.addTask(`${prefix}${i}`);
    }
    // small delay to let UI settle before deletions
    await pageModel.page.waitForTimeout(200);
    // Delete them
    for (let i = 0; i < 5; i++) {
      await pageModel.deleteTask(`${prefix}${i}`);
    }
    // Ensure none of the prefixed tasks remain
    for (let i = 0; i < 5; i++) {
      const locator = pageModel.page.locator('.task-title', { hasText: `${prefix}${i}` });
      await expect(locator).toHaveCount(0);
    }
  });
});
