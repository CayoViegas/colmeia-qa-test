Cypress.Commands.add('login', (email, password) => {
  cy.visit('https://teste-colmeia-qa.colmeia-corp.com/');
  
  cy.get('input[type="email"]').type(email);
  cy.get('input[type="password"]').type(password);
  
  cy.contains('button', 'Entrar').click(); 
});