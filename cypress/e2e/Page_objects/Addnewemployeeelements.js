const EmployeeElements = {
    addEmployeeButton: '[data-testid="btn-new-employee"] > .p-ripple',
    create_employee_form: 'employee-form[data-testid="employee-form"]',
    prenom_input: 'input[data-testid="input-firstname"]',
    nom_input: 'input[data-testid="input-lastname"]',
    email: 'input[data-testid="input-email"]',
    username_input: 'input[data-testid="input-username"]',
    input_country_code: 'input[data-testid="input-country-code"]',
    input_phone_number: 'input[data-testid="input-phone-number"]',
    input_job_title: 'input[data-testid="input-job-title"]',
    select_employement_category_trigger: 'span[aria-label="Sélectionner la catégorie employé"]',
    categories_listbox: 'ul[aria-label="Option List"]',
    contract_type_trigger: 'span[aria-label="Sélectionner le type de contrat"]',
    btn_submit_newemployee: 'p-button[data-testid="btn-submit"]',
    Contracts_listbox: 'div[data-pc-section="listcontainer"]',
    profilname: '[data-testid="profile-name"]'
}

export default  EmployeeElements;