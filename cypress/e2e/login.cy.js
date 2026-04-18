describe('Fluxo de Autenticação', () => {
  
  it('Bug 001 - Deve autenticar com credenciais válidas e ir direto para o Dashboard', () => {
    cy.login('qa@test.com', '123456');

    cy.url().should('include', '/dashboard');

    cy.contains('Seu login está incorreto').should('not.exist');
  });

});