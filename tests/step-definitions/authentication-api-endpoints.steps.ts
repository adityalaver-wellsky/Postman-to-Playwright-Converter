import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

// Step covered by common-steps: I set request header "Content-Type" to "application/json"
// Step covered by common-steps: I set request header "Accept" to "application/json"
// Step covered by common-steps: I set request body to:
// AI-generated for: """
I'm sorry, but it seems like your message was cut off. Could you please provide the complete Gherkin step for which you need the TypeScript step definition?

// AI-generated for: {
  "email": "user@example.com",
  "password": "password123"
}
```typescript
import { Given } from '@cucumber/cucumber';
import { APIRequestContext } from '@playwright/test';

Given('the user authenticates with the following credentials:', async function (dataTable) {
  const credentials = dataTable.rowsHash();
  const email = credentials['email'];
  const password = credentials['password'];

  const request: APIRequestContext = this.request;

  const response = await request.post('/auth/login', {
    data: {
      email,
      password
    }
  });

  this.authResponse = await response.json();
});
```

// Step covered by common-steps: I send a POST request to "{{baseUrl}}/api/auth/login"
// Step covered by common-steps: the response status should be 200
// Step covered by common-steps: the response body should contain field "token"
// Step covered by common-steps: the response field "token" should equal "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
// Step covered by common-steps: the response body should contain field "expires_at"
// Step covered by common-steps: the response field "expires_at" should equal "2023-01-02T00:00:00Z"
// Step covered by common-steps: I set request header "Authorization" to "Bearer {{authToken}}"
// Step covered by common-steps: I send a POST request to "{{baseUrl}}/api/auth/logout"
// Step covered by common-steps: the response status should be 204
