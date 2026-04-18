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

  it('Bug 004 - Deve manter os dados persistidos ao navegar por outras abas do menu', () => {
    const nomeDoItem = 'teste-navegacao';

    cy.contains('button', 'Criar').click();
    cy.get('input[type="text"]').type(nomeDoItem);
    cy.contains('button', 'Salvar').click();

    cy.contains(nomeDoItem).should('be.visible');

    cy.get('.p-2 > .flex').click();

    cy.contains('Colmeia Forms').click();

    cy.get('.p-2 > .flex').click();

    cy.contains('Bancos de dados').click();

    cy.contains(nomeDoItem).should('be.visible');
  });

  it('Bug 005 - Deve exibir o item na lista de arquivados após arquivá-lo', () => {
    const nomeDoItem = 'item-para-arquivar';

    cy.contains('button', 'Criar').click();
    cy.get('input[type="text"]').type(nomeDoItem);
    cy.contains('button', 'Salvar').click();

    cy.get('button[title="Arquivar"]').click();

    cy.contains(nomeDoItem).should('not.exist');

    cy.get('.py-1 > :nth-child(1) > .justify-center').click();

    cy.contains(nomeDoItem).should('be.visible');
  });

  it('Bug 006 - Deve truncar textos muito longos para evitar a quebra de layout', () => {
    const nomeGigante = 'a'.repeat(200);

    cy.contains('button', 'Criar').click();
    cy.get('input[type="text"]').type(nomeGigante);
    cy.contains('button', 'Salvar').click();

    cy.contains(nomeGigante).should('have.css', 'text-overflow', 'ellipsis');
  });

  it('Bug 007 - Não deve permitir a criação de itens com nomes duplicados', () => {
    const nomeDuplicado = 'teste-duplicado';

    cy.contains('button', 'Criar').click();
    cy.get('input[type="text"]').type(nomeDuplicado);
    cy.contains('button', 'Salvar').click();

    cy.contains('button', 'Criar').click();
    cy.get('input[type="text"]').type(nomeDuplicado);
    cy.contains('button', 'Salvar').click();

    cy.contains('já existe').should('be.visible');
  });

});