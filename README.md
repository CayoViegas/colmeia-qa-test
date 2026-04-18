# Desafio Técnico QA - ColmeIA

## Objetivo

Este repositório contém a entrega do desafio técnico de Analista de Testes / QA - ColmeIA. O projeto foi dividido em duas etapas:

1. **Teste Exploratório (Caixa-Preta):** Mapeamento de bugs, falhas de usabilidade, quebras de estado no ambiente de testes fornecido e funcionalidades incompletas.
2. **Automação de Testes (E2E):** Cobertura dos principais fluxos utilizando o framework Cypress.

## Relatório de Bugs, Anomalias e Funcionalidades Incompletas

| **ID** | **Título** | **Passos para Reprodução** | **Resultado Esperado** | **Resultado Observado** | **Severidade** |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **001** | Falso-positivo de erro no Login válido | Acessar tela de login; Inserir e-mail e senha corretos; Clicar em Entrar. | Autenticação com sucesso e redirecionamento direto ao Dashboard. | Exibição de modal "Seu login está incorreto", exigindo clique extra em "Continuar" para acessar o sistema. | Alta |
| **002** | Link "Esqueceu sua senha?" inativo | Acessar tela de login; Clicar no link "Esqueceu sua senha?". | Abertura de modal ou redirecionamento para fluxo de recuperação de senha. | O link não possui ação configurada e nada acontece. | Não Implementado |
| **003** | Quebra de estado ao clicar no botão de atualizar | Acessar Banco de Dados; Criar um item; Clicar no botão de atualizar. | A lista de itens deve ser recarregada mantendo os dados persistidos. | A tela é zerada e todos os itens desaparecem da visualização. | Alta |
| **004** | Perda de dados ao navegar no menu lateral | Acessar Banco de Dados; Criar um item; Clicar no menu "Colmeia Forms"; Retornar ao "Banco de Dados". | O estado do banco de dados deve ser mantido ao alternar entre as telas. | A lista de itens é completamente zerada ao retornar para a página. | Alta |
| **005** | Falha na visualização de Itens Arquivados | Criar um item; Clicar no botão de arquivar; Acessar a tela "Itens arquivados". | O item arquivado deve constar na lista desta tela. | O item some da lista principal, mas a tela de itens arquivados aparece vazia. | Alta |
| **006** | Quebra de layout com strings longas | Acessar Banco de Dados; Criar um novo item com centenas de caracteres; Salvar. | O texto deve ser truncado, quebrado em linhas ou bloqueado por validação de limite. | A tabela expande infinitamente, empurrando os botões de ação para fora da tela sem scroll horizontal. | Média |
| **007** | Ausência de validação de duplicidade | Acessar Banco de Dados; Criar um item "teste3"; Criar outro item "teste3". | O sistema deve alertar sobre a duplicidade de nomenclatura, se aplicável ao negócio. | O sistema aceita múltiplas entradas com o exato mesmo nome sem validações. | Baixa |
| **008** | Navegação falha no menu "Colmeia Forms" | No Dashboard, abrir o menu esquerdo; Clicar em "Colmeia Forms". | O componente ou página do formulário deve ser renderizado na tela. | Apenas a URL é alterada (adição de /colmeia-forms) e a tela fica completamente em branco, sem renderizar o formulário. | Não Implementado |
| **009** | Botões inativos no Dashboard | Acessar o Dashboard; Clicar no botão "Candidato" (canto superior direito). | Abertura de um menu de perfil ou redirecionamento. | O botão é estático e não possui nenhum evento de clique ou interação. | Não Implementado |

---

## Como executar o projeto localmente

### Pré-requisitos
* Ter o [Node.js](https://nodejs.org/) instalado na máquina.
* Ter o [Git](https://git-scm.com/) instalado.

### Passo a passo

1. **Clone o repositório:**
```bash
git clone https://github.com/CayoViegas/colmeia-qa-test.git
```

2. **Acesse a pasta do projeto:**
```bash
cd colmeia-qa-test
```

3. **Instale as dependências (Cypress):**
```bash
npm install
```

4. **Execute os testes:**
- Para rodar em modo interativo (abre a interface visual do Cypress):
```bash
npx cypress open
```
- Para rodar em modo headless (direto no terminal, sem interface gráfica):
```bash
npx cypress run
```