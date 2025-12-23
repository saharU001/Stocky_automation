import { Given, Then,  } from 'cypress-cucumber-preprocessor/steps'
import addnewemployeeelements from '../Page_objects/Addnewemployeeelements'
import dashboardElements    from '../Page_objects/DashboardObjects'

Given(`I navigate to Add employee page`, () => {
    cy.get(dashboardElements.Btnmenu_employee).should('be.visible').click()
    cy.get(addnewemployeeelements.addEmployeeButton).should('be.visible').click()
    cy.get(addnewemployeeelements.create_employee_form).should('be.visible').screenshot()

    // [Given] Sets up the initial state of the system.
});

Then(`I should be able to add a new employee with valid details`, () => {
    const prenom = `user_${Math.random().toString(36).substring(2, 10)}`;
    const nom = `user_${Math.random().toString(36).substring(2, 10)}`;
    const email = `user_${Math.random().toString(36).substring(2, 10)}@test.com`
    const username = `user_${Math.random().toString(36).substring(2, 10)}Autouser`
    const countrycode = "216"
    const phonenumber = Math.floor(10000000 + Math.random() * 90000000).toString()

    cy.get(addnewemployeeelements.prenom_input).type(prenom)
    cy.get(addnewemployeeelements.nom_input).type(nom)
    cy.get(addnewemployeeelements.email).type(email)
    cy.get(addnewemployeeelements.username_input).type(username)
    cy.get(addnewemployeeelements.input_country_code).type(countrycode)
    cy.get(addnewemployeeelements.input_phone_number).type(phonenumber)
    cy.get(addnewemployeeelements.input_job_title).type('coursier')
    cy.get(addnewemployeeelements.select_employement_category_trigger).click()
    cy.get(addnewemployeeelements.categories_listbox).should('be.visible').then($options => {
        const count = $options.length;
        const randomIndex = Math.floor(Math.random() * count);

        cy.wrap($options[randomIndex]).click()
    })


    cy.get(addnewemployeeelements.contract_type_trigger).click()
    cy.get(addnewemployeeelements.Contracts_listbox).scrollIntoView().then($options =>{
        const count = $options.length;
        const randomIndex = Math.floor(Math.random() * count);

        cy.wrap($options[randomIndex]).click()



    cy.get(addnewemployeeelements.btn_submit_newemployee).scrollIntoView().click()
    cy.contains(addnewemployeeelements.profilname, nom).should('be.visible'), {timeout: 10000}
})})
