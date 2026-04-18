describe('Dashboard e Navegação', () => {
  beforeEach(() => {
    cy.login('qa@test.com', '123456');

    // Workaround para o Bug 001, forçando a entrada no sistema
    cy.contains('Continuar').should('be.visible').click();
  })

  it('Bug 008 - O menu "Colmeia Forms" deve renderizar a página correspondente', () => {
    cy.get('.p-2 > .flex').click();
    cy.contains('Colmeia Forms').click();

    cy.url().should('include', '/colmeia-forms');

    cy.get('form, h1, h2').should('exist');
  });

  it('Bug 009 - O botão "Candidato" deve possuir uma ação configurada', () => {
    cy.contains('Candidato').should('have.attr', 'href');
  });

});