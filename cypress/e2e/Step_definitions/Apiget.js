import { Given, When, Then, DataTable } from 'cypress-cucumber-preprocessor/steps'

Given(`I have the endpoint {string}`, (arg0) => {

    cy.log('Setting up endpoint')
    
    })
    // [Given] Sets up the initial state of the system.


When(`I send a GET request to the API endpoint`, () => {
    cy.request({
        methode: 'GET',
        url: 'https://api.restful-api.dev/objects',
        headers: {
            'content-type': 'application/json; charset=UTF-8',
        }
        
        // 'auth': {
        //     'user': 'username',
        //     'pass': 'password',
        //     'bearer': 'bearerToken'
        // }
    })
        .then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.not.be.empty
            expect(response.body).to.be.an('array')
        const colors = response.body.map(item => item.data?.color || item.data?.Color || item.data?.['Strap Colour'])
            .filter(Boolean)
        cy.log('Extracted Colors', colors)
        cy.log('Response body:', JSON.stringify(response.body, null, 5))
        
        colors.forEach((color, index)=> {
                cy.log(`Color ${index + 1}: ${color}`)
        })
        })
    // [When] Describes the action or event that triggers the scenario.
});

Then(`the response status code should be {int}`, (arg0) => {
    cy.log('Response is 200')
    // [Then] Describes the expected outcome or result of the scenario.
})

Then(`the response body should not be empty`, () => {
    cy.log('Reponse is not empty')
    // [Then] Describes the expected outcome or result of the scenario.
});

Then(`I send a Bad Request to the API endpoint`, () => {
    cy.request({
        methode: 'GET',
        url: 'https://api.restful-api.dev/objects&id',
        failOnStatusCode: false,
        headers: {
            'content-type': 'application/json; charset=UTF-8',
        }
        
        // 'auth': {
        //     'user': 'username',
        //     'pass': 'password',
        //     'bearer': 'bearerToken'
        // }
    })
        .then((response) => {
            expect(response.status).to.eq(404)
        })
    // [Then] Describes the expected outcome or result of the scenario.
});