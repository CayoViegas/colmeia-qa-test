describe('Funcionalidades do Banco de Dados', () => {

  beforeEach(() => {
    cy.login('qa@test.com', '123456');

    // Workaround para o Bug 001, forçando a entrada no sistema
    cy.contains('Continuar').should('be.visible').click();

    cy.get('.p-2 > .flex').click();
    cy.contains('Bancos de dados').click();
  });

  it('Bug 003 - Deve manter os dados persistidos ao clicar no botão de atualizar', () => {
    const nomeDoItem = 'teste-automacao';

    cy.contains('button', 'Criar').click();

    cy.get('input[type="text"]').type(nomeDoItem);
    cy.contains('button', 'Salvar').click();

    cy.contains(nomeDoItem).should('be.visible');

    cy.get(':nth-child(2) > [variant="icon"]').click();

    cy.contains(nomeDoItem).should('be.visible');
  });

});