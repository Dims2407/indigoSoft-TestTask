import { test, expect } from '@playwright/test';

const API_BASE = 'https://jsonplaceholder.typicode.com';

test.describe('JSONPlaceholder API - sanity checks', () => {
  test('Create todo returns 201 and generated id', async ({ request }) => {
    const payload = { title: 'api-test-task', completed: false, userId: 1 };
    const res = await request.post(`${API_BASE}/todos`, { data: payload });
    expect(res.status()).toBe(201);
    const body = await res.json();
    console.log('POST response:', body);
    expect(body).toHaveProperty('id');
    expect(body.title).toBe(payload.title);
  });

  test('Get todo returns 200 and correct schema', async ({ request }) => {
    const res = await request.get(`${API_BASE}/todos/1`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toMatchObject({ id: 1 });
    expect(body).toHaveProperty('title');
    expect(typeof body.completed).toBe('boolean');
  });

  test('Update todo returns 200 and reflects changes', async ({ request }) => {
    const update = { title: 'updated-via-api', completed: true };
    const res = await request.put(`${API_BASE}/todos/1`, { data: update });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.title).toBe(update.title);
    expect(body.completed).toBe(update.completed);
  });

  test('Delete todo returns 200', async ({ request }) => {
    const res = await request.delete(`${API_BASE}/todos/1`);
    // JSONPlaceholder returns empty object and status 200
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toEqual({});
  });
});
