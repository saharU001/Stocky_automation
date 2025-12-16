import { Given, When, Then,  } from 'cypress-cucumber-preprocessor/steps'
import dashboardElements from '../Page_objects/DashboardObjects';


Then(`Dashboard elements should load successfully`, () => {
    cy.log('Verifying Dashboard Elements...')
    cy.get(dashboardElements.site_light_config).should('be.visible').screenshot()
    cy.get(dashboardElements.Dashboardbtn).should('have.class','active-route').screenshot()
    cy.get(dashboardElements.user_calender_btn).should('be.visible').screenshot()
    cy.get(dashboardElements.user_profile_btn).should('be.visible').screenshot()
    cy.get(dashboardElements.user_messages_btn).should('be.visible').screenshot()
    cy.get(dashboardElements.Cards).should('be.visible').and('contain','Orders')
    cy.get(dashboardElements.Cards).should('be.visible').and('contain','Revenue')
    cy.get(dashboardElements.Cards).should('be.visible').and('contain','Customers')
    cy.get(dashboardElements.Cards).should('be.visible').and('contain','Comments')
    cy.get(dashboardElements.Cards).should('be.visible').and('contain','Recent Sales')
    cy.get(dashboardElements.Cards).should('be.visible').and('contain','Revenue Stream')
    cy.get(dashboardElements.Cards).should('be.visible').and('contain','Best Selling Products')
    cy.get(dashboardElements.Cards).should('be.visible').and('contain','Notifications')
    cy.get(dashboardElements.Btnmenu_employee).should('be.visible').click()
    cy.get(dashboardElements.Btnmenu_employee).should('have.class','active-route').screenshot()
    cy.get(dashboardElements.Dashboardbtn).should('not.have.class','active-route').screenshot()
    cy.get(dashboardElements.Btnmenu_entrpots).should('be.visible').click()
    cy.get(dashboardElements.Btnmenu_entrpots).should('have.class','active-route').screenshot()
    cy.get(dashboardElements.Btnmenu_expositions).should('be.visible').click()
    cy.get(dashboardElements.Btnmenu_expositions).should('have.class', 'active-route').screenshot()
    cy.get(dashboardElements.Btnmenu_produits).should('be.visible').click().screenshot()
    cy.get(dashboardElements.Btnmenu_produits).should('have.class', 'active-route').screenshot()
    cy.screenshot()
    // [Then] Describes the expected outcome or result of the scenario.
});