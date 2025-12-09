Feature: API GET Requests
    to test Api Get Requests


Scenario: Send Get Request to api endpoint
    Given I have the endpoint "https://api.restful-api.dev/objects"
    When I send a GET request to the API endpoint
    Then the response status code should be 200
    And the response body should not be empty
    And I send a Bad Request to the API endpoint