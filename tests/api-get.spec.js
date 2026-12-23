const { test, expect } = require('@playwright/test');

const apiUri = process.env.API_URI || 'https://reqres.in/api/users/2';

test.describe('Reqres GET API', () => {
  test('GET user 2 returns a successful JSON response', async ({ request }) => {
    // 1. Use the configured API endpoint, defaulting to Reqres user 2.
    // 2. Send an HTTP GET request to the configured endpoint with Playwright's API request fixture.
    const response = await request.get(apiUri);

    // 3. Verify that the response is successful (2xx).
    expect(response.ok(), 'GET request should return a 2xx status').toBe(true);

    // 4. Verify that the response body contains valid JSON.
    await response.json();
  });
});
