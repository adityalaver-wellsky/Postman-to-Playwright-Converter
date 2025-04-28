Feature: Product API Endpoints
  As an API client
  I want to manage products
  So that I can create, update and delete products

  Background:
    Given I prepare the API request
    And I set request header "Authorization" to "Bearer {{authToken}}"

  Scenario: Get all products
    When I send a GET request to "/api/products"
    Then the response status should be 200
    And the response body should contain field "products"
    And the response body should contain field "total"

  Scenario: Get product by ID
    When I send a GET request to "/api/products/1"
    Then the response status should be 200
    And the response field "id" should equal "1"
    And the response body should contain field "name"
    And the response body should contain field "price"
    And the response body should contain field "description"

  Scenario: Create a new product
    Given I set request body to:
      """
      {
        "name": "New Product",
        "price": 29.99,
        "description": "This is a brand new product",
        "category": "electronics"
      }
      """
    When I send a POST request to "/api/products"
    Then the response status should be 201
    And the response body should contain field "id"
    And the response field "name" should equal "New Product"

  Scenario: Update a product
    Given I set request body to:
      """
      {
        "price": 39.99,
        "description": "Updated product description"
      }
      """
    When I send a PUT request to "/api/products/1"
    Then the response status should be 200
    And the response field "price" should equal "39.99"
    And the response field "description" should equal "Updated product description"

  Scenario: Delete a product
    When I send a DELETE request to "/api/products/1"
    Then the response status should be 204

  Scenario Outline: Filter products by category
    Given I set query parameter "category" to "<category>"
    When I send a GET request to "/api/products"
    Then the response status should be 200
    And the response body should contain field "products"

    Examples:
      | category    |
      | electronics |
      | books       |
      | clothing    |
      | home        |

  Scenario: Search for products
    Given I set query parameter "q" to "laptop"
    When I send a GET request to "/api/products/search"
    Then the response status should be 200
    And the response body should contain field "products" 