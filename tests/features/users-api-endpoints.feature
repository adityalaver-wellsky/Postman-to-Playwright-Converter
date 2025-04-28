Feature: Users API Endpoints
  Tests for Users API endpoints

  Background:
    Given I prepare the API request

  Scenario: Get All Users
    Given I set request header "Accept" to "application/json"
    When I send a GET request to "{{baseUrl}}/api/users"
    Then the response status should be 200
    And the response body should contain field "users"
    And the response body should contain field "total"
    And the response field "total" should equal "2"

  Scenario: Get User by ID
    Given I set request header "Accept" to "application/json"
    When I send a GET request to "{{baseUrl}}/api/users/1"
    Then the response status should be 200
    And the response body should contain field "id"
    And the response field "id" should equal "1"
    And the response body should contain field "name"
    And the response field "name" should equal "John Doe"
    And the response body should contain field "email"
    And the response field "email" should equal "john@example.com"
    And the response body should contain field "role"
    And the response field "role" should equal "admin"
    And the response body should contain field "created_at"
    And the response field "created_at" should equal "2023-01-01T00:00:00Z"

  Scenario: Create User
    Given I set request header "Content-Type" to "application/json"
    Given I set request header "Accept" to "application/json"
    Given I set request body to:
      """
    {
  "name": "New User",
  "email": "new@example.com",
  "password": "password123"
}
      """
    When I send a POST request to "{{baseUrl}}/api/users"
    Then the response status should be 201
    And the response body should contain field "id"
    And the response field "id" should equal "3"
    And the response body should contain field "name"
    And the response field "name" should equal "New User"
    And the response body should contain field "email"
    And the response field "email" should equal "new@example.com"
    And the response body should contain field "created_at"
    And the response field "created_at" should equal "2023-01-01T00:00:00Z"
