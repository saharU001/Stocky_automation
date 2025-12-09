Feature: Post & get & put & get Object


    Scenario: Post & get & put & get Object

        Given   I navigate to the API endpoint
        When    I send a POST request to the API endpoint
        Then    the response should be the same as the posted data
        Then    I send a PUT request to the API endpoint
        Then    the response should be the same as the updated data
        Then    I delete the created object