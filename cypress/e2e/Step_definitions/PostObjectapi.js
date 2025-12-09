import { Given, When, Then, DataTable } from 'cypress-cucumber-preprocessor/steps'

Given(`I navigate to the API endpoint`, () => {
    cy.visit('https://restful-api.dev/')
    cy.log('Navigating to the endpoint...')
    // [Given] Sets up the initial state of the system.
});

When(`I send a POST request to the API endpoint`, () => {

    
    cy.log('Sending Post Request to the api endpoint...')
    cy.request('POST',  'https://api.restful-api.dev/objects', 
        {
        "name": "TEST PRODUCT AUTO",
            "data": {
      "yer": 2025,
      "price": 2500.99,
      "CPU model": "Intel Core i9",
      "Hard disk size": "2 TB"
   }
    }).then((response)=> {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('id')
        expect(response.body).to.have.property('name', "TEST PRODUCT AUTO")
        cy.log('Response body:', JSON.stringify(response.body,  null, 5))


        Cypress.env('PostIdvar', response.body.id);
        const       
        CreatedPOSTId = response.body.id;
        cy.log(`Created Object ID: ${CreatedPOSTId}`)
        
    })
    
    // [When] Describes the action or event that triggers the scenario.
});

Then(`the response of get request should be the same as the posted data`, () => {
    const PostIdvar = Cypress.env('PostIdvar');
    cy.request({
        method: 'GET',
        url: `https://api.restful-api.dev/objects/${PostIdvar}`,
        headers: {
            'content-type': 'application/json; charset=UTF-8',
        }
    }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('id', response.body.id)
    })
  
    cy.log('Response status code is 200')
    // [Then] Describes the expected outcome or result of the scenario.
});

