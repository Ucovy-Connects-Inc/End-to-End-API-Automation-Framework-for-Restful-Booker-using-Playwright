import { test, expect } from '@playwright/test';

test('Generate Auth Token', async ({ request }) => {

  const response = await request.post('/auth', {
    data: {
      username: 'admin',
      password: 'password123'
    }
  });

  expect(response.status()).toBe(200);

  const body = await response.json();
  console.log(body);

  expect(body.token).toBeTruthy();
});
