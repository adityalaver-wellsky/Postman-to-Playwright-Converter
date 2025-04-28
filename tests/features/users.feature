Feature: User API Endpoints
  As an API client
  I want to manage user resources
  So that I can interact with user data

  Background:
    Given I prepare the API request

  Scenario: Get user profile
    When I send a GET request to "/api/users/profile"
    Then the response status should be 200
    And the response body should contain field "id"
    And the response body should contain field "email"
    And the response body should contain field "name"

  Scenario: Create a new user
    Given I set request body to:
      """
      {
        "name": "John Doe",
        "email": "john.doe@example.com", 
        "password": "securePassword123"
      }
      """
    When I send a POST request to "/api/users"
    Then the response status should be 201
    And the response body should contain field "id"
    And the response field "name" should equal "John Doe"

  Scenario: Update user information
    Given I set request body to:
      """
      {
        "name": "Updated Name"
      }
      """
    When I send a PUT request to "/api/users/1"
    Then the response status should be 200
    And the response field "name" should equal "Updated Name"

  Scenario: Delete a user
    When I send a DELETE request to "/api/users/1"
    Then the response status should be 204

  Scenario Outline: Filter users by status
    Given I set query parameter "status" to "<status>"
    When I send a GET request to "/api/users"
    Then the response status should be 200
    And the response body should contain field "users"

    Examples:
      | status    |
      | active    |
      | inactive  |
      | pending   |

  Scenario: Login and capture authentication token
    Given I set request body to:
      """
      {
        "email": "user@example.com",
        "password": "password123"
      }
      """
    When I send a POST request to "/api/auth/login"
    Then the response status should be 200
    And the response body should contain field "token"
    And I store the value of response field "token" as "authToken" 