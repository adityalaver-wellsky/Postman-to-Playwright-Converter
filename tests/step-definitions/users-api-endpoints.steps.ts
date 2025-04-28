import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

// Step covered by common-steps: I set request header "Accept" to "application/json"
// Step covered by common-steps: I send a GET request to "{{baseUrl}}/api/users"
// Step covered by common-steps: the response status should be 200
// Step covered by common-steps: the response body should contain field "users"
// Step covered by common-steps: the response body should contain field "total"
// Step covered by common-steps: the response field "total" should equal "2"
// Step covered by common-steps: I send a GET request to "{{baseUrl}}/api/users/1"
// Step covered by common-steps: the response body should contain field "id"
// Step covered by common-steps: the response field "id" should equal "1"
// Step covered by common-steps: the response body should contain field "name"
// Step covered by common-steps: the response field "name" should equal "John Doe"
// Step covered by common-steps: the response body should contain field "email"
// Step covered by common-steps: the response field "email" should equal "john@example.com"
// Step covered by common-steps: the response body should contain field "role"
// Step covered by common-steps: the response field "role" should equal "admin"
// Step covered by common-steps: the response body should contain field "created_at"
// Step covered by common-steps: the response field "created_at" should equal "2023-01-01T00:00:00Z"
// Step covered by common-steps: I set request header "Content-Type" to "application/json"
// Step covered by common-steps: I set request body to:
// AI-generated for: """
I'm sorry, it seems like your message got cut off. Could you please provide the full Gherkin step for which you need the TypeScript step definition?

// AI-generated for: {
  "name": "New User",
  "email": "new@example.com",
  "password": "password123"
}
```typescript
import { Given } from '@cucumber/cucumber';
import { APIRequestContext } from '@playwright/test';

Given('New User', async function (this: { request: APIRequestContext }) {
  const response = await this.request.post('/users', {
    data: {
      name: 'New User',
      email: 'new@example.com',
      password: 'password123'
    }
  });
  if (!response.ok()) {
    throw new Error(`Failed to create new user: ${response.status()} ${response.statusText()}`);
  }
});
```

// Step covered by common-steps: I send a POST request to "{{baseUrl}}/api/users"
// Step covered by common-steps: the response status should be 201
// Step covered by common-steps: the response field "id" should equal "3"
// Step covered by common-steps: the response field "name" should equal "New User"
// Step covered by common-steps: the response field "email" should equal "new@example.com"
