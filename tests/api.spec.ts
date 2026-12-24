import { test, expect } from '@playwright/test';

const BASE_URL = 'https://dummyjson.com';

test.describe('API Testing with Playwright', () => {
  test('GET /posts/1 - should return status 200 and valid post data', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts/1`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.title).toBeTruthy();
  });

  test('POST /posts/add - should create a new post and return 201', async ({ request }) => {
    const newPost = {
      title: 'Playwright API Test',
      userId: 1,
    };

    const response = await request.post(`${BASE_URL}/posts/add`, {
      data: newPost,
    });

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body.title).toBe(newPost.title);
    expect(body.userId).toBe(newPost.userId);
    expect(body).toHaveProperty('id');
  });
});