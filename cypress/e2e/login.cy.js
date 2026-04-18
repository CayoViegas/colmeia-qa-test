describe('Fluxo de Autenticação', () => {
  
  it('Bug 001 - Deve autenticar com credenciais válidas e ir direto para o Dashboard', () => {
    cy.login('qa@test.com', '123456');

    cy.url().should('include', '/dashboard');

    cy.contains('Seu login está incorreto').should('not.exist');
  });

  it('Bug 002 - O link "Esqueceu sua senha?" deve possuir uma rota de destino válida', () => {
    cy.visit('https://teste-colmeia-qa.colmeia-corp.com/');
    
    cy.get('a')
      .contains('Esqueceu sua senha?')
      .should('have.attr', 'href')
      .and('not.include', '#')
      .and('not.be.empty');
  });

});