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
      "year": 2025,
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
        
    })// [When] Describes the action or event that triggers the scenario.
});

Then(`the response should be the same as the posted data`, () => {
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

Then(`I send a PUT request to the API endpoint`, () => {
    const PostIdvar = Cypress.env('PostIdvar');
    
    cy.request('PUT', `https://api.restful-api.dev/objects/${PostIdvar}`, {
        "name" : "TEST PRODUCT AUTO UPDATED",
        "data" : {
            "year" : 2026,
            "price" : 2700.99,
            "CPU model": "Cypress auto API",
            "Hard disk size" : "5 TB",
            "color" : "gold"
        }
    }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('id')
        expect(response.body).to.have.property('name', "TEST PRODUCT AUTO UPDATED")
        expect(response.body.data).to.have.property('year', 2026)
        expect(response.body.data).to.have.property('price',2700.99)
        expect(response.body.data).to.have.property('CPU model', 'Cypress auto API')
        expect(response.body.data).to.have.property('Hard disk size', '5 TB')
        cy.log('response body:', JSON.stringify(response.body,  null, 5))
    }
)
// [Then] Describes the expected outcome or result of the scenario.
});

Then(`the response should be the same as the updated data`, () => {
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
        expect(response.body).to.have.property('name', "TEST PRODUCT AUTO UPDATED")
        expect(response.body.data).to.have.property('year', 2026)
        expect(response.body.data).to.have.property('price',2700.99)
        expect(response.body.data).to.have.property('CPU model', 'Cypress auto API')
        expect(response.body.data).to.have.property('Hard disk size', '5 TB')
        expect(response.body.data).to.have.property('color', 'gold')

    })
  
    cy.log('Response status code is 200')
    // [Then] Describes the expected outcome or result of the scenario.
});

Then(`the response should be the same as the updated data`, () => {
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
        expect(response.body).to.have.property('name', "TEST PRODUCT AUTO UPDATED")
        expect(response.body.data).to.have.property('year', 2026)
        expect(response.body.data).to.have.property('price',2700.99)
        expect(response.body.data).to.have.property('CPU model', 'Cypress auto API')
        expect(response.body.data).to.have.property('Hard disk size', '5 TB')
        expect(response.body.data).to.have.property('color', 'gold')

    })
  
    cy.log('Response status code is 200')
    // [Then] Describes the expected outcome or result of the scenario.
});

Then(`I delete the created object`, () => {
    const PostIdvar = Cypress.env('PostIdvar');
    cy.request({
        method: 'DELETE',
        url: `https://api.restful-api.dev/objects/${PostIdvar}`,
        headers: {
            'content-type': 'application/json; charset=UTF-8',
        }
    }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('message', `Object with id = ${PostIdvar} has been deleted.`)
    })
  
    cy.log('Response status code is 200')
    // [Then] Describes the expected outcome or result of the scenario.
});

