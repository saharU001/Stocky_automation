Feature: Post Object


    Scenario: Add new Object to the API

        Given   I navigate to the API endpoint
        When    I send a POST request to the API endpoint
        Then    the response of get request should be the same as the posted data
        