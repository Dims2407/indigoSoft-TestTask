import { Page, Locator } from '@playwright/test';

export class TodoPage {
  readonly page: Page;
  readonly newInput: Locator;
  readonly addButton: Locator;
  readonly taskList: Locator;
  readonly filters: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newInput = page.getByPlaceholder('What needs to be done?');
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.taskList = page.locator('.task-list');
    this.filters = page.locator('.filters button');
  }

  async goto() {
    await this.page.goto('/');
  }

  async addTask(title: string) {
    await this.newInput.fill(title);
    await this.newInput.press('Enter');
    await this.page.getByText(title).first().waitFor({ state: 'visible' });
  }

  taskItemLocator(title: string) {
    // locate the title text, then climb to the nearest .task-item to avoid stale hasText matches
    const titleLocator = this.page.getByText(title).first();
    return titleLocator.locator('xpath=ancestor::div[contains(@class, "task-item")]').first();
  }

  getTaskByTitle(title: string) {
    return this.page.getByText(title).first();
  }

  async toggleTask(title: string) {
    const item = this.taskItemLocator(title);
    await item.getByRole('checkbox').click();
  }

  async deleteTask(title: string) {
    const item = this.taskItemLocator(title);
    const deleteBtn = item.locator('button.delete-button').first();
    // retry click if element is detached due to rapid UI updates
    for (let i = 0; i < 3; i++) {
      try {
        await deleteBtn.click();
        return;
      } catch (e) {
        try {
          await this.page.waitForTimeout(200);
        } catch (_) {
          // page might be closed — ignore and retry
        }
      }
    }
    await deleteBtn.click();
  }

  async editTask(oldTitle: string, newTitle: string) {
    const item = this.taskItemLocator(oldTitle);
    await item.getByRole('button', { name: 'Edit' }).click();
    const editInput = this.page.locator('.edit-input').first();
    await editInput.waitFor({ state: 'visible' });
    await editInput.fill(newTitle);
    // click the Save button that is a sibling of the edit input
    const saveBtn = editInput.locator('xpath=following-sibling::button')
      .filter({ hasText: 'Save' })
      .first();
    await saveBtn.waitFor({ state: 'visible' });
    await saveBtn.click();
    await this.page.getByText(newTitle).first().waitFor({ state: 'visible' });
  }

  async applyFilter(name: 'All' | 'Active' | 'Completed') {
    await this.filters.getByText(name).click();
  }

  async countTasks() {
    return await this.page.locator('.task-item').count();
  }
}
