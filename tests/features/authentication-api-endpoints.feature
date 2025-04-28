Feature: Authentication API Endpoints
  Tests for Authentication API endpoints

  Background:
    Given I prepare the API request

  Scenario: Login
    Given I set request header "Content-Type" to "application/json"
    Given I set request header "Accept" to "application/json"
    Given I set request body to:
      """
    {
  "email": "user@example.com",
  "password": "password123"
}
      """
    When I send a POST request to "{{baseUrl}}/api/auth/login"
    Then the response status should be 200
    And the response body should contain field "token"
    And the response field "token" should equal "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
    And the response body should contain field "expires_at"
    And the response field "expires_at" should equal "2023-01-02T00:00:00Z"

  Scenario: Logout
    Given I set request header "Authorization" to "Bearer {{authToken}}"
    Given I set request header "Accept" to "application/json"
    When I send a POST request to "{{baseUrl}}/api/auth/logout"
    Then the response status should be 204
